/**
 * Status login dashboard untuk header landing, dari cookie rk_signed_in=1 di domain kukerjain.dev.
 * Cookie dipasang dashboard (api.kukerjain.dev/auth-signal.js) selama token masih berlaku dan hanya berisi angka 1.
 * Cookie dipakai, bukan iframe + localStorage, karena Safari memisahkan localStorage iframe per halaman induk.
 * Render server dan sebelum dicek di klien: dianggap belum login (tombol Masuk/Daftar).
 */
import { useEffect, useSyncExternalStore } from 'react'

export const DASHBOARD_URL = 'https://api.kukerjain.dev/quickstart'

const read = () => typeof document !== 'undefined' && /(?:^|;\s*)rk_signed_in=1(?:;|$)/.test(document.cookie)

let loggedIn = false
const subs = new Set<() => void>()
function check() {
  const v = read()
  if (v === loggedIn) return
  loggedIn = v
  subs.forEach((f) => f())
}
const subscribe = (f: () => void) => {
  subs.add(f)
  return () => subs.delete(f)
}

/** true kalau cookie penanda login ada. Selalu false saat SSR. */
export function useDashboardLogin(): boolean {
  useEffect(() => {
    check()
    const onVis = () => document.visibilityState === 'visible' && check()
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('focus', check)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('focus', check)
    }
  }, [])
  return useSyncExternalStore(subscribe, () => loggedIn, () => false)
}
