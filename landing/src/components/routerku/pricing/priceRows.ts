/**
 * Mengubah dua daftar model publik jadi baris tabel harga:
 *  - GET https://api.kukerjain.dev/api/models : harga Rupiah per 1 jt token (satuan nano-Rupiah, 1 Rp = 1e9 nano)
 *  - GET https://api.kukerjain.dev/v1/models  : harga USD per token, dikali 1 jt untuk per 1 jt token
 * USD selalu dibaca dari /v1/models, tidak pernah dihitung dari kurs. File ini murni (tanpa import)
 * supaya bisa dipakai juga oleh scripts/snapshot-harga.mjs.
 */

export type OffWindow = { weekdays: number[]; hours_utc: string[] }

export type PriceTier = {
  inRp: number
  outRp: number
  cacheRp: number | null
  inUsd: number | null
  outUsd: number | null
  cacheUsd: number | null
}

export type PriceRow = PriceTier & {
  slug: string
  mode: string
  zdr: boolean
  free: boolean
  /** Label diskon dari API (mis. "-30%"), kosong kalau tidak ada. */
  discount: string
  /** Kolom yang kena diskon: input, output, atau cache. */
  discountOn: string[]
  /** Harga untuk prompt di atas batas token tertentu (long_*_price_nano). Hanya kalau model punya harga long. */
  long: (Omit<PriceTier, 'outRp'> & { outRp: number | null; threshold: number }) | null
  /** Harga di luar jam sibuk beserta jadwalnya (UTC). */
  off: (PriceTier & { windows: OffWindow[] }) | null
}

type Obj = Record<string, unknown>
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null

const round6 = (n: number) => Math.round(n * 1e6) / 1e6
const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}
const rp = (nano: unknown): number | null => {
  const n = num(nano)
  return n === null ? null : round6(n / 1e9)
}
const usd = (perToken: unknown): number | null => {
  const n = num(perToken)
  return n === null ? null : round6(n * 1e6)
}

function windowsOf(v: unknown): OffWindow[] {
  if (!isObj(v) || !Array.isArray(v.windows)) return []
  return v.windows
    .filter(isObj)
    .map((w) => ({
      weekdays: Array.isArray(w.weekdays) ? w.weekdays.map(Number).filter(Number.isFinite) : [],
      hours_utc: Array.isArray(w.hours_utc) ? w.hours_utc.map(String) : [],
    }))
}

export function buildRows(apiModels: unknown, v1Models: unknown): PriceRow[] {
  if (!Array.isArray(apiModels)) throw new Error('api/models bukan array')
  const v1 = new Map<string, Obj>()
  const v1List = isObj(v1Models) && Array.isArray(v1Models.data) ? v1Models.data : []
  for (const m of v1List) if (isObj(m) && typeof m.id === 'string') v1.set(m.id, m)

  const rows: PriceRow[] = []
  for (const m of apiModels) {
    if (!isObj(m) || typeof m.slug !== 'string') continue
    const p = (v1.get(m.slug)?.pricing ?? null) as Obj | null
    const lc = (v1.get(m.slug)?.pricing_long_context ?? null) as Obj | null
    const op = (v1.get(m.slug)?.pricing_offpeak ?? null) as Obj | null
    const free = m.is_free === true
    const inRp = rp(m.prompt_price_nano) ?? 0
    const outRp = rp(m.completion_price_nano) ?? 0
    const threshold = num(m.long_context_threshold)
    const longIn = rp(m.long_prompt_price_nano)
    const hasOff = rp(m.offpeak_prompt_price_nano) !== null && isObj(m.offpeak_schedule)

    rows.push({
      slug: m.slug,
      mode: typeof m.mode === 'string' ? m.mode : 'chat',
      zdr: m.zdr === true,
      free,
      discount: typeof m.discount_label === 'string' ? m.discount_label : '',
      discountOn: Array.isArray(m.discount_on) ? m.discount_on.map(String) : [],
      inRp,
      outRp,
      cacheRp: rp(m.cache_read_price_nano),
      inUsd: p ? usd(p.prompt) : null,
      outUsd: p ? usd(p.completion) : null,
      cacheUsd: p && rp(m.cache_read_price_nano) !== null ? usd(p.input_cache_read) : null,
      long:
        !free && threshold !== null && longIn !== null
          ? {
              threshold,
              inRp: longIn,
              outRp: rp(m.long_completion_price_nano),
              cacheRp: rp(m.long_cache_read_price_nano),
              inUsd: lc ? usd(lc.prompt) : null,
              outUsd: lc ? usd(lc.completion) : null,
              cacheUsd: lc && rp(m.long_cache_read_price_nano) !== null ? usd(lc.input_cache_read) : null,
            }
          : null,
      off: hasOff
        ? {
            windows: windowsOf(m.offpeak_schedule),
            inRp: rp(m.offpeak_prompt_price_nano) ?? inRp,
            outRp: rp(m.offpeak_completion_price_nano) ?? outRp,
            cacheRp: rp(m.offpeak_cache_read_price_nano),
            inUsd: op ? usd(op.prompt) : null,
            outUsd: op ? usd(op.completion) : null,
            cacheUsd: op && rp(m.offpeak_cache_read_price_nano) !== null ? usd(op.input_cache_read) : null,
          }
        : null,
    })
  }
  return rows
}
