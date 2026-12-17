import { useEffect, useRef, useState } from 'react'
import { useRouterState } from '@tanstack/react-router'
import HomeMobileNav, { LOGIN_URL, NAV_ITEMS, REGISTER_URL } from './HomeMobileNav'
import RouterkuLogo from './RouterkuLogo'
import { BrandName } from './HomeParts'
import { DASHBOARD_URL, useDashboardLogin } from './authStatus'
import { ThemeMenu } from './ThemeToggle'
import { LangMenu } from './LangMenu'
import { T } from './lang'
import './homeHeader.css'

// Header KukerKey: bar penuh yang menempel di tepi atas (tidak mengambang), sticky.
// Garis tipis dan blur latar baru muncul setelah halaman digulir.
// theme: 'light' untuk hero terang (home), 'dark' untuk hero gelap (pricing).
// Menu aktif: halaman persis, atau sub-halaman untuk menu yang punya bagian (mis. /docs/...)
const isCurrent = (href: string, path: string) => href === path || (href.startsWith('/') && !href.includes('#') && href !== '/' && path.startsWith(href + '/'))

// themeToggle: tampilkan pilihan tema terang/gelap/sistem
export default function HomeHeader({ theme = 'light', themeToggle = true }: { theme?: 'light' | 'dark'; themeToggle?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)
  const [panelH, setPanelH] = useState<number | undefined>(undefined)
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const signedIn = useDashboardLogin()
  // Terjemahan baru tersedia di beranda dan /pricing; halaman lain belum, jadi tombolnya disembunyikan di sana
  const showLang = pathname === '/' || pathname === '/pricing'

  // "stuck" = bar sudah menempel di atas dan halaman sudah digulir
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      setStuck(window.scrollY > 0 && el.getBoundingClientRect().top <= 0.5)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // menu mobile terbuka: kunci scroll, Escape menutup, otomatis tutup saat layar melebar
  useEffect(() => {
    if (!open) return
    const el = ref.current
    const fit = () => {
      if (el) setPanelH(Math.max(0, window.innerHeight - el.getBoundingClientRect().bottom))
    }
    fit()
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    window.addEventListener('resize', fit)
    return () => {
      root.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
      window.removeEventListener('resize', fit)
    }
  }, [open])

  return (
    <header
      ref={ref}
      id="header"
      className={'rk-hd rk-hd--' + theme + (theme === 'dark' ? ' kj-dark' : ' kj-light')}
      data-stuck={stuck || undefined}
      data-open={open || undefined}
    >
      <div className="rk-hd-bar">
        <a className="rk-hd-brand" href="/" aria-label="KukerKey">
          <RouterkuLogo className="rk-hd-mark" aria-hidden="true" />
          <span className="rk-hd-word">
            <BrandName />
          </span>
        </a>

        <nav className="rk-hd-nav" aria-label="Main">
          <ul role="list">
            {NAV_ITEMS.map(([label, href]) => (
              <li key={label}>
                <a href={href} aria-current={isCurrent(href, pathname) ? 'page' : undefined}>
                  <span>
                    <T k={label} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rk-hd-actions">
          {showLang ? <LangMenu /> : null}
          {themeToggle ? <ThemeMenu /> : null}
          {signedIn ? (
            <a className="kj-btn kj-btn--sm kj-btn--primary" href={DASHBOARD_URL}>
              Dashboard
              <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true">
                <path d="M2.5 6h7M6.5 3 9.5 6l-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ) : (
          <>
          <a className="kj-btn kj-btn--sm kj-btn--outline rk-hd-login" href={LOGIN_URL}>
            <T k="Masuk" />
          </a>
          <a className="kj-btn kj-btn--sm kj-btn--primary" href={REGISTER_URL}>
            <T k="Daftar" />
            <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true">
              <path d="M2.5 6h7M6.5 3 9.5 6l-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          </>
          )}
          <button
            ref={toggleRef}
            type="button"
            className="rk-hd-burger"
            aria-controls="mobile-navigation"
            aria-expanded={open}
            aria-label={open ? 'Tutup navigasi' : 'Buka navigasi'}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && <HomeMobileNav onNavigate={() => setOpen(false)} currentPath={pathname} signedIn={signedIn} showLang={showLang} style={panelH ? { height: panelH } : undefined} />}
    </header>
  )
}
