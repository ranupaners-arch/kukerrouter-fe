/**
 * Harga per model untuk tabel di /pricing.
 * /api/models tidak mengirim header CORS untuk router.kukerjain.dev, jadi kedua daftar diambil lewat server function
 * (selalu jalan di server/Worker, termasuk saat navigasi di sisi klien), di-cache 5 menit. Kalau salah satu gagal,
 * dipakai snapshot terakhir (priceSnapshot.ts, dibuat dengan scripts/snapshot-harga.mjs) supaya tabel tidak kosong.
 */
import { createServerFn } from '@tanstack/react-start'
import { buildRows, type PriceRow } from './priceRows'
import { PRICE_SNAPSHOT, SNAPSHOT_DATE } from './priceSnapshot'

export type ModelPrices = {
  rows: PriceRow[]
  live: boolean
  /** Tanggal snapshot cadangan (YYYY-MM-DD). Dipakai hanya kalau live = false. */
  snapshotDate: string
}

export const FALLBACK_PRICES: ModelPrices = { rows: PRICE_SNAPSHOT, live: false, snapshotDate: SNAPSHOT_DATE }

const API_URL = 'https://api.kukerjain.dev/api/models'
const V1_URL = 'https://api.kukerjain.dev/v1/models'
const TTL_MS = 5 * 60 * 1000
let cached: { at: number; prices: ModelPrices } | null = null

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

export const getModelPrices = createServerFn({ method: 'GET' }).handler(async (): Promise<ModelPrices> => {
  if (cached && Date.now() - cached.at < TTL_MS) return cached.prices
  try {
    const [api, v1] = await Promise.all([getJson(API_URL), getJson(V1_URL)])
    const rows = buildRows(api, v1)
    if (rows.length < 10) throw new Error('data tidak lengkap')
    const prices: ModelPrices = { rows, live: true, snapshotDate: SNAPSHOT_DATE }
    cached = { at: Date.now(), prices }
    return prices
  } catch {
    return cached?.prices ?? FALLBACK_PRICES
  }
})
