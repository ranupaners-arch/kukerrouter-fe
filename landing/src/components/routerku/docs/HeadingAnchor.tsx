import type { ReactNode } from 'react'
import { LinkSimpleIcon } from '@phosphor-icons/react'
import { useCopy } from './useCopy'

function Anchor({ id }: { id: string }) {
  const { copied, copy } = useCopy()
  return (
    <a
      className="rk-dc-anchor"
      href={'#' + id}
      aria-label={copied ? 'Tautan tersalin' : 'Salin tautan ke bagian ini'}
      onClick={() => copy(window.location.origin + window.location.pathname + '#' + id)}
    >
      <LinkSimpleIcon size={16} aria-hidden="true" />
    </a>
  )
}

/** h2 dengan id (wajib) dan tombol salin tautan. TOC kanan membaca h2/h3 ber-id di dalam artikel. */
export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="rk-dc-h2">
      {children}
      <Anchor id={id} />
    </h2>
  )
}

export function H3({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3 id={id} className="rk-dc-h3">
      {children}
      <Anchor id={id} />
    </h3>
  )
}
