import type { ReactNode } from 'react'
import { ModelLogo, ProviderLogo, type LogoId } from './ProviderLogo'

// Potongan kecil halaman home KukerKey (gaya mengikuti clone Clerk)

/** Nama merek: "Kuker" warna teks, "Key" warna ungu merek. */
export function BrandName() {
  return (
    <>
      Kuker<span className="rk-brand-key">Key</span>
    </>
  )
}

export function Wordmark({ children }: { children: ReactNode }) {
  return <span className="text-[1.375rem] leading-none font-semibold tracking-tight text-gray-950">{children}</span>
}

const pill =
  'flex h-8 items-center gap-2 rounded-full bg-linear-to-b from-white to-gray-50 px-3 font-mono text-xs whitespace-nowrap text-gray-700 shadow-[0_1px_4px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.06)]'

export function PillRow({ items }: { items: ([string, string] | [string, string, LogoId])[] }) {
  return (
    <div className="flex gap-3 pr-3">
      {items.map((item) => {
        const [mark, text] = item
        const logo = item[2]
        return (
          <div key={text} className={pill}>
            <span className="text-gray-400">{mark}</span>
            {mark === 'model' ? (logo ? <ProviderLogo id={logo} size={14} className="text-gray-500" /> : <ModelLogo slug={text.replace(/"/g, '')} size={14} className="text-gray-500" />) : null}
            {text}
          </div>
        )
      })}
    </div>
  )
}

export function HomeTile({ name, href = '#', logo }: { name: string; href?: string; logo?: LogoId }) {
  return (
    <a
      className="group relative -mt-px -ml-px flex flex-none items-center justify-center border border-(--dots-border,var(--color-gray-800)) bg-gray-950 py-8 transition-[border-color,z-index] delay-150 hover:delay-0 hover:duration-300 focus:z-(--focus-z)! focus:transition-none w-1/2 sm:w-1/3"
      style={{ zIndex: 0, ['--focus-z' as string]: 1 }}
      href={href}
    >
      <div className="absolute inset-0 bg-linear-to-t from-gray-950 to-84%"></div>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(57.49% 50% at 50% 50%, rgb(19 19 22 / 0.8) 34.41%, rgb(19 19 22 / 0) 100%)' }}
      ></div>
      <div className="relative flex h-10 w-full items-center justify-center gap-2 px-2 text-center text-sm font-medium tracking-tight text-gray-300 transition-colors duration-300 group-hover:text-white">
        {logo && <ProviderLogo id={logo} size={18} />}
        {name}
      </div>
    </a>
  )
}
