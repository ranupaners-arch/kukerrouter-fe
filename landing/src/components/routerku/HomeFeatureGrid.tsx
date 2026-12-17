import './routerku.css'
import type { ReactNode } from 'react'
import { DashVisual } from './HomeDashVisuals'
import ShadowScope from './ShadowScope'
import {
  BillingVisual,
  CachingVisual,
  EndpointVisual,
  FreeModelsVisual,
  SdkVisual,
  StreamingVisual,
  SwapVisual,
  ZdrVisual,
} from './FeatureVisuals'
import { useT } from './lang'
import type { ModelStats } from './modelStats'
import { EndpointFlow, QrisFlow } from './FlowCards'

// Grid fitur "Satu pintu ke 70+ model": 3 baris (Akses model / Bayar / Kontrol).
// Tiap kartu: judul pendek, satu kalimat, lalu visual yang menunjukkan isinya.

function Card({ title, text, className = '', visClass = '', children }: { title: string; text: string; className?: string; visClass?: string; children: ReactNode }) {
  const t = useT()
  return (
    <div
      className={`rk-card group relative isolate flex flex-col rounded-2xl bg-gray-900 shadow-[inset_0_1px,inset_0_0_0_1px] shadow-white/[0.025] overflow-hidden ${className}`}
    >
      <div className="rk-card-h">
        <h3 className="rk-card-title">{t(title)}</h3>
        <p className="rk-card-text">{t(text)}</p>
      </div>
      <div className={`rk-card-v ${visClass}`}>{children}</div>
    </div>
  )
}

function Row({ label, hint, className, children }: { label: string; hint: string; className: string; children: ReactNode }) {
  const t = useT()
  return (
    <section aria-label={t(label)}>
      <div className="rk-row-label">
        {t(label)}
        <span>{t(hint)}</span>
      </div>
      <div className={`rk-grid ${className}`}>{children}</div>
    </section>
  )
}

/** Visual buatan sendiri, dirender di Shadow DOM gelap supaya Tailwind-nya terpisah dari CSS clone. */
function Mock({ children }: { children: ReactNode }) {
  return (
    <ShadowScope dark className="w-full" rootClassName="w-full">
      {children}
    </ShadowScope>
  )
}

export default function HomeFeatureGrid({ stats }: { stats: ModelStats }) {
  return (
    <div className="rk-feat">
      <Row label="Cara kerja" hint="Dua alur utama, digambar bergerak" className="rk-g-2">
        <Card title="Satu request, banyak provider" text="Request-mu masuk ke satu endpoint, KukerKey meneruskannya ke provider model yang kamu pilih.">
          <EndpointFlow />
        </Card>
        <Card title="Top-up QRIS jadi saldo" text="Scan, bayar dalam Rupiah, kredit langsung masuk ke akunmu.">
          <QrisFlow />
        </Card>
      </Row>

      <Row label="Akses model" hint="Satu endpoint untuk semua provider" className="rk-g-4">
        <Card title="Satu endpoint" text="Satu base URL untuk 70+ model dari banyak provider.">
          <Mock><EndpointVisual /></Mock>
        </Card>
        <Card title="Ganti model tanpa ubah kode" text="Cukup ganti nama model di request-mu.">
          <Mock><SwapVisual /></Mock>
        </Card>
        <Card title="Kompatibel SDK OpenAI & Anthropic" text="Pakai library yang sudah kamu kenal, ganti base URL saja.">
          <Mock><SdkVisual /></Mock>
        </Card>
        <Card title="Streaming" text="Respons mengalir token demi token ke aplikasimu.">
          <Mock><StreamingVisual /></Mock>
        </Card>
      </Row>

      <Row label="Bayar" hint="Rupiah, QRIS, tanpa kartu kredit" className="rk-g-pay">
        <Card title="Bayar Rupiah via QRIS" text="Top-up pakai QRIS, tanpa kartu kredit." className="rk-pay-qris" visClass="rk-v-stretch rk-v-qris">
          <DashVisual name="qris" dark natural />
        </Card>
        <Card title="Model gratis" text="Coba dan prototyping dulu tanpa biaya.">
          <Mock><FreeModelsVisual stats={stats} /></Mock>
        </Card>
        <Card title="Tanpa verifikasi billing berulang" text="Top-up sekali, tidak perlu daftar billing di tiap platform.">
          <Mock><BillingVisual /></Mock>
        </Card>
        <Card title="Smart prompt caching" text="Hemat hingga 90% untuk prompt yang berulang." className="rk-pay-cache">
          <Mock><CachingVisual stats={stats} /></Mock>
        </Card>
      </Row>

      <Row label="Kontrol" hint="Key, log, dan privasi" className="rk-g-ctl">
        <Card title="Kontrol API key" text="Atur limit kredit, IP, dan masa berlaku tiap key." className="rk-ctl-keys" visClass="rk-v-stretch rk-v-keys">
          <DashVisual name="keys" dark natural />
        </Card>
        <Card title="Log usage per request" text="Lihat model, token, status, dan biaya tiap request." className="rk-ctl-log" visClass="rk-v-stretch rk-v-log">
          <DashVisual name="usage-log" dark natural />
        </Card>
        <Card title="Zero Data Retention" text="Pilih model yang prompt-nya tidak disimpan oleh provider." className="rk-ctl-zdr">
          <Mock><ZdrVisual stats={stats} /></Mock>
        </Card>
      </Row>
    </div>
  )
}
