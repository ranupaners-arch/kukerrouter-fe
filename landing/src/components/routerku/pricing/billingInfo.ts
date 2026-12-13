/**
 * Batas top-up untuk halaman /pricing, dari GET https://api.kukerjain.dev/api/billing/config.
 * Endpoint itu tidak mengirim header CORS untuk router.kukerjain.dev, jadi diambil lewat server function
 * (selalu jalan di server/Worker, termasuk saat navigasi di sisi klien). Cache 5 menit; kalau gagal dipakai
 * snapshot terakhir yang dicek manual. Hanya batas top-up dan kurs acuan (idr_per_usd) yang dibaca, field lain sengaja diabaikan.
 */
import { createServerFn } from '@tanstack/react-start'

export type BillingInfo = {
  minTopupIdr: number
  maxTopupIdr: number
  /** Kurs acuan Rp per USD (idr_per_usd). null kalau tidak ada di respons. */
  idrPerUsd: number | null
  live: boolean
}

/** Snapshot dari /api/billing/config per 13 Des 2026. */
export const FALLBACK_BILLING: BillingInfo = { minTopupIdr: 10_000, maxTopupIdr: 10_000_000, idrPerUsd: 18_200, live: false }

const URL = 'https://api.kukerjain.dev/api/billing/config'
const TTL_MS = 5 * 60 * 1000
let cached: { at: number; info: BillingInfo } | null = null

export const getBillingInfo = createServerFn({ method: 'GET' }).handler(async (): Promise<BillingInfo> => {
  if (cached && Date.now() - cached.at < TTL_MS) return cached.info
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 3000)
    const res = await fetch(URL, { signal: ctrl.signal, headers: { accept: 'application/json' } })
    clearTimeout(timer)
    if (!res.ok) throw new Error(String(res.status))
    const json = (await res.json()) as { min_topup_idr?: unknown; max_topup_idr?: unknown; idr_per_usd?: unknown }
    const min = Number(json.min_topup_idr)
    const max = Number(json.max_topup_idr)
    if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0 || max < min) throw new Error('data tidak valid')
    const kurs = Number(json.idr_per_usd)
    const info: BillingInfo = { minTopupIdr: min, maxTopupIdr: max, idrPerUsd: Number.isFinite(kurs) && kurs > 0 ? kurs : null, live: true }
    cached = { at: Date.now(), info }
    return info
  } catch {
    return cached?.info ?? FALLBACK_BILLING
  }
})
