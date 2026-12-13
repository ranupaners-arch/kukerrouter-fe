import CopyButton from './CopyButton'

export type KeyValueRow = { label: string; value: string; /** nilai yang disalin bila beda dari yang tampil; null = tanpa tombol salin */ copy?: string | null }

/** Kartu baris `label · nilai mono · salin` (base URL, autentikasi, model). */
export default function KeyValueCopy({ rows }: { rows: KeyValueRow[] }) {
  return (
    <dl className="rk-dc-kv">
      {rows.map((r) => (
        <div className="rk-dc-kv-row" key={r.label}>
          <dt>{r.label}</dt>
          <dd>
            <code>{r.value}</code>
            {r.copy === null ? null : <CopyButton text={r.copy ?? r.value} label={`Salin ${r.label}`} />}
          </dd>
        </div>
      ))}
    </dl>
  )
}
