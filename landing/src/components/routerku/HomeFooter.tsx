import { BrandName, Wordmark } from './HomeParts'
import { T } from './lang'

const REGISTER = 'https://api.kukerjain.dev/register'
const LOGIN = 'https://api.kukerjain.dev/login'

const cols: { title: string; links: [string, string][] }[] = [
  { title: 'Produk', links: [['Model', '/#model'], ['Harga', '/pricing'], ['Docs', '/docs'], ['Katalog model', '/models'], ['Integrasi', '/#integrasi']] },
  { title: 'Mulai', links: [['Daftar', REGISTER], ['Masuk', LOGIN]] },
  { title: 'Bantuan', links: [['Cara kerja', '/cara-kerja'], ['FAQ', '/faq'], ['Kontak', '/kontak'], ['Status', '/status'], ['support@kukerjain.dev', 'mailto:support@kukerjain.dev']] },
]

export default function HomeFooter() {
  return (
    <footer className="rk-footer [:where(&)]:mt-24 sm:[:where(&)]:mt-32 light" id="routerku-footer">
      <div className="mx-auto w-full px-6 sm:max-w-[40rem] md:max-w-[48rem] md:px-8 lg:max-w-[64rem] xl:max-w-[79rem]">
        <div className="grid grid-cols-1 gap-x-2 gap-y-10 lg:grid-cols-4">
          <div className="flex items-start pt-1">
            <a href="/" aria-label="KukerKey">
              <Wordmark>
                <BrandName />
              </Wordmark>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-10 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <h3 className="text-xs font-medium text-gray-500"><T k={c.title} /></h3>
                <ul className="mt-4 space-y-3 text-sm text-gray-950">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a className="transition-colors hover:text-gray-600" href={href}>
                        <T k={label} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 border-t border-gray-950/5 py-8 text-sm text-gray-600">© 2026 KukerKey / Kukerjain</div>
      </div>
    </footer>
  )
}
