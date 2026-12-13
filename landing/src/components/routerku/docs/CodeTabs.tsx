import { useRef, useSyncExternalStore, type KeyboardEvent } from 'react'
import CopyButton from './CopyButton'

export type Lang = 'curl' | 'python' | 'ts'
export type CodeTab = { lang: Lang; code: string }

const LABEL: Record<Lang, string> = { curl: 'cURL', python: 'Python', ts: 'TypeScript' }
const KEY = 'routerku.docs.lang'
const EVT = 'routerku:docs-lang'

// Pilihan bahasa disimpan di localStorage dan berlaku untuk semua blok di halaman.
function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(EVT, cb)
    window.removeEventListener('storage', cb)
  }
}
const read = (): Lang => {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'python' || v === 'ts' ? v : 'curl'
  } catch {
    return 'curl'
  }
}
const write = (l: Lang) => {
  try {
    localStorage.setItem(KEY, l)
  } catch {
    /* mode privat: abaikan */
  }
  window.dispatchEvent(new Event(EVT))
}

/** Blok kode dengan tab cURL / Python / TypeScript. Tombol Salin menyalin tab yang aktif. */
export function CodeTabs({ tabs, title }: { tabs: CodeTab[]; title?: string }) {
  const stored = useSyncExternalStore(subscribe, read, () => 'curl' as Lang)
  const active = tabs.find((t) => t.lang === stored) ?? tabs[0]
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const next = tabs[(i + d + tabs.length) % tabs.length]
    write(next.lang)
    refs.current[next.lang]?.focus()
  }

  return (
    <figure className="rk-dc-code">
      <div className="rk-dc-code-bar">
        {title ? <span className="rk-dc-code-title">{title}</span> : null}
        <div role="tablist" aria-label="Bahasa contoh kode" className="rk-dc-tabs">
          {tabs.map((t, i) => (
            <button
              key={t.lang}
              ref={(el) => {
                refs.current[t.lang] = el
              }}
              type="button"
              role="tab"
              id={'rk-tab-' + t.lang}
              aria-selected={t.lang === active.lang}
              tabIndex={t.lang === active.lang ? 0 : -1}
              onClick={() => write(t.lang)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {LABEL[t.lang]}
            </button>
          ))}
        </div>
        <CopyButton text={active.code} label={`Salin kode ${LABEL[active.lang]}`} withText />
      </div>
      <pre tabIndex={0} role="tabpanel" aria-labelledby={'rk-tab-' + active.lang}>
        <code>{active.code}</code>
      </pre>
    </figure>
  )
}

/** Blok kode tunggal (respons JSON, konfigurasi) dengan bar judul dan tombol Salin. */
export function CodeBlock({ code, title = 'Terminal' }: { code: string; title?: string }) {
  return (
    <figure className="rk-dc-code">
      <div className="rk-dc-code-bar">
        <span className="rk-dc-code-title">{title}</span>
        <CopyButton text={code} label={`Salin ${title}`} withText />
      </div>
      <pre tabIndex={0}>
        <code>{code}</code>
      </pre>
    </figure>
  )
}

export default CodeTabs
