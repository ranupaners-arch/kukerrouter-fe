import type { ModelStats } from './modelStats'
import { T } from './lang'
import { ModelLogo, ProviderLogo, type LogoId } from './ProviderLogo'

// Visual kartu fitur KukerKey. Latar kartu gelap (gray-900), teks terang.
// Semua komponen murni tanpa state. Lebar target 280px sampai 560px, jadi teks
// dibungkus (break-all / break-words) dan baris memakai flex-wrap.

/* ---------- ikon kecil (inline SVG) ---------- */

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 13l4 4L19 7" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0 text-emerald-400"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
    </svg>
  )
}

/* ---------- 1. EndpointVisual ---------- */

const ENDPOINT_ROWS: { id: LogoId; name: string }[] = [
  { id: 'openai', name: 'OpenAI' },
  { id: 'anthropic', name: 'Anthropic' },
  { id: 'gemini', name: 'Gemini' },
  { id: 'deepseek', name: 'DeepSeek' },
  { id: 'qwen', name: 'Qwen' },
  { id: 'zai', name: 'Z.AI GLM' },
]

// Tinggi tiap baris provider; kurva cabang berakhir di tengah tiap baris.
// pathLength={90} menyamakan panjang semua garis dengan stroke-dasharray animasi (shadow.css), supaya batang
// yang lebih panjang dari 90 tidak terpotong jadi garis putus-putus.
const ROW_H = 30
const FAN_H = ENDPOINT_ROWS.length * ROW_H
const TRUNK_X = 14

