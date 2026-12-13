import type { ReactNode } from 'react'
import { ShieldCheckIcon } from '@phosphor-icons/react'
import { useI18n } from '../i18n'
import { useBranding } from '../lib/branding'

/** Logo routerKu (garis, tiga titik bercabang jadi satu). Warna ikut token brand, jadi terbaca di light dan dark. */
function RouterKuMark() {
  return (
    <svg viewBox="0 0 1024 1024" fill="none" className="size-11" aria-hidden>
      <rect x="92" y="85" width="840" height="846" rx="135" stroke="var(--kj-brand)" strokeWidth="74" />
      <g stroke="var(--kj-brand)" strokeWidth="50" strokeLinecap="round" strokeLinejoin="round">
        <path d="M512 282V757" />
        <path d="M277 282V350C277 410 300 440 340 460L420 500C480 532 512 580 512 650" />
        <path d="M747 282V350C747 410 724 440 684 460L604 500C544 532 512 580 512 650" />
      </g>
      <g fill="var(--kj-brand)">
        <circle cx="277" cy="282" r="63" />
        <circle cx="512" cy="282" r="63" />
        <circle cx="747" cy="282" r="63" />
        <circle cx="512" cy="757" r="63" />
      </g>
    </svg>
  )
}

/** Logo di atas kartu: selalu logo routerKu. */
export function AuthLogo() {
  return <RouterKuMark />
}

/** Kartu masuk/daftar bergaya Clerk: kartu putih berbayang lembut, badan, footer tautan, strip keamanan. */
export function AuthCard({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  const { t } = useI18n()
  const { site_name } = useBranding()
  return (
    <div className="rk-auth">
      <div className="rk-auth-card overflow-hidden rounded-2xl border border-kumo-hairline bg-kumo-base">
        <div className="space-y-6 px-6 pt-8 pb-8 sm:px-8">{children}</div>
        {footer && <div className="border-t border-kumo-hairline bg-kumo-tint/60 px-6 py-4 text-center sm:px-8">{footer}</div>}
        <div className="flex items-center justify-center gap-1.5 border-t border-kumo-hairline py-3 text-xs text-kumo-subtle">
          <ShieldCheckIcon weight="fill" className="size-3.5" aria-hidden />
          {t('auth.securedBy', { name: site_name })}
        </div>
      </div>
    </div>
  )
}
