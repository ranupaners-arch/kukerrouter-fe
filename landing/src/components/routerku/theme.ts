/**
 * Tema halaman docs, katalog model, dan halaman informasi: terang, gelap, atau ikut sistem.
 * Pilihan disimpan di localStorage (routerku.theme). Tema yang berlaku ditulis ke <html data-rk-theme>,
 * dipasang lebih awal oleh THEME_BOOT_SCRIPT di <head> supaya tidak ada kedipan saat halaman dimuat.
 * Home dan /pricing punya desain sendiri dan tidak terpengaruh (CSS hanya berlaku di dalam .rk-dc).
 */
import { useEffect, useSyncExternalStore } from 'react'

export type ThemePref = 'light' | 'dark' | 'system'
const KEY = 'routerku.theme'

export const THEME_BOOT_SCRIPT = `(function(){try{var t=localStorage.getItem('${KEY}');var d=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-rk-theme',d?'dark':'light')}catch(e){}})()`

const subs = new Set<() => void>()
let pref: ThemePref = 'system'
let ready = false

const readPref = (): ThemePref => {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : 'system'
  } catch {
    return 'system'
  }
}
const systemDark = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches

function apply() {
  const dark = pref === 'dark' || (pref === 'system' && systemDark())
  document.documentElement.setAttribute('data-rk-theme', dark ? 'dark' : 'light')
}

function init() {
  if (ready) return
  ready = true
  pref = readPref()
  apply()
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => pref === 'system' && apply())
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return
    pref = readPref()
    apply()
    subs.forEach((f) => f())
  })
}

export function setThemePref(next: ThemePref) {
  pref = next
  try {
    if (next === 'system') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, next)
  } catch {
    /* mode privat: tema tetap berlaku untuk sesi ini */
  }
  apply()
  subs.forEach((f) => f())
}

const subscribe = (f: () => void) => {
  subs.add(f)
  return () => subs.delete(f)
}

/** Pilihan tema saat ini. Saat SSR selalu 'system'. */
export function useThemePref(): ThemePref {
  useEffect(() => {
    init()
    subs.forEach((f) => f())
  }, [])
  return useSyncExternalStore(subscribe, () => pref, () => 'system' as ThemePref)
}

export const THEME_OPTIONS: { id: ThemePref; label: string }[] = [
  { id: 'light', label: 'Terang' },
  { id: 'dark', label: 'Gelap' },
  { id: 'system', label: 'Sistem' },
]
