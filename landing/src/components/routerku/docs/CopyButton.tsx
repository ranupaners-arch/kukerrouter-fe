import { CheckIcon, CopyIcon } from '@phosphor-icons/react'
import { useCopy } from './useCopy'

/** Tombol salin kecil. `label` dibaca pembaca layar, mis. "Salin base URL". */
export default function CopyButton({ text, label = 'Salin', withText = false }: { text: string; label?: string; withText?: boolean }) {
  const { copied, copy } = useCopy()
  return (
    <button type="button" className="rk-dc-copy" onClick={() => copy(text)} aria-label={copied ? 'Tersalin' : label}>
      {copied ? <CheckIcon size={14} weight="bold" aria-hidden="true" /> : <CopyIcon size={14} aria-hidden="true" />}
      {withText ? <span>{copied ? 'Tersalin' : 'Salin'}</span> : null}
      <span className="rk-dc-sr" aria-live="polite">{copied ? 'Tersalin' : ''}</span>
    </button>
  )
}
