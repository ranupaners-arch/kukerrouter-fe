/**
 * Cek status sederhana dari server: tiga endpoint publik, timeout 3 detik, hasil di-cache 60 detik.
 * Tidak ada endpoint health khusus, jadi tidak ada angka uptime atau riwayat insiden.
 */
import { createServerFn } from '@tanstack/react-start'

export type Check = { id: string; label: string; desc: string; ok: boolean; ms: number | null }
export type ServiceStatus = { checks: Check[]; checkedAt: string }

const TARGETS = [
  { id: 'api', label: 'API model', desc: 'GET /v1/models', url: 'https://api.kukerjain.dev/v1/models' },
  { id: 'dashboard', label: 'Dashboard', desc: 'GET /api/branding', url: 'https://api.kukerjain.dev/api/branding' },
  { id: 'billing', label: 'Top-up', desc: 'GET /api/billing/config', url: 'https://api.kukerjain.dev/api/billing/config' },
]
const TTL_MS = 60 * 1000
let cached: { at: number; v: ServiceStatus } | null = null

async function probe(url: string): Promise<{ ok: boolean; ms: number | null }> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 3000)
  const t0 = Date.now()
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { accept: 'application/json' } })
    await res.arrayBuffer()
    return { ok: res.status === 200, ms: Date.now() - t0 }
  } catch {
    return { ok: false, ms: null }
  } finally {
    clearTimeout(timer)
  }
}

export const getServiceStatus = createServerFn({ method: 'GET' }).handler(async (): Promise<ServiceStatus> => {
  if (cached && Date.now() - cached.at < TTL_MS) return cached.v
  const results = await Promise.all(TARGETS.map((t) => probe(t.url)))
  const v: ServiceStatus = {
    checks: TARGETS.map((t, i) => ({ id: t.id, label: t.label, desc: t.desc, ...results[i] })),
    checkedAt: new Date().toISOString(),
  }
  cached = { at: Date.now(), v }
  return v
})
