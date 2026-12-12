import { Badge, LayerCard, Text } from '@cloudflare/kumo'
import type { ReactNode } from 'react'

/** Integer with dot thousands separators, as the Indonesian dashboard shows it. */
export const formatId = (n: number): string => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')

/** Rupiah, e.g. `Rp 128.500`. */
export const formatRp = (n: number): string => `Rp ${formatId(n)}`

/** Dollars with a fixed number of decimals, e.g. `$8.42`. */
export const formatUsd = (n: number, digits = 2): string => `$${n.toFixed(digits)}`

/** A titled card built on Kumo's LayerCard. */
export function Panel({ title, actions, children, className, flush, footer }: {
  title?: ReactNode
  actions?: ReactNode
  children: ReactNode
  className?: string
  /** Remove body padding, e.g. for edge-to-edge tables. */
  flush?: boolean
  /** A strip attached under the body, e.g. pagination. */
  footer?: ReactNode
}) {
  return (
    <LayerCard className={className}>
      {(title || actions) && (
        <LayerCard.Secondary className="flex min-h-10 items-center justify-between gap-2">
          <span className="font-medium">{title}</span>
          {actions}
        </LayerCard.Secondary>
      )}
      <LayerCard.Primary className={flush ? 'overflow-x-auto p-0' : undefined}>{children}</LayerCard.Primary>
      {footer && <LayerCard.Secondary>{footer}</LayerCard.Secondary>}
    </LayerCard>
  )
}

export function StatCard({ label, value, hint, icon, className }: {
  label: string
  value: ReactNode
  hint?: ReactNode
  icon?: ReactNode
  className?: string
}) {
  return (
    <LayerCard className={className}>
      <LayerCard.Primary className="space-y-2">
        <div className="flex items-center justify-between text-kumo-subtle">
          <Text variant="secondary" size="sm">{label}</Text>
          {icon}
        </div>
        <p className="font-mono text-2xl font-semibold text-kumo-strong">{value}</p>
        {hint && <Text variant="secondary" size="xs">{hint}</Text>}
      </LayerCard.Primary>
    </LayerCard>
  )
}

const STATUS: Record<string, { label: string; variant: 'success' | 'warning' | 'error' | 'neutral' }> = {
  completed: { label: 'Berhasil', variant: 'success' },
  pending: { label: 'Menunggu', variant: 'warning' },
  failed: { label: 'Gagal', variant: 'error' },
  expired: { label: 'Kedaluwarsa', variant: 'neutral' },
  refunded: { label: 'Dikembalikan', variant: 'error' },
}

/** Payment or request status as a dot badge. Unknown values show as-is. */
export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const known = STATUS[status]
  return (
    <Badge variant={known?.variant ?? 'neutral'} appearance="dot" className={className}>
      {known?.label ?? status}
    </Badge>
  )
}
