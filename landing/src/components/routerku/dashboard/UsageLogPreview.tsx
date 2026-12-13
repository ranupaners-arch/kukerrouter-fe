import { Badge, Meter, Pagination, Table, Tabs, Text } from '@cloudflare/kumo'
import { Fragment, useState } from 'react'
import { Panel, StatCard, formatId, formatUsd } from './DashPanel'
import { ModelLogo } from '../ProviderLogo'
import { SAMPLE_MODELS, SAMPLE_USAGE_LOGS } from './sample'

const PER_PAGE = 4

const TABS = [
  { value: 'log', label: 'Log' },
  { value: 'summary', label: 'Ringkasan' },
]

/** Stat cards computed from the sample logs. */
function UsageStats({ className }: { className?: string }) {
  const cost = SAMPLE_USAGE_LOGS.reduce((sum, l) => sum + l.costUsd, 0)
  const failed = SAMPLE_USAGE_LOGS.filter((l) => l.status !== 200).length
  const tokens = SAMPLE_USAGE_LOGS.reduce((sum, l) => sum + l.promptTokens + l.completionTokens, 0)
  return (
    <div className={`grid gap-3 sm:grid-cols-3 ${className ?? ''}`}>
      <StatCard label="Total biaya" value={formatUsd(cost, 4)} hint="8 request terakhir" />
      <StatCard label="Request" value={String(SAMPLE_USAGE_LOGS.length)} hint={`${failed} ditolak (429)`} />
      <StatCard label="Token" value={formatId(tokens)} hint="input + output" />
    </div>
  )
}

/** Input and output tokens with the cached share, e.g. `1.240 → 386`. */
function TokenFlow({ prompt, completion }: { prompt: number; completion: number }) {
  return (
    <span className="font-mono text-xs whitespace-nowrap">
      {formatId(prompt)}
      <span className="text-kumo-subtle"> → </span>
      {formatId(completion)}
    </span>
  )
}

/** Usage page card: request log with expandable rows, plus a per-model summary. */
export function UsageLogPreview({ className, showStats = false }: { className?: string; showStats?: boolean }) {
  const [tab, setTab] = useState('log')
  const [page, setPage] = useState(1)
  const [openId, setOpenId] = useState<string | null>(null)
  const rows = SAMPLE_USAGE_LOGS.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const perModel = SAMPLE_MODELS
    .map((m) => ({ name: m.name, cost: SAMPLE_USAGE_LOGS.filter((l) => l.model === m.slug).reduce((s, l) => s + l.costUsd, 0) }))
    .filter((m) => m.cost > 0)
  const maxCost = Math.max(...perModel.map((m) => m.cost), 0.0001)

  return (
    <div className={`space-y-4 ${className ?? ''}`}>
      {showStats && <UsageStats />}
      <Panel
        flush
        title="Request Logs"
        actions={
          <Tabs
            size="sm"
            value={tab}
            onValueChange={(v) => typeof v === 'string' && setTab(v)}
            tabs={TABS}
          />
        }
        footer={
          tab === 'log' ? (
            <div className="flex justify-center sm:justify-end">
              <Pagination page={page} setPage={setPage} perPage={PER_PAGE} totalCount={SAMPLE_USAGE_LOGS.length} />
            </div>
          ) : undefined
        }
      >
        {tab === 'log' ? (
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.Head className="max-sm:hidden">Waktu</Table.Head>
                <Table.Head>Model</Table.Head>
                <Table.Head className="max-sm:hidden">Token</Table.Head>
                <Table.Head>Status</Table.Head>
                <Table.Head className="text-right">Biaya</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {rows.map((l) => (
                <Fragment key={l.id}>
                  <Table.Row className="cursor-pointer" onClick={() => setOpenId(openId === l.id ? null : l.id)}>
                    <Table.Cell className="whitespace-nowrap text-xs text-kumo-subtle max-sm:hidden">{l.time}</Table.Cell>
                    <Table.Cell className="max-w-36">
                      <span className="flex items-center gap-1.5 truncate font-mono text-xs text-kumo-strong"><ModelLogo slug={l.model} size={14} className="text-kumo-subtle" />{l.model}</span>
                    </Table.Cell>
                    <Table.Cell className="max-sm:hidden"><TokenFlow prompt={l.promptTokens} completion={l.completionTokens} /></Table.Cell>
                    <Table.Cell>
                      <Badge variant={l.status === 200 ? 'success' : 'warning'} appearance="dot">{String(l.status)}</Badge>
                    </Table.Cell>
                    <Table.Cell className="text-right font-mono text-xs text-kumo-strong">{formatUsd(l.costUsd, 4)}</Table.Cell>
                  </Table.Row>
                  {openId === l.id && (
                    <Table.Row>
                      <Table.Cell colSpan={5} className="bg-kumo-tint/60 text-xs text-kumo-subtle">
                        {`Key: ${l.key ?? 'Playground'} · latensi ${formatId(l.latencyMs)} ms · ${l.streamed ? 'streaming' : 'tanpa streaming'} · ${formatId(l.cachedTokens)} token dari cache`}
                      </Table.Cell>
                    </Table.Row>
                  )}
                </Fragment>
              ))}
            </Table.Body>
          </Table>
        ) : (
          <div className="space-y-3 p-4">
            {perModel.map((m) => (
              <Meter key={m.name} label={m.name} customValue={formatUsd(m.cost, 4)} value={m.cost} max={maxCost} showValue />
            ))}
            <Text variant="secondary" size="xs">Biaya per model dari log yang ditampilkan.</Text>
          </div>
        )}
      </Panel>
    </div>
  )
}
