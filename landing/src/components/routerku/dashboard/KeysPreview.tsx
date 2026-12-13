import { Badge, Button, ClipboardText, Meter, Table, Text } from '@cloudflare/kumo'
import { ArrowsClockwiseIcon, PencilSimpleIcon, PlusIcon, TrashIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Panel, formatRp } from './DashPanel'
import { ModelLogo } from '../ProviderLogo'
import { SAMPLE_KEYS, SAMPLE_MODELS, type SampleKey } from './sample'

const modelName = (slug: string): string => SAMPLE_MODELS.find((m) => m.slug === slug)?.name ?? slug

/** Policy badges next to a key's name: expiry, IP restriction, secret masking. */
function KeyBadges({ k }: { k: SampleKey }) {
  if (!k.expiresOn && !k.ipRestricted && !k.redactSecrets) return null
  return (
    <span className="inline-flex flex-wrap gap-1">
      {k.expiresOn && <Badge variant="outline">{`Berakhir ${k.expiresOn}`}</Badge>}
      {k.ipRestricted && <Badge variant="outline">IP dibatasi</Badge>}
      {k.redactSecrets && <Badge variant="outline">Sensor secret</Badge>}
    </span>
  )
}

function LimitCell({ k }: { k: SampleKey }) {
  if (k.limitRp == null) {
    return (
      <div>
        <Text size="sm">Tanpa batas</Text>
        <Text variant="secondary" size="xs">{`${formatRp(k.usageRp)} terpakai`}</Text>
      </div>
    )
  }
  return (
    <Meter
      label={formatRp(k.usageRp)}
      customValue={`dari ${formatRp(k.limitRp)}`}
      value={k.usageRp}
      max={Math.max(k.limitRp, 1)}
      showValue
    />
  )
}

function ModelsCell({ k }: { k: SampleKey }) {
  if (!k.allowedModels.length) return <Badge variant="outline">Semua model</Badge>
  const shown = k.allowedModels.slice(0, 2)
  const more = k.allowedModels.length - shown.length
  return (
    <div className="flex flex-wrap gap-1">
      {shown.map((s) => <Badge key={s} variant="secondary"><span className="inline-flex items-center gap-1"><ModelLogo slug={s} size={12} />{modelName(s)}</span></Badge>)}
      {more > 0 && <Badge variant="neutral">{`+${more} lainnya`}</Badge>}
    </div>
  )
}

interface KeyActionsProps {
  editing: boolean
  revoked: boolean
  compact?: boolean
  onEdit: () => void
  onRegenerate: () => void
  onRevoke: () => void
}

/** Edit, Regenerate and Revoke. Only local state changes; nothing is sent anywhere. */
function KeyActions({ editing, revoked, compact, onEdit, onRegenerate, onRevoke }: KeyActionsProps) {
  return (
    <div className="flex justify-end gap-1">
      <Button size="sm" variant="secondary" icon={<PencilSimpleIcon />} disabled={revoked} onClick={onEdit}>
        {editing ? 'Selesai' : 'Edit'}
      </Button>
      <Button size="sm" variant="secondary" icon={<ArrowsClockwiseIcon />} disabled={revoked} onClick={onRegenerate} aria-label="Regenerate">
        {compact ? undefined : 'Regenerate'}
      </Button>
      <Button size="sm" variant="ghost" icon={<TrashIcon />} disabled={revoked} onClick={onRevoke} aria-label="Cabut">
        {compact ? undefined : 'Cabut'}
      </Button>
    </div>
  )
}

interface RowState {
  editing: boolean
  revoked: boolean
  regenerated: boolean
}

