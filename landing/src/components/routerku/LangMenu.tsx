import { useEffect, useRef, useState } from 'react'
import { TranslateIcon } from '@phosphor-icons/react'
import { setLang, useLang, type Lang } from './lang'

const OPTIONS: { id: Lang; label: string }[] = [
  { id: 'id', label: 'Bahasa Indonesia' },
  { id: 'en', label: 'English' },
]

/** Tombol bahasa di header, gaya sama dengan tombol tema. */
export function LangMenu() {
  const lang = useLang()
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    wrap.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus()
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="rk-th rk-lang" ref={wrap}>
      <button
        ref={btn}
        type="button"
        className="rk-th-btn rk-lang-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={lang === 'en' ? 'Language' : 'Bahasa'}
        title={lang === 'en' ? 'Language' : 'Bahasa'}
        onClick={() => setOpen((v) => !v)}
      >
        <TranslateIcon size={16} aria-hidden="true" />
        <span>{lang.toUpperCase()}</span>
      </button>
      {open ? (
        <div className="rk-th-menu" role="menu" aria-label={lang === 'en' ? 'Choose language' : 'Pilih bahasa'}>
          {OPTIONS.map((o) => (
            <button
              key={o.id}
              type="button"
              role="menuitemradio"
              aria-checked={lang === o.id}
              onClick={() => {
                setLang(o.id)
                setOpen(false)
                btn.current?.focus()
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** Pilihan bahasa di menu mobile: dua tombol berdampingan. */
export function LangSegment() {
  const lang = useLang()
  return (
    <div className="rk-th-seg rk-lang-seg" role="radiogroup" aria-label={lang === 'en' ? 'Language' : 'Bahasa'}>
      {OPTIONS.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={lang === o.id} onClick={() => setLang(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
