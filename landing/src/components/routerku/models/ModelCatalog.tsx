import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { CaretRightIcon, MagnifyingGlassIcon } from '@phosphor-icons/react'
import type { CatalogModel } from './catalogRows'
import {
  FEATURES,
  FREE_PROVIDER,
  MODES,
  OTHER_PROVIDER_KEY,
  applyCatalog,
  featuresOf,
  formatContext,
  matchesProvider,
  type CatalogSearch,
  type Feature,
  type Mode,
  type ProviderChip,
  type SortCol,
} from './catalogView'
import { OTHER_PROVIDER, providerKey, providerName } from './providerNames'
import { modelHref } from './modelHref'
import { Caps, LogoTile, PriceCell } from './ModelBits'
import '../docs/docs.css'
import './models.css'

const VISIBLE_PROVIDERS = 8

type Props = {
  models: CatalogModel[]
  live: boolean
  snapshotDate: string
  search: CatalogSearch
  onSearch: (next: CatalogSearch) => void
}

function SortButton({ col, label, search, onSearch }: { col: SortCol; label: string; search: CatalogSearch; onSearch: Props['onSearch'] }) {
  const active = search.urut === col
  const dir = active ? (search.arah ?? (col === 'konteks' ? 'desc' : 'asc')) : null
  const next = (): CatalogSearch => {
    if (!active) return { ...search, urut: col, arah: col === 'konteks' ? 'desc' : 'asc' }
    return { ...search, urut: col, arah: dir === 'asc' ? 'desc' : 'asc' }
  }
  return (
    <button
      type="button"
      className="rk-md-sort"
      data-active={active || undefined}
      onClick={() => onSearch(next())}
      aria-label={`Urutkan menurut ${label}${dir ? (dir === 'asc' ? ', sekarang naik' : ', sekarang turun') : ''}`}
    >
      {label}
      <span aria-hidden="true">{dir === 'asc' ? '↑' : dir === 'desc' ? '↓' : '↕'}</span>
    </button>
  )
}

function Chip({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="rk-md-chip" aria-pressed={pressed} onClick={onClick}>
      {children}
    </button>
  )
}

