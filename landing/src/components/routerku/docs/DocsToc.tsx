import { useEffect, useState } from 'react'

type Item = { id: string; text: string; level: 2 | 3 }

/**
 * "Di halaman ini": dibangun di klien dari h2/h3 ber-id di dalam <article data-docs-article>.
 * Di layar lebar tampil sebagai kolom kanan; di bawah itu jadi <details> di atas artikel.
 */
export default function DocsToc({ pathname }: { pathname: string }) {
  const [items, setItems] = useState<Item[]>([])
  const [active, setActive] = useState('')

  // Dibangun ulang setiap kali isi artikel berubah (bukan hanya saat URL berubah): saat pindah halaman,
  // URL sudah berganti sebelum isi halaman baru tampil, jadi membaca heading saat itu memberi judul halaman lama.
  useEffect(() => {
    const root = document.querySelector('[data-docs-article]')
    if (!root) return
    let io: IntersectionObserver | null = null
    let sig = ''
    const build = () => {
      const heads = Array.from(root.querySelectorAll<HTMLElement>('h2[id], h3[id]'))
      const next = heads.map((h) => h.id).join('|')
      if (next === sig) return
      sig = next
      setItems(heads.map((h) => ({ id: h.id, text: (h.textContent ?? '').trim(), level: h.tagName === 'H2' ? 2 : 3 })))
      setActive('')
      io?.disconnect()
      if (!heads.length || typeof IntersectionObserver === 'undefined') return
      const seen = new Map<string, boolean>()
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) seen.set(e.target.id, e.isIntersecting)
          const first = heads.find((h) => seen.get(h.id))
          if (first) setActive(first.id)
        },
        { rootMargin: '-72px 0px -65% 0px' },
      )
      heads.forEach((h) => io!.observe(h))
    }
    build()
    const mo = new MutationObserver(build)
    mo.observe(root, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io?.disconnect()
    }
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
