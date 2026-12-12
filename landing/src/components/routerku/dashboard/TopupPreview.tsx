import { Button, Input, Select, Table, Text } from '@cloudflare/kumo'
import { QrCodeIcon, WalletIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Panel, StatCard, StatusBadge, formatRp, formatUsd } from './DashPanel'
import {
  SAMPLE_BALANCE_RP,
  SAMPLE_PAYMENT_METHODS,
  SAMPLE_RATE_IDR_PER_USD,
  SAMPLE_TOPUPS,
  type SamplePaymentMethod,
} from './sample'

const MIN_RP = 10_000
const MAX_RP = 10_000_000
const PRESETS = [10_000, 50_000, 100_000, 500_000]

/** Balance card for the dashboard header row. */
export function BalanceCard({ className }: { className?: string }) {
  return (
    <StatCard
      className={className}
      label="Saldo kredit"
      value={formatRp(SAMPLE_BALANCE_RP)}
      hint={`Kurs ${formatRp(SAMPLE_RATE_IDR_PER_USD)} per 1 USD`}
      icon={<WalletIcon />}
    />
  )
}

const feeOf = (m: SamplePaymentMethod, amount: number): number => Math.round(amount * m.feeRate) + m.feeFlatRp

const methodName = (m: SamplePaymentMethod): string => {
  const parts = [m.feeRate > 0 ? `${(m.feeRate * 100).toFixed(1).replace('.', ',')}%` : '', m.feeFlatRp > 0 ? formatRp(m.feeFlatRp) : '']
  const fee = parts.filter(Boolean).join(' + ')
  return fee ? `${m.label} · biaya ${fee}` : m.label
}

/** Payment method select, same Select and labels as the dashboard picker. */
export function PaymentMethodPicker({ value, onChange, className }: {
  value: string
  onChange: (id: string) => void
  className?: string
}) {
  const names: Record<string, string> = Object.fromEntries(SAMPLE_PAYMENT_METHODS.map((m) => [m.id, methodName(m)]))
  return (
    <Select
      label="Metode pembayaran"
      className={`w-full ${className ?? ''}`}
      value={value}
      onValueChange={(v) => typeof v === 'string' && onChange(v)}
      renderValue={(v: string) => names[v] ?? v}
    >
      {SAMPLE_PAYMENT_METHODS.map((m) => (
        <Select.Option key={m.id} value={m.id}>{names[m.id]}</Select.Option>
      ))}
    </Select>
  )
}

/** Decorative placeholder shaped like a QR code. It encodes nothing. */
function FakeQr() {
  const cells = 21
  const inFinder = (r: number, c: number) => (r < 8 && c < 8) || (r < 8 && c >= cells - 8) || (r >= cells - 8 && c < 8)
  const dark = (r: number, c: number) => !inFinder(r, c) && (r * 7 + c * 13 + r * c) % 5 < 2
  const finder = 'absolute size-8 border-[5px] border-neutral-900 bg-white'
  const dot = 'absolute inset-0 m-auto size-2 bg-neutral-900'
  return (
    <div className="space-y-2 text-center">
      <div aria-hidden className="relative mx-auto grid size-44 grid-cols-[repeat(21,minmax(0,1fr))] bg-white p-3">
        {Array.from({ length: cells * cells }, (_, i) => {
          const r = Math.floor(i / cells)
          const c = i % cells
          return <span key={i} className={dark(r, c) ? 'bg-neutral-900' : undefined} />
        })}
        <span className={`${finder} top-3 left-3`}><span className={dot} /></span>
        <span className={`${finder} top-3 right-3`}><span className={dot} /></span>
        <span className={`${finder} bottom-3 left-3`}><span className={dot} /></span>
      </div>
      <Text variant="secondary" size="xs">Contoh tampilan saja, bukan kode pembayaran sungguhan.</Text>
    </div>
  )
}

