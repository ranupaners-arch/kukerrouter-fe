/**
 * Baris katalog model: PriceRow (harga, sama dengan /pricing) ditambah metadata dari GET /v1/models dan /api/models.
 * Hanya field yang dipakai UI yang dibawa (whitelist), tidak ada field lain yang ikut ter-serialize ke klien.
 * File ini murni (tanpa import selain tipe dan buildRows) supaya bisa dipakai scripts/snapshot-harga.mjs.
 */
import { buildRows, type PriceRow } from '../pricing/priceRows.ts'

export type ModelLimits = { rpm: number | null; tpm: number | null; parallel: number | null }

export type CatalogModel = PriceRow & {
  /** Sama dengan slug; nama lain supaya kode katalog terbaca natural. */
  id: string
  /** `name` dari API. Di sebagian besar model sama dengan id. */
  name: string
  /** owned_by mentah dari API, kosong bila tidak ada. */
  ownedBy: string
  /** null bila API mengirim null atau 0. */
  contextLength: number | null
  vision: boolean
  reasoning: boolean
  /** Harga tulis cache (Rp per 1 jt token); hanya sebagian kecil model yang punya. */
  cacheWriteRp: number | null
  /** Batas per model; null bila semua batas kosong. */
  limits: ModelLimits | null
}

type Obj = Record<string, unknown>
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null
const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}
const str = (v: unknown) => (typeof v === 'string' ? v : '')

export function buildCatalog(apiModels: unknown, v1Models: unknown): CatalogModel[] {
  const rows = buildRows(apiModels, v1Models)
  const api = new Map<string, Obj>()
  if (Array.isArray(apiModels)) for (const m of apiModels) if (isObj(m) && typeof m.slug === 'string') api.set(m.slug, m)
  const v1 = new Map<string, Obj>()
  const v1List = isObj(v1Models) && Array.isArray(v1Models.data) ? v1Models.data : []
  for (const m of v1List) if (isObj(m) && typeof m.id === 'string') v1.set(m.id, m)

  return rows.map((r) => {
    const a = api.get(r.slug) ?? {}
    const v = v1.get(r.slug) ?? {}
    const lim = isObj(v.limits) ? v.limits : {}
    const rpm = num(a.user_rpm_limit) ?? num(lim.requests_per_minute)
    const tpm = num(a.user_tpm_limit) ?? num(lim.tokens_per_minute)
    const parallel = num(a.user_max_parallel) ?? num(lim.max_parallel_requests)
    const ctx = num(a.context_length) ?? num(v.context_length)
    const cw = num(a.cache_write_price_nano)
    return {
      ...r,
      id: r.slug,
      name: str(a.name) || str(v.name) || r.slug,
      ownedBy: str(a.owned_by) || str(v.owned_by),
      contextLength: ctx && ctx > 0 ? ctx : null,
      vision: (a.supports_vision ?? v.supports_vision) === true,
      reasoning: (a.supports_reasoning ?? v.supports_reasoning) === true,
      cacheWriteRp: cw === null ? null : Math.round((cw / 1e9) * 1e6) / 1e6,
      limits: rpm === null && tpm === null && parallel === null ? null : { rpm, tpm, parallel },
    }
  })
}
