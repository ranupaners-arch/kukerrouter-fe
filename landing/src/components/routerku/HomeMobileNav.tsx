const REGISTER = 'https://api.kukerjain.dev/register'
const LOGIN = 'https://api.kukerjain.dev/login'

const items: [string, string][] = [
  ['Model', '/#model'],
  ['Harga', '/pricing'],
  ['Docs', '/#docs'],
  ['Integrasi', '/#integrasi'],
]

// Menu mobile routerKu: daftar link + tombol masuk/daftar
export default function HomeMobileNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div id="mobile-navigation" role="dialog" aria-label="Navigasi mobile" aria-modal="true" className="fixed top-0 left-0 z-30 h-auto w-screen">
      <div className="light bg-gray-25 flex w-screen flex-col overflow-y-auto pt-24 md:hidden" style={{ height: '100dvh' }}>
        <nav className="mb-8 px-4 pb-10">
          <ul role="list" className="mb-10">
            {items.map(([label, href]) => (
              <li key={label} className="group/item">
                <a
                  href={href}
                  onClick={onNavigate}
                  className="flex w-full items-center justify-between border-t border-gray-400/10 py-3 text-[1.125rem]/6 font-medium text-gray-950 group-first/item:border-t-0"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <a
              href={REGISTER}
              className="inline-flex h-10 items-center justify-center rounded-md bg-gray-700 px-4 text-sm font-medium text-white ring-[0.5px] ring-gray-700 shadow-[0_1px_--theme(--color-white/0.07)_inset,0_1px_3px_--theme(--color-gray-900/0.2)]"
            >
              Daftar
            </a>
            <a
              href={LOGIN}
              className="inline-flex h-10 items-center justify-center rounded-md bg-white px-4 text-sm font-medium text-gray-950 ring-[0.5px] ring-gray-300"
            >
              Masuk
            </a>
          </div>
        </nav>
      </div>
    </div>
  )
}
