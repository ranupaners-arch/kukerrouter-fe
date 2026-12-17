import type { CSSProperties } from 'react'
import { DASHBOARD_URL } from './authStatus'
import { LangSegment } from './LangMenu'
import { T } from './lang'

export const REGISTER_URL = 'https://api.kukerjain.dev/register'
export const LOGIN_URL = 'https://api.kukerjain.dev/login'

export const NAV_ITEMS: [string, string][] = [
  ['Beranda', '/'],
  ['Model', '/models'],
  ['Harga', '/pricing'],
  ['Docs', '/docs'],
]

// Panel menu mobile KukerKey: menempel di bawah bar header, isinya daftar link + tombol masuk/daftar.
// Tampilan diatur di homeHeader.css (awalan rk-hd-).
export default function HomeMobileNav({
  onNavigate,
  currentPath,
  signedIn = false,
  showLang = false,
  style,
}: {
  onNavigate?: () => void
  currentPath?: string
  signedIn?: boolean
  showLang?: boolean
  style?: CSSProperties
}) {
  return (
    <div id="mobile-navigation" className="rk-hd-panel" style={style}>
      <nav aria-label="Navigasi mobile">
        <ul role="list" className="rk-hd-plist">
          {NAV_ITEMS.map(([label, href]) => (
            <li key={label}>
              <a href={href} onClick={onNavigate} aria-current={currentPath && (href === currentPath || (!href.includes('#') && href !== '/' && currentPath.startsWith(href + '/'))) ? 'page' : undefined}>
                <span>
                  <T k={label} />
                </span>
                <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
                  <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        {showLang ? <LangSegment /> : null}
        <div className="rk-hd-pcta">
          {signedIn ? (
            <a href={DASHBOARD_URL} className="kj-btn kj-btn--lg kj-btn--primary">
              Dashboard
            </a>
          ) : (
            <>
              <a href={REGISTER_URL} className="kj-btn kj-btn--lg kj-btn--primary">
                <T k="Daftar" />
              </a>
              <a href={LOGIN_URL} className="kj-btn kj-btn--lg kj-btn--outline">
                <T k="Masuk" />
              </a>
            </>
          )}
        </div>
      </nav>
    </div>
  )
}
