/**
 * Filter, urutan, dan format untuk katalog /models. Murni (tanpa React), dipakai klien dan server.
 * State katalog disimpan di query string supaya hasil filter bisa dibagikan dan bertahan setelah reload.
 */
import type { CatalogModel } from './catalogRows'
import { providerKey } from './providerNames'

export type Mode = 'chat' | 'embedding' | 'decision'
export type Feature = 'vision' | 'reasoning' | 'gratis' | 'zdr' | 'long' | 'offpeak'
export type SortCol = 'default' | 'nama' | 'konteks' | 'input' | 'output'

export type CatalogSearch = {
  mode?: Mode
  q?: string
  fitur?: string
  penyedia?: string
  urut?: SortCol
  arah?: 'asc' | 'desc'
}

export const MODES: { id: Mode; label: string; sub: string }[] = [
  { id: 'chat', label: 'Chat', sub: 'Chat, kode, dan agent · harga Rp per 1 juta token' },
  { id: 'embedding', label: 'Embedding', sub: 'Vektor untuk pencarian dan pencocokan · harga Rp per 1 juta token' },
  { id: 'decision', label: 'Decision', sub: 'Menjawab pertanyaan bertipe tentang sebuah state · harga Rp per 1 juta token' },
]

export const FEATURES: { id: Feature; label: string; test: (m: CatalogModel) => boolean }[] = [
  { id: 'vision', label: 'Baca gambar', test: (m) => m.vision },
  { id: 'reasoning', label: 'Reasoning', test: (m) => m.reasoning },
  { id: 'gratis', label: 'Gratis', test: (m) => m.free },
  { id: 'zdr', label: 'ZDR', test: (m) => m.zdr },
  { id: 'long', label: 'Konteks panjang', test: (m) => m.long !== null },
  { id: 'offpeak', label: 'Off-peak', test: (m) => m.off !== null },
]

const MODE_IDS = MODES.map((m) => m.id) as string[]
const FEATURE_IDS = FEATURES.map((f) => f.id) as string[]
const SORT_IDS = ['default', 'nama', 'konteks', 'input', 'output']

/** validateSearch: buang nilai yang tidak dikenal supaya URL ngawur tidak merusak halaman. */
export function parseSearch(raw: Record<string, unknown>): CatalogSearch {
  const s = (v: unknown) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '')
  const out: CatalogSearch = {}
  if (MODE_IDS.includes(s(raw.mode))) out.mode = s(raw.mode) as Mode
  const q = s(raw.q).slice(0, 100)
  if (q) out.q = q
  const fitur = s(raw.fitur)
    .split(',')
    .filter((f) => FEATURE_IDS.includes(f))
  if (fitur.length) out.fitur = [...new Set(fitur)].join(',')
  const p = s(raw.penyedia).slice(0, 60)
  if (p) out.penyedia = p
  if (SORT_IDS.includes(s(raw.urut)) && s(raw.urut) !== 'default') out.urut = s(raw.urut) as SortCol
  if (s(raw.arah) === 'desc' || s(raw.arah) === 'asc') out.arah = s(raw.arah) as 'asc' | 'desc'
  return out
}

export const featuresOf = (s: CatalogSearch): Feature[] => (s.fitur ? (s.fitur.split(',') as Feature[]) : [])

/** Penyedia "gratis" = chip Model Gratis (satu definisi dengan fitur gratis: is_free). */
export const FREE_PROVIDER = 'model-gratis'
export const OTHER_PROVIDER_KEY = 'lainnya'

export function matchesProvider(m: CatalogModel, p: string | undefined): boolean {
  if (!p) return true
  if (p === FREE_PROVIDER) return m.free
  const k = providerKey(m.ownedBy)
  return p === OTHER_PROVIDER_KEY ? k === '' : k === p
}

export function applyCatalog(models: CatalogModel[], s: CatalogSearch, mode: Mode): CatalogModel[] {
  const needle = (s.q ?? '').trim().toLowerCase()
  const feats = FEATURES.filter((f) => featuresOf(s).includes(f.id))
  const list = models.filter(
    (m) =>
      m.mode === mode &&
      matchesProvider(m, s.penyedia) &&
      feats.every((f) => f.test(m)) &&
      (!needle || m.id.toLowerCase().includes(needle) || m.name.toLowerCase().includes(needle) || m.ownedBy.toLowerCase().includes(needle)),
  )
  return sortCatalog(list, s.urut ?? 'default', s.arah ?? (s.urut === 'konteks' ? 'desc' : 'asc'))
}

const cmp = <T extends number | string>(a: T, b: T) => (a < b ? -1 : a > b ? 1 : 0)
const byId = (a: CatalogModel, b: CatalogModel) => cmp(a.id.toLowerCase(), b.id.toLowerCase())

export function sortCatalog(list: CatalogModel[], col: SortCol, dir: 'asc' | 'desc'): CatalogModel[] {
  const d = dir === 'asc' ? 1 : -1
  const out = [...list]
  if (col === 'default') return out.sort((a, b) => cmp(a.free ? 0 : 1, b.free ? 0 : 1) || cmp(a.inRp, b.inRp) || byId(a, b))
  if (col === 'nama') return out.sort((a, b) => d * byId(a, b))
  // nilai kosong (konteks belum tercatat, output 0 non-gratis) selalu di akhir
  const key = (m: CatalogModel): number | null =>
    col === 'konteks' ? m.contextLength : col === 'input' ? m.inRp : !m.free && m.outRp === 0 ? null : m.outRp
  return out.sort((a, b) => {
    const ka = key(a)
    const kb = key(b)
    if (ka === null || kb === null) return ka === kb ? byId(a, b) : ka === null ? 1 : -1
    return d * cmp(ka, kb) || byId(a, b)
  })
}

/** 1000000 -> "1jt", 1048576 -> "1,05jt", 200000 -> "200rb", null -> "—". */
export function formatContext(n: number | null): string {
  if (!n) return '—'
  if (n >= 1_000_000) {
    const v = Math.round(n / 10_000) / 100
    return String(v).replace('.', ',') + 'jt'
  }
  if (n >= 1000) return Math.round(n / 1000) + 'rb'
  return String(n)
}

/** Angka token lengkap dengan titik ribuan: 1.000.000 */
export const formatTokens = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

export type ProviderChip = { key: string; label: string; count: number }
