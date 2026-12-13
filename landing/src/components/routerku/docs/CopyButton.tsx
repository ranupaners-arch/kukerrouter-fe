import { CopyIcon } from '../HomeVisuals'
import { useCopy } from './useCopy'

/** Tombol Salin, sama dengan tombol di contoh kode home: kj-btn ungu kecil berbentuk pil dengan ikon dan teks. */
export default function CopyButton({ text, label = 'Salin' }: { text: string; label?: string }) {
  const { copied, copy } = useCopy()
  return (
    <>
      <button type="button" className="kj-btn kj-btn--xs kj-btn--primary rk-dc-copy" onClick={() => copy(text)} aria-label={label}>
        <CopyIcon done={copied} />
        {copied ? 'Tersalin' : 'Salin'}
      </button>
      <span className="rk-dc-sr" role="status">
        {copied ? 'Tersalin ke clipboard' : ''}
      </span>
    </>
  )
}