export function EndpointVisual() {
  return (
    <div className="w-full p-4">
      <div className="rounded-lg border border-white/10 bg-black/40 px-3 py-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-gray-500">base_url</p>
        <p className="mt-0.5 whitespace-nowrap font-mono text-[11px] text-gray-100">
          https://api.kukerjain.dev/v1
        </p>
      </div>

      <div className="relative" style={{ height: FAN_H }}>
        <svg
          className="rk-fan absolute left-0 top-0 w-9"
          style={{ height: FAN_H }}
          viewBox={`0 0 36 ${FAN_H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            data-rk="route"
            pathLength={90}
            d={`M ${TRUNK_X} 0 L ${TRUNK_X} ${FAN_H - ROW_H / 2 - 12}`}
            fill="none"
            stroke="#6b7280"
            strokeWidth={1.25}
            vectorEffect="non-scaling-stroke"
          />
          {ENDPOINT_ROWS.map((row, i) => {
            const y = ROW_H / 2 + i * ROW_H
            return (
              <path
                key={row.id}
                data-rk="route"
                pathLength={90}
                d={`M ${TRUNK_X} ${y - 12} C ${TRUNK_X} ${y - 4} ${TRUNK_X + 4} ${y} ${TRUNK_X + 12} ${y} L 36 ${y}`}
                fill="none"
                stroke="#6b7280"
                strokeWidth={1.25}
                vectorEffect="non-scaling-stroke"
              />
            )
          })}
        </svg>

        <div className="absolute inset-y-0 left-10 right-0 flex flex-col">
          {ENDPOINT_ROWS.map((row) => (
            <div
              key={row.id}
              data-rk="provider"
              className="flex min-w-0 items-center gap-2 text-xs text-gray-300"
              style={{ height: ROW_H }}
            >
              <ProviderLogo id={row.id} size={14} className="shrink-0 text-gray-400" />
              <span className="min-w-0 truncate leading-tight">{row.name}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-[11px] text-gray-500"><T k="satu base URL, model dari banyak provider" /></p>
    </div>
  )
}

/* ---------- 2. SwapVisual ---------- */

type Tone = 'ctx' | 'del' | 'add' | 'code' | 'hl'

// Semua tone punya border kiri 2px, dan padding kiri dikurangi 2px saat ada border
// yang terlihat, supaya teks tiap baris sejajar.
const TONE: Record<Tone, string> = {
  ctx: 'border-transparent pl-3 text-gray-500',
  del: 'border-red-400/60 bg-red-500/10 pl-[10px] text-red-300',
  add: 'border-emerald-400/60 bg-emerald-500/10 pl-[10px] text-emerald-300',
  code: 'border-transparent pl-3 text-gray-300',
  hl: 'border-emerald-400 bg-emerald-400/10 pl-[10px] text-emerald-200',
}

function CodeLine({ tone, text, logo }: { tone: Tone; text: string; logo?: LogoId }) {
  return (
    <div className={`flex min-w-0 items-center gap-2 border-l-2 pr-3 ${TONE[tone]}`}>
      <span className="min-w-0 flex-1 whitespace-pre-wrap break-all">{text}</span>
      {logo && <ProviderLogo id={logo} size={12} className="text-gray-400" />}
    </div>
  )
}

export function SwapVisual() {
  return (
    <div className="w-full p-4">
      <div className="overflow-hidden rounded-lg border border-white/10 bg-black/40 py-2 font-mono text-[10px] leading-relaxed">
        <CodeLine tone="ctx" text={'  "messages": [...]'} />
        <CodeLine tone="ctx" text={'  "stream": true'} />
        <CodeLine tone="del" text={'- "model": "gpt-5.4"'} logo="openai" />
        <CodeLine tone="add" text={'+ "model": "claude-haiku-5-5"'} logo="anthropic" />
      </div>
      <p className="mt-3 text-[11px] text-gray-500"><T k="hanya nama model yang berubah" /></p>
    </div>
  )
}

/* ---------- 3. SdkVisual ---------- */

function SdkChip({ logo, label }: { logo: LogoId; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-200">
      <ProviderLogo id={logo} size={12} className="text-gray-300" />
      {label}
    </span>
  )
}

export function SdkVisual() {
  return (
    <div className="w-full p-3">
      <div className="flex flex-wrap gap-2">
        <SdkChip logo="openai" label="OpenAI SDK" />
        <SdkChip logo="anthropic" label="Anthropic SDK" />
      </div>
      <div className="mt-3 overflow-hidden rounded-lg border border-white/10 bg-black/40 py-2 font-mono text-[10px] leading-relaxed">
        <CodeLine tone="code" text="from openai import OpenAI" />
        <CodeLine tone="hl" text={'base="https://api.kukerjain.dev/v1"'} />
        <CodeLine tone="code" text="client = OpenAI(base_url=base)" />
      </div>
      <p className="mt-3 text-[11px] text-gray-500"><T k="ganti base URL, kode lain tetap" /></p>
    </div>
  )
}

/* ---------- 4. StreamingVisual ---------- */

export function StreamingVisual() {
  return (
    <div className="w-full p-4">
      <span className="inline-flex rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
        stream: true
      </span>

      <div className="mt-3 space-y-1 rounded-lg border border-white/10 bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-gray-400">
        <div data-rk="chunk" className="break-all">{'data: {"content":"Halo"}'}</div>
        <div data-rk="chunk" className="break-all">{'data: {"content":" dari"}'}</div>
        <div data-rk="chunk" className="break-all">{'data: {"content":" KukerKey"}'}</div>
      </div>

      <div className="mt-3 rounded-xl bg-white/5 p-3 text-sm text-gray-100">
        <T k="Halo dari KukerKey" />
        <span className="rk-caret ml-0.5 inline-block w-1.5 h-3.5 bg-emerald-400 align-middle" />
      </div>
    </div>
  )
}

/* ---------- 5. FreeModelsVisual ---------- */

export function FreeModelsVisual({ stats }: { stats: ModelStats }) {
  const shown = stats.freeSample.slice(0, 4)
  const rest = stats.free - 4

  return (
    <div className="w-full p-4">
      <ul className="divide-y divide-white/5 rounded-lg border border-white/10 bg-white/[0.03]">
        {shown.map((slug) => (
          <li key={slug} className="flex min-w-0 items-center gap-2 px-3 py-2">
            <ModelLogo slug={slug} size={14} className="text-gray-400" />
            <span title={slug} className="min-w-0 flex-1 truncate font-mono text-[11px] text-gray-200">{slug}</span>
            <span className="flex-none rounded border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-px text-[10px] font-medium tracking-wide text-emerald-300">
              GRATIS
            </span>
          </li>
        ))}
      </ul>
      {rest > 0 && <p className="mt-3 text-[11px] text-gray-500">{`+ ${rest} model gratis lainnya`}</p>}
    </div>
  )
}

/* ---------- 6. BillingVisual ---------- */

const BILLING_OLD: { id: LogoId; name: string }[] = [
  { id: 'openai', name: 'OpenAI' },
  { id: 'anthropic', name: 'Anthropic' },
  { id: 'gemini', name: 'Google' },
]

export function BillingVisual() {
  return (
    <div className="flex w-full flex-wrap gap-3 p-4">
      <div className="min-w-0 flex-1 basis-48 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <p className="text-[10px] uppercase tracking-wider text-gray-500"><T k="Biasanya" /></p>
        <ul className="mt-2 space-y-2">
          {BILLING_OLD.map((p) => (
            <li key={p.id} className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-gray-400">
              <ProviderLogo id={p.id} size={14} className="text-gray-400" />
              <span className="text-gray-300">{p.name}</span>
              <span className="min-w-0 break-words text-[11px] text-gray-600 line-through">
                <T k="kartu kredit + verifikasi" />
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="min-w-0 flex-1 basis-48 rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-3">
        <p className="text-[10px] uppercase tracking-wider text-emerald-300"><T k="Dengan KukerKey" /></p>
        <div className="mt-2 flex min-w-0 items-start gap-2 text-emerald-300">
          <CheckIcon />
          <div className="min-w-0">
            <p className="text-sm text-gray-100"><T k="1 saldo via QRIS" /></p>
            <p className="break-words text-xs text-gray-400"><T k="semua provider langsung jalan" /></p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- 7. CachingVisual ---------- */

function CacheBar({
  label,
  value,
  widthPct,
  fillClass,
}: {
  label: string
  value: string
  widthPct: number
  fillClass: string
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs">
        <span className="text-gray-300">{label}</span>
        <span className="font-mono text-[11px] text-gray-400">{value}</span>
      </div>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/5">
        <div
          data-rk="bar"
          className={`h-full rounded-full ${fillClass}`}
          style={{ width: `${widthPct}%` }}
        />
      </div>
    </div>
  )
}

export function CachingVisual({ stats }: { stats: ModelStats }) {
  const { slug, inputUsd, cacheReadUsd } = stats.cache
  const ratio = inputUsd > 0 ? cacheReadUsd / inputUsd : 0
  // Minimal 4% supaya bar cache tetap terlihat saat rasio sangat kecil.
  const cachePct = Math.max(4, ratio * 100)
  const savePct = Math.round((1 - ratio) * 100)

  return (
    <div className="w-full p-4">
      <div className="space-y-3">
        <CacheBar label="Input biasa" value={`$${inputUsd}/1 jt token`} widthPct={100} fillClass="bg-gray-500" />
        <CacheBar label="Cache hit" value={`$${cacheReadUsd}/1 jt token`} widthPct={cachePct} fillClass="bg-emerald-400" />
      </div>
      <p className="mt-3 break-words text-[11px] text-gray-500">
        {`contoh: ${slug}; hemat ${savePct}% untuk prompt yang berulang`}
      </p>
    </div>
  )
}

/* ---------- 8. ZdrVisual ---------- */

export function ZdrVisual({ stats }: { stats: ModelStats }) {
  return (
    <div className="w-full p-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="w-28 shrink-0">
          <p className="text-4xl font-semibold tabular-nums text-emerald-300">{stats.zdr}</p>
          <p className="mt-1 text-xs leading-snug text-gray-400">
            {`dari ${stats.total} model mendukung zero data retention`}
          </p>
        </div>

        <ul className="flex min-w-0 flex-1 basis-40 flex-wrap gap-1.5">
          {stats.zdrSample.map((slug) => (
            <li
              key={slug}
              data-rk="chip"
              className="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1"
            >
              <ModelLogo slug={slug} size={12} className="text-gray-400" />
              <span className="min-w-0 break-all font-mono text-[11px] text-gray-200">{slug}</span>
              <ShieldIcon />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
