import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { ListIcon, XIcon } from '@phosphor-icons/react'
import HomeHeader from '../HomeHeader'
import PageBackdrop from '../PageBackdrop'
import HomeFooter from '../HomeFooter'
import Breadcrumb from './Breadcrumb'
import DocsSidebar from './DocsSidebar'
import DocsToc from './DocsToc'
import PrevNext from './PrevNext'
import PageFooter from './PageFooter'
import { findNav } from './docsNav'
import './docs.css'

/** Judul halaman: eyebrow (nama grup) + H1 + lead + "terakhir diperiksa" (diisi manual, bukan tanggal build). */
export function DocsPageHeader({ title, lead, checked }: { title: string; lead?: ReactNode; checked?: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const group = findNav(pathname)?.group.title
  return (
    <header className="rk-dc-head">
      {group ? <p className="rk-dc-eyebrow">{group}</p> : null}
      <h1>{title}</h1>
      {lead ? <p className="rk-dc-lead">{lead}</p> : null}
      {checked ? <p className="rk-dc-checked">Terakhir diperiksa: {checked}</p> : null}
    </header>
  )
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Layout bersama semua halaman /docs: sidebar kiri (drawer di mobile), artikel, TOC kanan, prev/next. */
export default function DocsLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  // tutup drawer saat pindah halaman
  useEffect(() => setOpen(false), [pathname])

  // drawer terbuka: kunci scroll, fokus ke dalam, Tab terkunci, Esc menutup, fokus kembali ke tombol
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    const el = drawerRef.current
    el?.querySelector<HTMLElement>(FOCUSABLE)?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !el) return
      const f = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      root.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
      toggleRef.current?.focus()
    }
  }, [open])

  const current = findNav(pathname)?.item.title

  return (
    <div className="rk-dc kj-light">
      <PageBackdrop variant="subtle" />
      <a className="rk-dc-skip" href="#main">Lewati ke konten</a>
      <HomeHeader themeToggle />
      <div className="rk-dc-mbar">
        <button
          ref={toggleRef}
          type="button"
          className="rk-dc-menu"
          aria-expanded={open}
          aria-controls="rk-dc-drawer"
          onClick={() => setOpen(true)}
        >
          <ListIcon size={18} aria-hidden="true" />
          Menu docs
        </button>
        {current ? <span>{current}</span> : null}
      </div>

      <div className="rk-dc-shell">
        <aside className="rk-dc-side">
          <DocsSidebar pathname={pathname} />
        </aside>

        {open ? (
          <div className="rk-dc-drawer-wrap">
            <div className="rk-dc-scrim" onClick={() => setOpen(false)} aria-hidden="true" />
            <div id="rk-dc-drawer" ref={drawerRef} className="rk-dc-drawer" role="dialog" aria-modal="true" aria-label="Navigasi docs">
              <button type="button" className="rk-dc-drawer-x" onClick={() => setOpen(false)} aria-label="Tutup navigasi docs">
                <XIcon size={18} aria-hidden="true" />
              </button>
              <DocsSidebar pathname={pathname} onNavigate={() => setOpen(false)} />
            </div>
          </div>
        ) : null}

        <main id="main" className="rk-dc-main">
          <DocsToc pathname={pathname} />
          <article className="rk-dc-article" data-docs-article>
            <Breadcrumb pathname={pathname} />
            {children}
            <PageFooter />
            <PrevNext pathname={pathname} />
          </article>
        </main>
      </div>

      <div className="light bg-gray-50">
        <HomeFooter />
      </div>
    </div>
  )
}
