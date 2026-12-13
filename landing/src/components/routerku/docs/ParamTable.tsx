import type { ReactNode } from 'react'

export type Param = { name: string; type?: string; required?: boolean; header?: boolean; children: ReactNode }

/** Daftar parameter: nama mono · tipe · lencana "wajib"/"header" · deskripsi. Markup <dl>, bukan <table>. */
export default function ParamTable({ params, label = 'Parameter' }: { params: Param[]; label?: string }) {
  return (
    <dl className="rk-dc-params" aria-label={label}>
      {params.map((p) => (
        <div className="rk-dc-param" key={p.name}>
          <dt>
            <code>{p.name}</code>
            {p.type ? <span className="rk-dc-param-type">{p.type}</span> : null}
            {p.required ? <span className="rk-dc-tag rk-dc-tag--req">wajib</span> : null}
            {p.header ? <span className="rk-dc-tag">header</span> : null}
          </dt>
          <dd>{p.children}</dd>
        </div>
      ))}
    </dl>
  )
}