/** Amount entry with presets, a cost summary and a fake "Bayar" step. */
export function TopupPreview({ className }: { className?: string }) {
  const [methodId, setMethodId] = useState(SAMPLE_PAYMENT_METHODS[0].id)
  const [amount, setAmount] = useState('50000')
  const [showQr, setShowQr] = useState(false)
  const method = SAMPLE_PAYMENT_METHODS.find((m) => m.id === methodId) ?? SAMPLE_PAYMENT_METHODS[0]

  const value = Number(amount)
  const valid = amount !== '' && Number.isFinite(value) && value >= MIN_RP && value <= MAX_RP
  const fee = valid ? feeOf(method, value) : 0
  const total = valid ? value + fee : 0
  const credit = valid ? value / SAMPLE_RATE_IDR_PER_USD : 0
  const error = amount === '' ? undefined : value < MIN_RP ? `Minimal ${formatRp(MIN_RP)}.` : value > MAX_RP ? `Maksimal ${formatRp(MAX_RP)}.` : undefined

  const change = (next: string) => {
    setAmount(next)
    setShowQr(false)
  }

  return (
    <Panel title="Isi saldo" className={className}>
      <div className="space-y-4">
        <PaymentMethodPicker value={methodId} onChange={(id) => { setMethodId(id); setShowQr(false) }} />
        <Input
          label="Nominal (IDR)"
          type="number"
          inputMode="numeric"
          min={MIN_RP}
          max={MAX_RP}
          step={1000}
          placeholder="Masukkan nominal"
          value={amount}
          onChange={(e) => change(e.target.value)}
          description={`Minimal ${formatRp(MIN_RP)}, maksimal ${formatRp(MAX_RP)}`}
          error={error}
        />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PRESETS.map((p) => (
            <Button
              key={p}
              type="button"
              variant={amount === String(p) ? 'primary' : 'secondary'}
              className="w-full justify-center"
              onClick={() => change(String(p))}
            >
              {formatRp(p)}
            </Button>
          ))}
        </div>
        <div className="space-y-1.5 rounded-lg bg-kumo-tint px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <Text variant="secondary" size="sm">Kurs</Text>
            <Text variant="mono">{`1 USD = ${formatRp(SAMPLE_RATE_IDR_PER_USD)}`}</Text>
          </div>
          <div className="flex items-center justify-between gap-4">
            <Text variant="secondary" size="sm">Biaya layanan</Text>
            <Text variant="mono">{formatRp(fee)}</Text>
          </div>
          <div className="flex items-center justify-between gap-4">
            <Text variant="secondary" size="sm">Total bayar</Text>
            <Text variant="mono">{formatRp(total)}</Text>
          </div>
          <div className="flex items-center justify-between gap-4">
            <Text variant="secondary" size="sm">Kredit yang didapat</Text>
            <Text variant="mono" size="lg">{valid ? formatUsd(credit) : '—'}</Text>
          </div>
        </div>
        <Button variant="primary" className="w-full justify-center" icon={<QrCodeIcon />} disabled={!valid} onClick={() => setShowQr(true)}>
          {`Bayar ${formatRp(total)}`}
        </Button>
        {showQr && valid && <FakeQr />}
      </div>
    </Panel>
  )
}

/** Recent top-ups as a compact table. */
export function TopupHistory({ className }: { className?: string }) {
  return (
    <Panel flush title="Riwayat top-up" className={className}>
      <Table>
        <Table.Header>
          <Table.Row>
            <Table.Head>Tanggal</Table.Head>
            <Table.Head>Nominal</Table.Head>
            <Table.Head>Kredit</Table.Head>
            <Table.Head>Status</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {SAMPLE_TOPUPS.map((t) => (
            <Table.Row key={t.id}>
              <Table.Cell>
                <div className="text-xs text-kumo-subtle">{t.date}</div>
                <div className="text-xs text-kumo-subtle">{t.method}</div>
              </Table.Cell>
              <Table.Cell className="font-mono text-sm">{formatRp(t.amountRp)}</Table.Cell>
              <Table.Cell className="font-mono text-sm">{formatUsd(t.creditUsd)}</Table.Cell>
              <Table.Cell><StatusBadge status={t.status} /></Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Panel>
  )
}
