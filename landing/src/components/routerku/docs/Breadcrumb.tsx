import { Link } from '@tanstack/react-router'
import { findNav } from './docsNav'

/** Beranda › Docs › (grup) › halaman. Tidak muncul di /docs sendiri. */
export default function Breadcrumb({ pathname }: { pathname: string }) {
  const hit = findNav(pathname)
  if (!hit || pathname.replace(/\/+$/, '') === '/docs') return null
  return (
    <nav aria-label="Breadcrumb" className="rk-dc-crumb">
      <ol>
        <li><Link to="/" activeOptions={{ exact: true }} activeProps={{}}>Beranda</Link></li>
        <li><Link to={'/docs' as '/'} activeOptions={{ exact: true }} activeProps={{}}>Docs</Link></li>
        <li>{hit.group.title}</li>
        <li aria-current="page">{hit.item.title}</li>
      </ol>
    </nav>
  )
}
