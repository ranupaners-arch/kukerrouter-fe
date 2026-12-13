import type { ReactNode } from 'react'

/** Tabel sederhana yang bisa digulir horizontal di layar sempit. */
export function DocsTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="rk-dc-tablewrap">
      <table className="rk-dc-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export type DocsCard = { href: string; title: string; desc: string }

/** Kartu tautan (indeks, "langkah berikutnya"). */
export function DocsCards({ cards }: { cards: DocsCard[] }) {
  return (
    <ul className="rk-dc-cards">
      {cards.map((c) => (
        <li key={c.href}>
          <a href={c.href}>
            <strong>{c.title}</strong>
            <span>{c.desc}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Langkah bernomor. */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="rk-dc-steps">{children}</ol>
}
