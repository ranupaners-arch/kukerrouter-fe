/**
 * Metode masuk yang aktif, dari GET https://api.kukerjain.dev/api/auth/methods (lewat server, cache 5 menit).
 * Hanya tiga boolean yang dibaca; kalau gagal, dianggap tidak diketahui (null) dan halaman tidak menyebut metodenya.
 */
import { createServerFn } from '@tanstack/react-start'

export type AuthMethods = { emailPassword: boolean; google: boolean; registration: boolean } | null

const URL = 'https://api.kukerjain.dev/api/auth/methods'
const TTL_MS = 5 * 60 * 1000
let cached: { at: number; v: AuthMethods } | null = null

export const getAuthMethods = createServerFn({ method: 'GET' }).handler(async (): Promise<AuthMethods> => {
  if (cached && Date.now() - cached.at < TTL_MS) return cached.v
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 3000)
    const res = await fetch(URL, { signal: ctrl.signal, headers: { accept: 'application/json' } })
    clearTimeout(timer)
    if (!res.ok) throw new Error(String(res.status))
    const j = (await res.json()) as Record<string, unknown>
    const v: AuthMethods = { emailPassword: j.email_password === true, google: j.google === true, registration: j.registration === true }
    cached = { at: Date.now(), v }
    return v
  } catch {
    return cached?.v ?? null
  }
})
