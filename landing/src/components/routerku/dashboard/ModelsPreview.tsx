import { Badge, Input, LayerCard, Table, Text } from '@cloudflare/kumo'
import { CaretDownIcon, CaretUpDownIcon, CaretUpIcon, MagnifyingGlassIcon, SparkleIcon } from '@phosphor-icons/react'
import { useMemo, useState, type ReactNode } from 'react'
import { ModelLogo } from '../ProviderLogo'
import { formatId, formatUsd } from './DashPanel'
import { SAMPLE_MODELS, type SampleModel } from './sample'

type Column = 'name' | 'provider' | 'input' | 'output' | 'context'
type Sort = { col: Column; dir: 'asc' | 'desc' } | null

/** Free-model pill, same look as the dashboard. */
export function FreeBadge({ className }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase shadow-sm shadow-emerald-500/30 ${className ?? ''}`}>
      <SparkleIcon weight="fill" size={12} />
      Gratis
    </span>
  )
}

const compareBy = (a: SampleModel, b: SampleModel, col: Column): number => {
  switch (col) {
    case 'name': return a.name.localeCompare(b.name)
    case 'provider': return a.provider.localeCompare(b.provider)
    case 'input': return a.inputUsd - b.inputUsd
    case 'output': return a.outputUsd - b.outputUsd
    case 'context': return a.context - b.context
  }
}

/** Header that cycles asc, desc, then back to the default order. */
function SortHead({ col, sort, onSort, align, children }: {
  col: Column
  sort: Sort
  onSort: (s: Sort) => void
  align?: 'right'
  children: ReactNode
}) {
  const dir = sort?.col === col ? sort.dir : null
  const next: Sort = dir === null ? { col, dir: 'asc' } : dir === 'asc' ? { col, dir: 'desc' } : null
  const Icon = dir === 'asc' ? CaretUpIcon : dir === 'desc' ? CaretDownIcon : CaretUpDownIcon
  return (
    <Table.Head className={align === 'right' ? 'text-right' : undefined}>
      <button
        type="button"
        onClick={() => onSort(next)}
        className={`inline-flex cursor-pointer items-center gap-1 select-none hover:text-kumo-strong ${align === 'right' ? 'flex-row-reverse' : ''}`}
      >
        {children}
        <Icon size={12} className={dir ? 'text-kumo-strong' : 'text-kumo-subtle opacity-60'} />
      </button>
    </Table.Head>
  )
}

const price = (usd: number) => (usd === 0 ? <span className="text-emerald-600 dark:text-emerald-400">Gratis</span> : formatUsd(usd))

/** Searchable, filterable and sortable list of the sample models. */
export function ModelsPreview({ className }: { className?: string }) {
  const [q, setQ] = useState('')
  const [freeOnly, setFreeOnly] = useState(false)
  const [sort, setSort] = useState<Sort>(null)
  const freeCount = SAMPLE_MODELS.filter((m) => m.free).length

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase()
    const list = SAMPLE_MODELS
      .filter((m) => `${m.name} ${m.slug} ${m.provider}`.toLowerCase().includes(term))
      .filter((m) => !freeOnly || m.free)
    // Default order: free models first, then by name. A column sort replaces it.
    return list.sort((a, b) => {
      if (sort) return (sort.dir === 'asc' ? 1 : -1) * compareBy(a, b, sort.col)
      return Number(b.free) - Number(a.free) || a.name.localeCompare(b.name)
    })
  }, [q, freeOnly, sort])

  return (
    <div className={`space-y-3 ${className ?? ''}`}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-0 flex-1 sm:max-w-64">
          <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-kumo-subtle" />
          <Input aria-label="Cari model" placeholder="Cari model…" value={q} onChange={(e) => setQ(e.target.value)} className="w-full pl-9" />
        </div>
        <button
          type="button"
          aria-pressed={freeOnly}
          onClick={() => setFreeOnly((v) => !v)}
          className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm font-semibold transition ${
            freeOnly
              ? 'bg-linear-to-r from-emerald-500 to-teal-500 text-white shadow-sm shadow-emerald-500/30'
              : 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-300'
          }`}
        >
          <SparkleIcon weight="fill" />
          {`Gratis (${freeCount})`}
        </button>
        <Text variant="secondary" size="sm">{`${rows.length} dari ${SAMPLE_MODELS.length} model`}</Text>
      </div>

      <LayerCard>
        <LayerCard.Primary className="p-0">
          {rows.length === 0 ? (
            <div className="p-6 text-center">
              <Text variant="secondary" size="sm">Tidak ada model yang cocok dengan filter ini. Matikan filter atau coba kata kunci lain.</Text>
            </div>
          ) : (
            <Table>
              <Table.Header>
                <Table.Row>
                  <SortHead col="name" sort={sort} onSort={setSort}>Model</SortHead>
                  <SortHead col="provider" sort={sort} onSort={setSort}>Provider</SortHead>
                  <SortHead col="input" align="right" sort={sort} onSort={setSort}>Input</SortHead>
                  <SortHead col="output" align="right" sort={sort} onSort={setSort}>Output</SortHead>
                  <SortHead col="context" align="right" sort={sort} onSort={setSort}>Context</SortHead>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {rows.map((m) => (
                  <Table.Row key={m.slug}>
                    <Table.Cell>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <ModelLogo slug={m.slug} size={16} className="text-kumo-subtle" />
                        <Text bold>{m.name}</Text>
                        {m.free && <FreeBadge />}
                      </div>
                      <Text variant="mono-secondary">{m.slug}</Text>
                    </Table.Cell>
                    <Table.Cell><Badge variant="outline">{m.provider}</Badge></Table.Cell>
                    <Table.Cell className="text-right font-mono text-sm text-kumo-strong">{price(m.inputUsd)}</Table.Cell>
                    <Table.Cell className="text-right font-mono text-sm text-kumo-strong">{price(m.outputUsd)}</Table.Cell>
                    <Table.Cell className="text-right font-mono text-sm text-kumo-strong">{m.context > 0 ? formatId(m.context) : '—'}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          )}
        </LayerCard.Primary>
      </LayerCard>
      <Text variant="secondary" size="xs">Harga per 1 juta token. Klik header kolom untuk mengurutkan.</Text>
    </div>
  )
}
