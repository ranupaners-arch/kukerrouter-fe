import { useEffect, useRef, useState } from 'react'
import { DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react'
import { THEME_OPTIONS, setThemePref, useThemePref, type ThemePref } from './theme'

const ICON = { light: SunIcon, dark: MoonIcon, system: DesktopIcon }

/** Tombol tema di header (gaya tombol ikon dashboard): klik untuk memilih Terang, Gelap, atau Sistem. */
export function ThemeMenu() {
  const pref = useThemePref()
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const Icon = ICON[pref]
  const label = THEME_OPTIONS.find((o) => o.id === pref)!.label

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

  const choose = (id: ThemePref) => {
    setThemePref(id)
    setOpen(false)
    btn.current?.focus()
  }

  return (
    <div className="rk-th" ref={wrap}>
      <button
        ref={btn}
        type="button"
        className="rk-th-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Tema: ${label}`}
        title={`Tema: ${label}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon size={16} aria-hidden="true" />
      </button>
      {open ? (
        <div className="rk-th-menu" role="menu" aria-label="Pilih tema">
          {THEME_OPTIONS.map((o) => {
            const I = ICON[o.id]
            return (
              <button key={o.id} type="button" role="menuitemradio" aria-checked={pref === o.id} onClick={() => choose(o.id)}>
                <I size={16} aria-hidden="true" />
                {o.label}
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

/** Pilihan tema di menu mobile: tiga tombol berdampingan. */
export function ThemeSegment() {
  const pref = useThemePref()
  return (
    <div className="rk-th-seg" role="radiogroup" aria-label="Tema">
      {THEME_OPTIONS.map((o) => {
        const I = ICON[o.id]
        return (
          <button key={o.id} type="button" role="radio" aria-checked={pref === o.id} onClick={() => setThemePref(o.id)}>
            <I size={16} aria-hidden="true" />
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
