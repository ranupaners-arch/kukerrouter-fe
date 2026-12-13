import './routerku.css'
import { LOGO_BRAND, PROVIDERS, ProviderLogo } from './ProviderLogo'

/** Marquee pelan berisi logo provider: abu-abu, berubah ke warna merek saat hover. */
export default function ProviderMarquee() {
  return (
    <div>
      <p className="rk-prov-cap">Model dari provider ini tersedia lewat satu endpoint</p>
      <div className="rk-prov" role="group" aria-label="Provider model yang tersedia">
        <div className="rk-prov-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="rk-prov-set" aria-hidden={copy === 1 ? 'true' : undefined} style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {PROVIDERS.map((p) => (
                <li key={p.id} className="rk-prov-item" style={{ ['--brand' as string]: LOGO_BRAND[p.id] }}>
                  <ProviderLogo id={p.id} size={24} />
                  {p.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
