import type { ReactNode } from 'react'
import { FlaskIcon, InfoIcon, WarningIcon } from '@phosphor-icons/react'

type Kind = 'info' | 'warning' | 'untested'

const DEFAULT_TITLE: Record<Kind, string> = { info: 'Catatan', warning: 'Perhatian', untested: 'Belum diuji di KukerKey' }

/** Kotak catatan. `untested` untuk isi UPSTREAM yang belum dicoba dengan key KukerKey. */
export default function Callout({ kind = 'info', title, children }: { kind?: Kind; title?: string; children: ReactNode }) {
  const Icon = kind === 'warning' ? WarningIcon : kind === 'untested' ? FlaskIcon : InfoIcon
  return (
    <aside className={'rk-dc-callout rk-dc-callout--' + kind} role="note">
      <Icon size={18} weight="bold" aria-hidden="true" />
      <div>
        <strong>{title ?? DEFAULT_TITLE[kind]}</strong>
        <div className="rk-dc-callout-body">{children}</div>
      </div>
    </aside>
  )
}
