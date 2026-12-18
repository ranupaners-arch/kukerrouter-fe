import { TranslateIcon } from '@phosphor-icons/react'
import { setLang, useLang, type Lang } from './lang'

const OPTIONS: { id: Lang; label: string }[] = [
  { id: 'id', label: 'Bahasa Indonesia' },
  { id: 'en', label: 'English' },
]

/** Tombol bahasa di header: sekali klik langsung berganti ID <-> EN, tanpa menu pilihan. */
export function LangMenu() {
  const lang = useLang()
  const next: Lang = lang === 'en' ? 'id' : 'en'
  const label = lang === 'en' ? 'Switch language to Bahasa Indonesia' : 'Ganti bahasa ke English'
  return (
    <div className="rk-th rk-lang">
      <button type="button" className="rk-th-btn rk-lang-btn" aria-label={label} title={label} onClick={() => setLang(next)}>
        <TranslateIcon size={16} aria-hidden="true" />
        <span>{lang.toUpperCase()}</span>
      </button>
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
