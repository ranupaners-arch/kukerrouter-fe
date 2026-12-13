import { useEffect, useState } from 'react'

type Item = { id: string; text: string; level: 2 | 3 }

/**
 * "Di halaman ini": dibangun di klien dari h2/h3 ber-id di dalam <article data-docs-article>.
 * Di layar lebar tampil sebagai kolom kanan; di bawah itu jadi <details> di atas artikel.
 */
export default function DocsToc({ pathname }: { pathname: string }) {
  const [items, setItems] = useState<Item[]>([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const root = document.querySelector('[data-docs-article]')
    if (!root) return
    const heads = Array.from(root.querySelectorAll<HTMLElement>('h2[id], h3[id]'))
    setItems(heads.map((h) => ({ id: h.id, text: (h.textContent ?? '').trim(), level: h.tagName === 'H2' ? 2 : 3 })))
    setActive('')
    if (!heads.length || typeof IntersectionObserver === 'undefined') return
    const seen = new Map<string, boolean>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting)
        const first = heads.find((h) => seen.get(h.id))
        if (first) setActive(first.id)
      },
      { rootMargin: '-72px 0px -65% 0px' },
    )
    heads.forEach((h) => io.observe(h))
    return () => io.disconnect()
  }, [pathname])

  if (items.length < 2) return null
  const list = (
    <ul role="list">
      {items.map((i) => (
        <li key={i.id} data-level={i.level}>
          <a href={'#' + i.id} aria-current={i.id === active ? 'location' : undefined}>
            {i.text}
          </a>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="rk-dc-tocwrap">
      <details className="rk-dc-toc-m">
        <summary>Di halaman ini</summary>
        {list}
      </details>
      <nav className="rk-dc-toc" aria-label="Di halaman ini">
        <p>Di halaman ini</p>
        {list}
      </nav>
    </div>
  )
}
