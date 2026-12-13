import { Button, Input, Select, Table, Text } from '@cloudflare/kumo'
import { QrCodeIcon, WalletIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Panel, StatCard, StatusBadge, formatRp, formatUsd } from './DashPanel'
import {
  SAMPLE_BALANCE_RP,
  SAMPLE_PAYMENT_METHODS,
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
      icon={<WalletIcon />}
    />
  )
}

// Biaya QRIS adalah biaya internal, tidak ditampilkan ke user.
const methodName = (m: SamplePaymentMethod): string => m.label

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

/** Amount entry with presets, a balance summary and a display-only "Bayar" button. */
export function TopupPreview({ className }: { className?: string }) {
  const [methodId, setMethodId] = useState(SAMPLE_PAYMENT_METHODS[0].id)
  const [amount, setAmount] = useState('50000')

  const value = Number(amount)
  const valid = amount !== '' && Number.isFinite(value) && value >= MIN_RP && value <= MAX_RP
  // User membayar persis nominal dan mendapat saldo sebesar nominal (dalam Rupiah).
  const error = amount === '' ? undefined : value < MIN_RP ? `Minimal ${formatRp(MIN_RP)}.` : value > MAX_RP ? `Maksimal ${formatRp(MAX_RP)}.` : undefined

  const change = (next: string) => setAmount(next)

  return (
    <Panel title="Isi saldo" className={className}>
      <div className="space-y-4">
        <PaymentMethodPicker value={methodId} onChange={setMethodId} />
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
            <Text variant="secondary" size="sm">Saldo yang didapat</Text>
            <Text variant="mono" size="lg">{valid ? formatRp(value) : '—'}</Text>
          </div>
        </div>
        <Button type="button" variant="primary" className="w-full justify-center" style={{ cursor: 'default' }} icon={<QrCodeIcon />} disabled={!valid}>
          {`Bayar ${formatRp(valid ? value : 0)}`}
        </Button>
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
