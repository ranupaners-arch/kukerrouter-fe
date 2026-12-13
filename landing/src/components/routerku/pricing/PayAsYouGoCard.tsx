import './pricing.css'
import type { CSSProperties } from 'react'
import { LOGO_BRAND, PROVIDERS, ProviderLogo } from '../ProviderLogo'
import type { ModelStats } from '../modelStats'
import type { BillingInfo } from './billingInfo'
import { formatRp } from './formatPrice'

const REGISTER = 'https://api.kukerjain.dev/register'
const LOGIN = 'https://api.kukerjain.dev/login'
const BASE_URL = 'https://api.kukerjain.dev/v1'

/** Warna hover logo di latar gelap: merek yang logonya hitam memakai putih supaya tetap terlihat. */
const hoverColor = (id: keyof typeof LOGO_BRAND) => (LOGO_BRAND[id] === '#0b0b0f' ? '#ffffff' : LOGO_BRAND[id])

function Check() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-0.5 size-4 flex-none">
      <rect width="16" height="16" rx="8" className="fill-white" fillOpacity="0.1" />
      <path
        className="fill-white"
        d="M10.5213 5.32095C10.7122 5.10277 11.0442 5.08053 11.2624 5.27139C11.4806 5.4623 11.5028 5.79431 11.312 6.01252L7.22864 10.6792C7.133 10.7885 6.99611 10.8532 6.85095 10.8581C6.70573 10.8629 6.56462 10.8076 6.46187 10.7048L4.71187 8.95482C4.50685 8.7498 4.50685 8.41701 4.71187 8.21198C4.9169 8.00696 5.24969 8.00696 5.45471 8.21198L6.80766 9.56493L10.5213 5.32095Z"
      />
    </svg>
  )
}

function Item({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <Check />
      <div className="space-y-1">
        <div className="body-3 text-pretty text-white">{children}</div>
        {sub ? <div className="body-3 text-pretty text-gray-300">{sub}</div> : null}
      </div>
    </li>
  )
}

/** Satu-satunya "paket": bayar sesuai pemakaian. Semua angka dari data live (atau snapshot), tidak ada yang dikarang. */
export default function PayAsYouGoCard({ stats, billing }: { stats: ModelStats; billing: BillingInfo }) {
  return (
    <div className="mx-auto w-full max-w-[64rem]" data-live={stats.live && billing.live ? 'true' : 'false'}>
      <div className="relative rounded-xl border border-white/12 border-transparent p-1 [background:radial-gradient(294%_111%_at_50%_0%,rgba(93,227,255,0.35)_7%,rgba(54,157,242,0.30)_22%,rgba(101,75,246,0.15)_64%,rgba(21,21,24,0)_100%)_border-box] before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-gray-950 after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:opacity-30 after:[background:radial-gradient(294%_111%_at_50%_0%,rgba(93,227,255,0.35)_7%,rgba(54,157,242,0.30)_22%,rgba(101,75,246,0.15)_64%,rgba(21,21,24,0)_100%)]">
        <div className="rk-pr-grid relative isolate z-10">
          <div className="relative overflow-clip rounded-lg p-6 ring-1 ring-white/8 ring-inset after:absolute after:inset-0 after:-z-10 after:bg-linear-to-b after:from-white after:to-white/30 after:opacity-[0.08]">
            <h2 className="heading-6 text-white">Bayar sesuai pemakaian</h2>
            <p className="body-3 mt-6 text-gray-300">Top-up mulai dari</p>
            <div className="heading-4 mt-1 text-white">{formatRp(billing.minTopupIdr)}</div>
            <p className="body-3 mt-2 text-gray-300">lewat QRIS, tanpa kartu kredit</p>
            <p className="body-3 mt-6 text-white">
              Isi saldo dalam Rupiah, lalu pakai model mana saja. Saldo berkurang sesuai pemakaian.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={REGISTER}
                className="group relative isolate inline-flex h-9 w-full items-center justify-center overflow-hidden rounded-md bg-purple-500 px-3 text-sm font-medium text-white shadow-[0_1px_--theme(--color-white/0.07)_inset,0_1px_3px_--theme(--color-gray-900/0.2)] ring-[0.5px] ring-purple-500 transition duration-300 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-md before:bg-linear-to-b before:from-white/20 before:opacity-50 before:transition-opacity before:duration-300 hover:before:opacity-100 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-md after:bg-linear-to-b after:from-white/10 after:from-46% after:to-54% after:mix-blend-overlay"
              >
                Daftar dan top-up
              </a>
              <a href={LOGIN} className="body-3 text-center text-gray-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white">
                Sudah punya akun? Masuk
              </a>
              <a href="#harga-model" className="body-3 text-center text-gray-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white">
                Lihat harga per model
              </a>
            </div>
          </div>
          <div className="p-6">
            <p className="label-3 text-white">Yang kamu dapat:</p>
            <ul role="list" className="mt-4 space-y-3 text-sm/5">
              <Item sub={`${stats.zdr} di antaranya mendukung Zero Data Retention (ZDR)`}>Satu API key untuk {stats.total} model</Item>
              <Item sub={`Nominal top-up ${formatRp(billing.minTopupIdr)} sampai ${formatRp(billing.maxTopupIdr)}`}>
                Saldo dalam Rupiah, top-up lewat QRIS
              </Item>
              <Item>{stats.free} model gratis untuk eksplorasi</Item>
              <Item sub={'Format Anthropic juga didukung'}>Satu endpoint standar OpenAI: {BASE_URL}</Item>
              <Item>Limit kredit, model yang diizinkan, dan IP allowlist untuk tiap API key</Item>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-14">
        <p className="rk-pr-cap">Provider yang tersedia di routerKu</p>
        <div className="rk-pr-prov">
          {PROVIDERS.map((p) => (
            <span key={p.id} className="rk-pr-prov-item" style={{ ['--brand' as string]: hoverColor(p.id) } as CSSProperties}>
              <ProviderLogo id={p.id} size={16} />
              {p.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
