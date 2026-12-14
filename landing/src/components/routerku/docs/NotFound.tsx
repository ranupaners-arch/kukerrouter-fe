import { Link } from '@tanstack/react-router'
import HomeHeader from '../HomeHeader'
import HomeFooter from '../HomeFooter'
import { DOCS_STYLESHEETS } from './docsMeta'
import './docs.css'

/** Halaman 404 bermerek. Status HTTP 404 diatur router; meta robots mencegah terindeks. */
export default function NotFound() {
  return (
    <div className="rk-dc kj-light">
      <meta name="robots" content="noindex" />
      {DOCS_STYLESHEETS.map((l) => (
        <link key={l.href} rel="stylesheet" href={l.href} precedence="default" />
      ))}
      <title>Halaman tidak ditemukan | Kukerjain Router</title>
      <HomeHeader themeToggle />
      <main id="main" className="rk-dc-nf">
        <div>
          <p className="rk-dc-nf-code">404</p>
          <h1>Halaman tidak ditemukan</h1>
          <p className="rk-dc-nf-text">Alamat yang kamu buka tidak ada atau sudah dipindahkan. Coba lewat dokumentasi atau halaman harga.</p>
          <div className="rk-dc-nf-actions">
            <Link to={'/docs' as '/'} className="kj-btn kj-btn--md kj-btn--primary">Buka docs</Link>
            <Link to="/pricing" className="kj-btn kj-btn--md kj-btn--outline">Lihat harga</Link>
          </div>
        </div>
      </main>
      <div className="light bg-gray-50">
        <HomeFooter />
      </div>
    </div>
  )
}
