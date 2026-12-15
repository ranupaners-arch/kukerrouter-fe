import type { ReactNode } from 'react'
import HomeHeader from '../HomeHeader'
import PageBackdrop from '../PageBackdrop'
import HomeFooter from '../HomeFooter'
import '../docs/docs.css'
import './models.css'

/** Kerangka halaman /models dan /models/<id>: header dan footer yang sama dengan home dan docs. */
export default function ModelsShell({ children }: { children: ReactNode }) {
  return (
    <div className="rk-dc kj-light">
      <PageBackdrop />
      <a className="rk-dc-skip" href="#main">
        Lewati ke konten
      </a>
      <HomeHeader themeToggle />
      <main id="main" className="rk-md-wrap">
        {children}
      </main>
      <div className="light bg-gray-50">
        <HomeFooter />
      </div>
    </div>
  )
}
