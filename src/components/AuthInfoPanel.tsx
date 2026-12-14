import { KeyIcon, PlugsConnectedIcon, QrCodeIcon, TagIcon } from '@phosphor-icons/react'
import { useI18n, type MessageKey } from '../i18n'

/** Panel informasi di kiri halaman auth (desktop ≥ lg), bergaya split sign-in Clerk. Hanya visual. */
const POINTS: { key: MessageKey; icon: typeof KeyIcon }[] = [
  { key: 'auth.panel.oneKey', icon: KeyIcon },
  { key: 'auth.panel.openai', icon: PlugsConnectedIcon },
  { key: 'auth.panel.qris', icon: QrCodeIcon },
  { key: 'auth.panel.pricing', icon: TagIcon },
]

export function AuthInfoPanel() {
  const { t } = useI18n()
  return (
    <aside className="rk-auth-panel hidden lg:flex lg:w-[46%] lg:max-w-[720px] lg:shrink-0">
      <div className="flex w-full flex-col justify-between px-10 py-10 xl:px-16 xl:py-14">
        <a href="https://router.kukerjain.dev/" className="flex items-center gap-3" aria-label="KukerKey">
          <svg viewBox="0 0 1024 1024" fill="none" className="size-9" aria-hidden>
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
          <span className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-[-0.035em] text-kumo-strong">Kuker<span className="text-kumo-brand">Key</span></span>
        </a>

        <div className="max-w-md space-y-8">
          <h2 className="text-3xl leading-tight font-bold text-kumo-strong xl:text-4xl">{t('auth.panel.headline')}</h2>
          <ul className="space-y-4">
            {POINTS.map(({ key, icon: Icon }) => (
              <li key={key} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-kumo-base text-kumo-brand ring-1 ring-kumo-hairline">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="text-[15px] leading-6 text-kumo-default">
                  {t(key)}
                  {key === 'auth.panel.pricing' && (
                    <>
                      {' '}
                      <a href="https://router.kukerjain.dev/pricing" className="font-medium text-kumo-link underline underline-offset-2">
                        {t('auth.panel.pricingLink')}
                      </a>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="font-mono text-[11px] tracking-[0.08em] text-kumo-subtle uppercase">{t('auth.panel.compatNote')}</p>
          <pre className="overflow-x-auto rounded-lg border border-kumo-hairline bg-kumo-base px-4 py-3 font-mono text-xs leading-5 text-kumo-default"><code>{`import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.kukerjain.dev/v1",
    api_key=os.environ["KUKERKEY_API_KEY"],
)`}</code></pre>
        </div>
      </div>
    </aside>
  )
}
