import { Button, Checkbox, Input, LayerCard, Meter, Select, Switch, Text } from '@cloudflare/kumo'
import { ArrowsClockwiseIcon, XIcon } from '@phosphor-icons/react'
import { useState, type ReactNode } from 'react'
import { formatRp } from './DashPanel'
import { ModelLogo } from '../ProviderLogo'
import { SAMPLE_MODELS } from './sample'

/** Each field sits in its own card so it can be used on its own. */
function FieldCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <LayerCard className={className}>
      <LayerCard.Primary className="space-y-4">{children}</LayerCard.Primary>
    </LayerCard>
  )
}

const PERIOD_ITEMS = { none: 'Tidak pernah (limit total)', daily: 'Setiap hari', weekly: 'Setiap minggu', monthly: 'Setiap bulan' }
const EXPIRY_ITEMS = { keep: 'Tetap (11 Jan 2027)', never: 'Tidak pernah', '7': 'Dalam 7 hari', '30': 'Dalam 30 hari', '90': 'Dalam 90 hari', '365': 'Dalam 365 hari' }

/** Credit limit with live usage, reset period, expiry and Regenerate. */
export function CreditLimitField({ className }: { className?: string }) {
  const [limit, setLimit] = useState('200000')
  const [period, setPeriod] = useState('monthly')
  const [expiry, setExpiry] = useState('never')
  const [regenerated, setRegenerated] = useState(false)
  const used = 84_200
  const hasLimit = limit !== ''

  return (
    <FieldCard className={className}>
      <Input
        label="Batas kredit (Rp)"
        type="number"
        min="0"
        step="1000"
        placeholder="Tanpa batas"
        value={limit}
        onChange={(e) => setLimit(e.target.value)}
        description="Kosongkan agar key bisa memakai seluruh saldo akun."
      />
      {hasLimit && (
        <Meter label={formatRp(used)} customValue={`dari ${formatRp(Number(limit))}`} value={used} max={Math.max(Number(limit) || 0, 1)} showValue />
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Reset limit"
          className="w-full"
          value={hasLimit ? period : 'none'}
          disabled={!hasLimit}
          onValueChange={(v) => typeof v === 'string' && setPeriod(v)}
          items={PERIOD_ITEMS}
        />
        <Select
          label="Kedaluwarsa"
          className="w-full"
          value={expiry}
          onValueChange={(v) => typeof v === 'string' && setExpiry(v)}
          items={EXPIRY_ITEMS}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Text variant="secondary" size="xs">
          {regenerated ? 'Key baru disalin' : 'Regenerate membuat secret baru; secret lama langsung tidak berlaku.'}
        </Text>
        <Button size="sm" variant="secondary" icon={<ArrowsClockwiseIcon />} onClick={() => setRegenerated(true)}>
          Regenerate
        </Button>
      </div>
    </FieldCard>
  )
}

const ALLOW_MODELS = SAMPLE_MODELS.slice(0, 4)

/** Switch that restricts a key to a checklist of models. */
export function ModelAllowlistField({ className }: { className?: string }) {
  const [restricted, setRestricted] = useState(true)
  const [picked, setPicked] = useState<string[]>(['kukerouter-free', 'gpt-5.4-mini'])
  const toggle = (slug: string) =>
    setPicked((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]))

  return (
    <FieldCard className={className}>
      <Switch label="Batasi model" checked={restricted} onCheckedChange={(v: boolean) => setRestricted(v)} />
      <Text variant="secondary" size="xs">Key ini hanya bisa memanggil model yang dipilih.</Text>
      {restricted && (
        <div className="divide-y divide-kumo-hairline overflow-hidden rounded-lg border border-kumo-hairline">
          {ALLOW_MODELS.map((m) => (
            <label key={m.slug} className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-kumo-tint">
              <Checkbox checked={picked.includes(m.slug)} onCheckedChange={() => toggle(m.slug)} aria-label={m.name} />
              <ModelLogo slug={m.slug} size={16} className="text-kumo-subtle" />
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-kumo-strong">{m.name}</span>
              <span className="font-mono text-xs text-kumo-subtle">{m.slug}</span>
            </label>
          ))}
        </div>
      )}
      {restricted && picked.length === 0 && (
        <Text variant="error" size="xs">Pilih minimal satu model, atau matikan pembatasan.</Text>
      )}
    </FieldCard>
  )
}

/** Allowed IP list: add with Enter or the button, remove per row. */
export function IpAllowlistField({ className }: { className?: string }) {
  const [draft, setDraft] = useState('')
  const [ips, setIps] = useState<string[]>(['203.0.113.10', '10.0.0.0/8'])
  const add = () => {
    const value = draft.trim()
    if (value && !ips.includes(value)) setIps([...ips, value])
    setDraft('')
  }

  return (
    <FieldCard className={className}>
      <div className="space-y-1.5">
        <span className="text-sm font-medium text-kumo-strong">Alamat IP yang diizinkan</span>
        <div className="flex gap-2">
          <Input
            aria-label="Alamat IP"
            className="min-w-0 flex-1 font-mono"
            placeholder="203.0.113.10 atau 10.0.0.0/8"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                add()
              }
            }}
          />
          <Button variant="secondary" onClick={add}>Tambah</Button>
        </div>
      </div>
      <div className="divide-y divide-kumo-hairline overflow-hidden rounded-lg border border-kumo-hairline">
        {ips.length === 0 && <Text variant="secondary" size="sm">Semua alamat diizinkan.</Text>}
        {ips.map((ip) => (
          <div key={ip} className="flex items-center justify-between gap-2 px-3 py-2">
            <span className="font-mono text-sm text-kumo-strong">{ip}</span>
            <Button
              variant="ghost"
              shape="square"
              size="sm"
              icon={<XIcon />}
              aria-label={`Hapus ${ip}`}
              onClick={() => setIps(ips.filter((x) => x !== ip))}
            />
          </div>
        ))}
      </div>
      <Text variant="secondary" size="xs">Satu IP atau rentang CIDR per baris. Kosongkan untuk mengizinkan semua alamat.</Text>
    </FieldCard>
  )
}

/** Requests per minute and parallel requests, each with current usage. */
export function RateLimitFields({ className }: { className?: string }) {
  const [rpm, setRpm] = useState('60')
  const [parallel, setParallel] = useState('4')
  const usedRpm = 12
  const usedParallel = 1
  const max = (raw: string) => Math.max(Number(raw) || 1, 1)

  return (
    <FieldCard className={className}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Input label="Request per menit" type="number" min="1" step="1" placeholder="Default" value={rpm} onChange={(e) => setRpm(e.target.value)} description="Limit akun untuk semua key tetap berlaku." />
          <Meter label="Dipakai" customValue={`${usedRpm} / ${rpm || '—'}`} value={usedRpm} max={max(rpm)} showValue />
        </div>
        <div className="space-y-2">
          <Input label="Request paralel" type="number" min="1" step="1" placeholder="Default akun" value={parallel} onChange={(e) => setParallel(e.target.value)} description="Request yang berjalan bersamaan dengan key ini." />
          <Meter label="Dipakai" customValue={`${usedParallel} / ${parallel || '—'}`} value={usedParallel} max={max(parallel)} showValue />
        </div>
      </div>
    </FieldCard>
  )
}
