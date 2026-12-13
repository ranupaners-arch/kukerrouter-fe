import { Link } from '@tanstack/react-router'
import {
  BookOpenIcon, CodeIcon, CubeIcon, DatabaseIcon, GaugeIcon, KeyIcon, ListBulletsIcon, LockIcon, PlugIcon,
  RocketLaunchIcon, ShieldCheckIcon, TagIcon, TerminalWindowIcon, WalletIcon, WarningIcon, WaveformIcon,
} from '@phosphor-icons/react'
import { normalizePath, publishedGroups, type NavIcon } from './docsNav'

const ICONS: Record<NavIcon, typeof CodeIcon> = {
  book: BookOpenIcon, rocket: RocketLaunchIcon, cube: CubeIcon, lock: LockIcon, key: KeyIcon, terminal: TerminalWindowIcon,
  plug: PlugIcon, code: CodeIcon, stream: WaveformIcon, warning: WarningIcon, wallet: WalletIcon, shield: ShieldCheckIcon,
  gauge: GaugeIcon, database: DatabaseIcon, list: ListBulletsIcon, tag: TagIcon,
}

/** Sidebar grup dari docsNav. Item aktif = halaman saat ini. */
export default function DocsSidebar({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const current = normalizePath(pathname)
  return (
    <nav aria-label="Navigasi docs" className="rk-dc-nav">
      {publishedGroups().map((g) => (
        <div className="rk-dc-nav-group" key={g.title}>
          <p className="rk-dc-nav-title">{g.title}</p>
          <ul role="list">
            {g.items.map((i) => {
              const Icon = ICONS[i.icon]
              return (
                <li key={i.href}>
                  <Link to={i.href as '/'} onClick={onNavigate} activeOptions={{ exact: true }} activeProps={{}} aria-current={i.href === current ? 'page' : undefined}>
                    <Icon size={16} aria-hidden="true" />
                    <span>{i.title}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