/** Mobile layout: one dense block per key. */
function CompactKeyRow({ k, state, onEdit, onRegenerate, onRevoke }: {
  k: SampleKey
  state: RowState
  onEdit: () => void
  onRegenerate: () => void
  onRevoke: () => void
}) {
  const pct = k.limitRp ? Math.min(100, (k.usageRp / k.limitRp) * 100) : 0
  const models = k.allowedModels.length ? `${k.allowedModels.length} model` : 'Semua model'
  return (
    <div className={`space-y-1.5 px-4 py-3 ${state.revoked ? 'opacity-50' : ''}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate font-medium text-kumo-strong">{k.name}</span>
        <KeyActions compact editing={state.editing} revoked={state.revoked} onEdit={onEdit} onRegenerate={onRegenerate} onRevoke={onRevoke} />
      </div>
      <KeyBadges k={k} />
      <div className="flex min-w-0 items-center gap-1.5 text-xs whitespace-nowrap text-kumo-subtle">
        <span className="font-mono">{k.keyPrefix}</span>
        <span>·</span>
        <span className="truncate">{models}</span>
        <span>·</span>
        <span className="shrink-0">{k.lastUsed ?? 'Belum pernah'}</span>
      </div>
      <div className="flex items-center gap-2 font-mono text-xs">
        <span className="text-kumo-strong">{formatRp(k.usageRp)}</span>
        {k.limitRp != null ? (
          <>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-kumo-tint">
              <span className={`block h-full rounded-full ${pct >= 90 ? 'bg-kumo-danger' : 'bg-kumo-brand'}`} style={{ width: `${pct}%` }} />
            </span>
            <span className="text-kumo-subtle">{formatRp(k.limitRp)}</span>
          </>
        ) : (
          <span className="text-kumo-subtle">/ Tanpa batas</span>
        )}
      </div>
      {state.regenerated && <Text variant="secondary" size="xs">Key baru disalin</Text>}
    </div>
  )
}

/** API key list inside a "API Key" panel. `compact` switches to the narrow-card layout. */
export function KeysPreview({ className, compact = false }: { className?: string; compact?: boolean }) {
  const [editing, setEditing] = useState<string | null>(null)
  const [revoked, setRevoked] = useState<string[]>([])
  const [regenerated, setRegenerated] = useState<string[]>([])

  const stateOf = (id: string): RowState => ({
    editing: editing === id,
    revoked: revoked.includes(id),
    regenerated: regenerated.includes(id),
  })
  const handlers = (id: string) => ({
    onEdit: () => setEditing((cur) => (cur === id ? null : id)),
    onRegenerate: () => setRegenerated((list) => (list.includes(id) ? list : [...list, id])),
    onRevoke: () => setRevoked((list) => (list.includes(id) ? list : [...list, id])),
  })

  return (
    <Panel
      flush
      className={className}
      title="API Key"
      actions={<Button variant="primary" size="sm" icon={<PlusIcon />}>Buat key</Button>}
    >
      {compact ? (
        <div className="divide-y divide-kumo-hairline">
          {SAMPLE_KEYS.map((k) => (
            <CompactKeyRow key={k.id} k={k} state={stateOf(k.id)} {...handlers(k.id)} />
          ))}
        </div>
      ) : (
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Nama</Table.Head>
              <Table.Head>Batas kredit</Table.Head>
              <Table.Head>Model</Table.Head>
              <Table.Head>Terakhir dipakai</Table.Head>
              <Table.Head />
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {SAMPLE_KEYS.map((k) => {
              const s = stateOf(k.id)
              return (
                <Table.Row key={k.id} className={s.revoked ? 'opacity-50' : undefined}>
                  <Table.Cell>
                    <div className="flex flex-wrap items-center gap-2">
                      <Text bold>{k.name}</Text>
                      {s.revoked && <Badge variant="destructive">dicabut</Badge>}
                    </div>
                    <ClipboardText text={k.keyPrefix} />
                    <KeyBadges k={k} />
                    {s.regenerated && <Text variant="secondary" size="xs">Key baru disalin</Text>}
                  </Table.Cell>
                  <Table.Cell className="min-w-44"><LimitCell k={k} /></Table.Cell>
                  <Table.Cell><ModelsCell k={k} /></Table.Cell>
                  <Table.Cell>
                    <Text variant="secondary" size="sm">{k.lastUsed ?? 'Belum pernah'}</Text>
                  </Table.Cell>
                  <Table.Cell>
                    <KeyActions editing={s.editing} revoked={s.revoked} {...handlers(k.id)} />
                  </Table.Cell>
                </Table.Row>
              )
            })}
          </Table.Body>
        </Table>
      )}
    </Panel>
  )
}
