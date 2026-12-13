/**
 * Katalog model untuk /models dan /models/<id>: gabungan GET /api/models (Rupiah) dan GET /v1/models (USD, metadata).
 * /api/models tidak mengirim header CORS untuk router.kukerjain.dev, jadi diambil lewat server function
 * (selalu jalan di server/Worker), di-cache 5 menit. Kalau gagal dipakai snapshot terakhir (catalogSnapshot.ts,
 * dibuat oleh scripts/snapshot-harga.mjs). Satu fetch ini cukup untuk daftar, detail, dan harga.
 */
import { createServerFn } from '@tanstack/react-start'
import { buildCatalog, type CatalogModel } from './catalogRows'
import { CATALOG_SNAPSHOT, CATALOG_SNAPSHOT_DATE } from './catalogSnapshot'

export type ModelCatalog = {
  models: CatalogModel[]
  live: boolean
  /** Tanggal snapshot cadangan (YYYY-MM-DD). Dipakai hanya kalau live = false. */
  snapshotDate: string
  /** Waktu data diambil (ISO), dipakai sebagai lastmod sitemap. */
  fetchedAt: string
}

export const FALLBACK_CATALOG: ModelCatalog = {
  models: CATALOG_SNAPSHOT,
  live: false,
  snapshotDate: CATALOG_SNAPSHOT_DATE,
  fetchedAt: CATALOG_SNAPSHOT_DATE + 'T00:00:00.000Z',
}

const API_URL = 'https://api.kukerjain.dev/api/models'
const V1_URL = 'https://api.kukerjain.dev/v1/models'
const TTL_MS = 5 * 60 * 1000
let cached: { at: number; catalog: ModelCatalog } | null = null

async function getJson(url: string): Promise<unknown> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 4000)
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { accept: 'application/json' } })
    if (!res.ok) throw new Error(url + ' ' + res.status)
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

/** Dipakai server function dan server route (sitemap). Hanya jalan di server. */
export async function loadModelCatalog(): Promise<ModelCatalog> {
  if (cached && Date.now() - cached.at < TTL_MS) return cached.catalog
  try {
    const [api, v1] = await Promise.all([getJson(API_URL), getJson(V1_URL)])
    const models = buildCatalog(api, v1)
    if (models.length < 10) throw new Error('data tidak lengkap')
    const catalog: ModelCatalog = { models, live: true, snapshotDate: CATALOG_SNAPSHOT_DATE, fetchedAt: new Date().toISOString() }
    cached = { at: Date.now(), catalog }
    return catalog
  } catch {
    return cached?.catalog ?? FALLBACK_CATALOG
  }
}

export const getModelCatalog = createServerFn({ method: 'GET' }).handler(loadModelCatalog)
