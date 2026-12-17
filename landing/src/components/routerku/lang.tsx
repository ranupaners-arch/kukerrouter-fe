/**
 * Bahasa tampilan (Indonesia/Inggris) untuk beranda dan /pricing. Teks sumber ditulis dalam bahasa Indonesia;
 * terjemahan Inggris dicari lewat teks sumbernya di enDict.ts. Teks yang belum ada padanannya tampil apa adanya.
 * Pilihan disimpan di localStorage (routerku.lang). Render server selalu Indonesia, jadi tidak ada mismatch hydration.
 */
import { useEffect, useSyncExternalStore } from 'react'
import { EN } from './enDict'

export type Lang = 'id' | 'en'
const KEY = 'routerku.lang'
const subs = new Set<() => void>()
let lang: Lang = 'id'
let ready = false

const read = (): Lang => {
  try {
    return localStorage.getItem(KEY) === 'en' ? 'en' : 'id'
  } catch {
    return 'id'
  }
}
const apply = () => {
  document.documentElement.lang = lang
}

function init() {
  if (ready) return
  ready = true
  lang = read()
  apply()
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return
    lang = read()
    apply()
    subs.forEach((f) => f())
  })
}

export function setLang(next: Lang) {
  lang = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    /* mode privat: bahasa tetap berlaku untuk sesi ini */
  }
  apply()
  subs.forEach((f) => f())
}

const subscribe = (f: () => void) => {
  subs.add(f)
  return () => subs.delete(f)
}

export function useLang(): Lang {
  useEffect(() => {
    init()
    subs.forEach((f) => f())
  }, [])
  return useSyncExternalStore(subscribe, () => lang, () => 'id' as Lang)
}

/** Terjemahkan teks sumber (Indonesia). */
export function useT() {
  const l = useLang()
  return (s: string) => (l === 'en' ? (EN[s] ?? s) : s)
}

/** Komponen untuk teks anak JSX: <T k="Lihat Model" /> */
export function T({ k }: { k: string }) {
  const t = useT()
  return <>{t(k)}</>
}