/** Katalog model: tab jenis, cari, chip kemampuan dan penyedia, tabel yang bisa diurutkan. Semua state di URL. */
export default function ModelCatalog({ models, live, snapshotDate, search, onSearch }: Props) {
  const counts = useMemo(() => {
    const c: Record<Mode, number> = { chat: 0, embedding: 0, decision: 0 }
    for (const m of models) if (m.mode in c) c[m.mode as Mode]++
    return c
  }, [models])
  const tabs = MODES.filter((t) => counts[t.id] > 0)
  const mode: Mode = search.mode && counts[search.mode] > 0 ? search.mode : (tabs[0]?.id ?? 'chat')
  const tab = MODES.find((t) => t.id === mode)!
  const inMode = useMemo(() => models.filter((m) => m.mode === mode), [models, mode])
  const feats = featuresOf(search)

  // kotak cari: ketik di state lokal, URL diperbarui setelah jeda singkat
  const [q, setQ] = useState(search.q ?? '')
  useEffect(() => setQ(search.q ?? ''), [search.q])
  useEffect(() => {
    if ((search.q ?? '') === q) return
    const t = setTimeout(() => onSearch({ ...search, q: q || undefined }), 250)
    return () => clearTimeout(t)
  }, [q]) // eslint-disable-line react-hooks/exhaustive-deps

  const providers = useMemo<ProviderChip[]>(() => {
    const map = new Map<string, ProviderChip>()
    for (const m of inMode) {
      const k = providerKey(m.ownedBy) || OTHER_PROVIDER_KEY
      const cur = map.get(k) ?? { key: k, label: k === OTHER_PROVIDER_KEY ? OTHER_PROVIDER : providerName(m.ownedBy), count: 0 }
      cur.count++
      map.set(k, cur)
    }
    return [...map.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
  }, [inMode])
  const [showAll, setShowAll] = useState(false)
  const selectedIdx = providers.findIndex((p) => p.key === search.penyedia)
  const visible = showAll || selectedIdx >= VISIBLE_PROVIDERS ? providers : providers.slice(0, VISIBLE_PROVIDERS)
  const freeInMode = inMode.filter((m) => m.free).length

  const shown = useMemo(() => applyCatalog(models, { ...search, q }, mode), [models, search, q, mode])
  const featureCount = (f: (typeof FEATURES)[number]) => inMode.filter((m) => matchesProvider(m, search.penyedia) && f.test(m)).length

  const toggleFeature = (id: Feature) => {
    const next = feats.includes(id) ? feats.filter((x) => x !== id) : [...feats, id]
    onSearch({ ...search, fitur: next.length ? next.join(',') : undefined })
  }
  const filtered = !!(search.q || search.fitur || search.penyedia)
  const reset = () => {
    setQ('')
    onSearch({ mode: search.mode })
  }
  const providerCount = new Set(models.map((m) => providerKey(m.ownedBy)).filter(Boolean)).size

  return (
    <div className="rk-md">
      <header className="rk-md-head">
        <h1>Katalog model</h1>
        <p className="rk-md-lead">Semua model yang bisa dipanggil lewat KukerKey, dengan harga Rupiah per 1 juta token. Klik model untuk detail dan contoh kode.</p>
        <dl className="rk-md-stats">
          <div>
            <dt>Model</dt>
            <dd>{models.length}</dd>
          </div>
          <div>
            <dt>Penyedia</dt>
            <dd>{providerCount}</dd>
          </div>
        </dl>
        {!live ? <p className="rk-md-fallback">Data cadangan per {snapshotDate}. Data terbaru sedang tidak bisa diambil.</p> : null}
      </header>

      <div role="tablist" aria-label="Jenis model" className="rk-md-tabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === mode}
            onClick={() => onSearch({ mode: t.id === 'chat' ? undefined : t.id })}
          >
            {t.label}
            <span>{counts[t.id]}</span>
          </button>
        ))}
      </div>
      <p className="rk-md-sub">{tab.sub}</p>

      <div className="rk-md-tools">
        <label className="rk-md-search">
          <MagnifyingGlassIcon size={16} aria-hidden="true" />
          <span className="rk-md-sr">Cari model</span>
          <input type="search" placeholder="Cari model" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="rk-md-chips" role="group" aria-label="Filter kemampuan">
          {FEATURES.map((f) => {
            const n = featureCount(f)
            if (!n && !feats.includes(f.id)) return null
            return (
              <Chip key={f.id} pressed={feats.includes(f.id)} onClick={() => toggleFeature(f.id)}>
                {f.label} <span>{n}</span>
              </Chip>
            )
          })}
        </div>
      </div>

      <div className="rk-md-chips rk-md-prov" role="group" aria-label="Filter penyedia">
        <Chip pressed={!search.penyedia} onClick={() => onSearch({ ...search, penyedia: undefined })}>
          Semua <span>{inMode.length}</span>
        </Chip>
        {freeInMode ? (
          <Chip pressed={search.penyedia === FREE_PROVIDER} onClick={() => onSearch({ ...search, penyedia: search.penyedia === FREE_PROVIDER ? undefined : FREE_PROVIDER })}>
            Model gratis <span>{freeInMode}</span>
          </Chip>
        ) : null}
        {visible.map((p) => (
          <Chip key={p.key} pressed={search.penyedia === p.key} onClick={() => onSearch({ ...search, penyedia: search.penyedia === p.key ? undefined : p.key })}>
            {p.label} <span>{p.count}</span>
          </Chip>
        ))}
        {providers.length > visible.length ? (
          <button type="button" className="rk-md-more" onClick={() => setShowAll(true)} aria-expanded={false}>
            {providers.length - visible.length} penyedia lain
          </button>
        ) : null}
      </div>

      <div className="rk-md-bar">
        <p aria-live="polite">
          {shown.length} dari {inMode.length} model
          {filtered ? (
            <button type="button" className="rk-md-reset" onClick={reset}>
              Reset filter
            </button>
          ) : null}
        </p>
        <label className="rk-md-select">
          <span>Urutkan</span>
          <select
            value={search.urut ? `${search.urut}:${search.arah ?? 'asc'}` : 'default'}
            onChange={(e) => {
              const [urut, arah] = e.target.value.split(':') as [SortCol, 'asc' | 'desc' | undefined]
              onSearch({ ...search, urut: urut === 'default' ? undefined : urut, arah: urut === 'default' ? undefined : arah })
            }}
          >
            <option value="default">Gratis dulu, lalu termurah</option>
            <option value="input:asc">Input termurah</option>
            <option value="input:desc">Input termahal</option>
            <option value="output:asc">Output termurah</option>
            <option value="konteks:desc">Konteks terbesar</option>
            <option value="nama:asc">Nama A–Z</option>
          </select>
        </label>
      </div>

      {shown.length ? (
        <div className="rk-md-list" role="table" aria-label={`Model ${tab.label}`}>
          <div className="rk-md-row rk-md-thead" role="row">
            <span role="columnheader">
              <SortButton col="nama" label="Model" search={search} onSearch={onSearch} />
            </span>
            <span role="columnheader">Kemampuan</span>
            <span role="columnheader">
              <SortButton col="konteks" label="Konteks" search={search} onSearch={onSearch} />
            </span>
            <span role="columnheader">
              <SortButton col="input" label="Input" search={search} onSearch={onSearch} />
            </span>
            <span role="columnheader">
              <SortButton col="output" label="Output" search={search} onSearch={onSearch} />
            </span>
            <span role="columnheader">Cache read</span>
            <span aria-hidden="true" />
          </div>
          {shown.map((m) => (
            <div className="rk-md-row" role="row" key={m.id}>
              <span role="cell" className="rk-md-model">
                <LogoTile m={m} />
                <span className="rk-md-names">
                  <a href={modelHref(m.id)} className="rk-md-link">
                    {m.name}
                  </a>
                  {m.name !== m.id ? <code>{m.id}</code> : <span className="rk-md-prov-name">{providerName(m.ownedBy)}</span>}
                  <span className="rk-md-flags">
                    {m.long ? <span>konteks panjang</span> : null}
                    {m.off ? <span>off-peak</span> : null}
                  </span>
                </span>
              </span>
              <span role="cell" className="rk-md-c-caps">
                <Caps m={m} />
              </span>
              <span role="cell" className="rk-md-c-ctx">
                <span className="rk-md-mlabel">Konteks</span>
                {formatContext(m.contextLength)}
              </span>
              <span role="cell" className="rk-md-c-in">
                <span className="rk-md-mlabel">Input</span>
                <PriceCell m={m} rp={m.inRp} usd={m.inUsd} discounted={m.discountOn.includes('input')} />
              </span>
              <span role="cell" className="rk-md-c-out">
                <span className="rk-md-mlabel">Output</span>
                <PriceCell m={m} rp={m.outRp} usd={m.outUsd} discounted={m.discountOn.includes('output')} />
              </span>
              <span role="cell" className="rk-md-c-cache">
                <span className="rk-md-mlabel">Cache read</span>
                <PriceCell m={m} rp={m.cacheRp} usd={m.cacheUsd} discounted={m.discountOn.includes('cache')} />
              </span>
              <span role="cell" className="rk-md-chev" aria-hidden="true">
                <CaretRightIcon size={16} />
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="rk-md-empty">
          <p>Tidak ada model yang cocok.</p>
          <button type="button" className="kj-btn kj-btn--sm kj-btn--outline" onClick={reset}>
            Reset filter
          </button>
        </div>
      )}
    </div>
  )
}
