import type { ReactNode } from 'react'
import ModelsShell from '../models/ModelsShell'
import './pages.css'

/** Halaman informasi (cara kerja, FAQ, kontak): header/footer sama dengan home, isi satu kolom. */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <ModelsShell>
      <article className="rk-pg rk-dc-article">{children}</article>
    </ModelsShell>
  )
}

export function PageHead({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: ReactNode }) {
  return (
    <header className="rk-dc-head">
      {eyebrow ? <p className="rk-dc-eyebrow">{eyebrow}</p> : null}
      <h1>{title}</h1>
      {lead ? <p className="rk-dc-lead">{lead}</p> : null}
    </header>
  )
}
