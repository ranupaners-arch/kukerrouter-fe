import './pricing.css'
import { T, useT } from '../lang'
import { Fragment, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { LOGO_BRAND, ModelLogo, logoForSlug } from '../ProviderLogo'
import type { BillingInfo } from './billingInfo'
import type { ModelPrices } from './modelPrices'
import type { PriceRow, PriceTier } from './priceRows'
import { formatRp, formatRpPrice, formatThreshold, formatUsdPrice, scheduleLines } from './formatPrice'

type Filter = 'all' | 'free' | 'zdr'
type Col = 'name' | 'in' | 'out'
type Sort = { col: Col; dir: 'asc' | 'desc' }

const brandOf = (slug: string) => {
  const id = logoForSlug(slug)
  if (!id) return '#ffffff'
  return LOGO_BRAND[id] === '#0b0b0f' ? '#ffffff' : LOGO_BRAND[id]
}

const isEmpty = (r: PriceRow, v: number) => !r.free && v === 0 // mis. output embedding: tidak ada harga output

function Dash() {
  return <span className="rk-pr-na">—</span>
}

/** Rupiah sebagai harga utama, USD kecil di bawahnya (dari /v1/models). */
function Price({ rp, usd, pill }: { rp: number; usd: number | null; pill?: string }) {
  return (
    <div className="rk-pr-price">
      <span className="rk-pr-rp">
        {formatRpPrice(rp)}
        {pill ? <span className="rk-pr-pill">{pill}</span> : null}
      </span>
      {usd !== null ? <span className="rk-pr-usd">{formatUsdPrice(usd)}</span> : null}
    </div>
  )
}

function tierText(t: Omit<PriceTier, 'outRp'> & { outRp: number | null }): ReactNode {
  const parts: [string, number | null, number | null][] = [
    ['input', t.inRp, t.inUsd],
    ['output', t.outRp, t.outUsd],
    ['cache read', t.cacheRp, t.cacheUsd],
  ]
  return parts
    .filter(([, rp]) => rp !== null)
    .map(([label, rp, usd], i) => (
      <span key={label} className="rk-pr-note-item">
        {i > 0 ? ' · ' : ''}
        {label} <b>{formatRpPrice(rp as number)}</b>
        {usd !== null ? <span className="rk-pr-usd-inline"> ({formatUsdPrice(usd)})</span> : null}
      </span>
    ))
}

/** Baris kedua di bawah harga model: harga konteks panjang, selalu terlihat (bukan dropdown). */
function LongLine({ r }: { r: PriceRow }) {
  const en = useT()('Beranda') === 'Home'
  const l = r.long
  if (!l) return null
  return (
    <tr className="rk-pr-long">
      <td colSpan={4}>
        <div className="rk-pr-longline">
          <span aria-hidden="true" className="rk-pr-longarrow">›</span>{' '}
          <span className="rk-pr-sr">{en ? 'Long-context price' : 'Harga konteks panjang'} {r.slug}: </span>
          {en ? 'above' : 'di atas'} {formatThreshold(l.threshold)} token: {tierText(l)}
        </div>
      </td>
    </tr>
  )
}

function Notes({ r }: { r: PriceRow }) {
  return (
    <>
      {r.off ? (
        <details className="rk-pr-note">
          <summary><T k="Off-peak" /></summary>
          <p><T k="Harga di jam off-peak, per 1 jt token:" /></p>
          <p>{tierText(r.off)}</p>
          {r.off.windows.length ? (
            <p>
              Jam off-peak (UTC):
              {scheduleLines(r.off.windows).map((l) => (
                <span key={l} className="rk-pr-sched">
                  {l}
                </span>
              ))}
            </p>
          ) : null}
        </details>
      ) : null}
    </>
  )
}

function SortHead({ col, sort, onSort, children }: { col: Col; sort: Sort; onSort: (s: Sort) => void; children: ReactNode }) {
  const active = sort.col === col
  const next: Sort = active && sort.dir === 'asc' ? { col, dir: 'desc' } : { col, dir: 'asc' }
  return (
    <button type="button" className="rk-pr-sort" onClick={() => onSort(next)} data-active={active ? 'true' : 'false'}>
      {children}
      <span aria-hidden="true" className="rk-pr-caret">
        {active ? (sort.dir === 'asc' ? '↑' : '↓') : '↕'}
      </span>
    </button>
  )
}

const cmp = <T extends number | string>(a: T, b: T) => (a < b ? -1 : a > b ? 1 : 0)

/** Tabel harga semua model dari API publik. Harga Rp di atas, USD kecil di bawah; tidak ada angka buatan sendiri. */
export default function ModelPriceTable({ prices, billing }: { prices: ModelPrices; billing: BillingInfo }) {
  const { rows, live, snapshotDate } = prices
  const t = useT()
  const en = t('Beranda') === 'Home'
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [sort, setSort] = useState<Sort>({ col: 'name', dir: 'asc' })

  const counts = useMemo(() => ({ all: rows.length, free: rows.filter((r) => r.free).length, zdr: rows.filter((r) => r.zdr).length }), [rows])

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const list = rows.filter((r) => (filter === 'free' ? r.free : filter === 'zdr' ? r.zdr : true) && (!needle || r.slug.toLowerCase().includes(needle)))
    const dir = sort.dir === 'asc' ? 1 : -1
    // harga yang tidak ada (output embedding) selalu di akhir
    const key = (r: PriceRow) => (sort.col === 'in' ? r.inRp : sort.col === 'out' ? (isEmpty(r, r.outRp) ? Number.POSITIVE_INFINITY : r.outRp) : 0)
    return [...list].sort((a, b) => {
      if (sort.col === 'name') return dir * cmp(a.slug.toLowerCase(), b.slug.toLowerCase())
      const ka = key(a)
      const kb = key(b)
      if (ka === Number.POSITIVE_INFINITY || kb === Number.POSITIVE_INFINITY) return cmp(ka, kb)
      return dir * cmp(ka, kb) || cmp(a.slug.toLowerCase(), b.slug.toLowerCase())
    })
  }, [rows, q, filter, sort])

  const chips: [Filter, string][] = [
    ['all', `${en ? 'All' : 'Semua'} (${counts.all})`],
    ['free', `Gratis (${counts.free})`],
    ['zdr', `ZDR (${counts.zdr})`],
  ]

  return (
    <section id="harga-model" aria-labelledby="harga-model-heading" data-live={live ? 'true' : 'false'} className="rk-pr-sec">
      <div className="text-center">
        <h2 className="text-sm font-medium text-purple-400"><T k="Harga model" /></h2>
        <p id="harga-model-heading" className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.015em] text-white">
          <T k="Harga per model" />
        </p>
        <p className="mx-auto mt-4 max-w-xl text-balance text-gray-400">
          <T k="Rupiah per 1 juta token, dihitung terpisah untuk input dan output. Angka kecil di bawahnya adalah harga USD dari daftar model KukerKey." />
        </p>
      </div>

      <div className="rk-pr-tools">
        <input
          type="search"
          className="rk-pr-search"
          placeholder={t("Cari model, mis. claude atau gpt")}
          aria-label={t("Cari model")}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="rk-pr-chips" role="group" aria-label={t("Filter model")}>
          {chips.map(([id, label]) => (
            <button key={id} type="button" className="rk-pr-chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="rk-pr-count" aria-live="polite">
        {en ? `Showing ${shown.length} of ${rows.length} models` : `Menampilkan ${shown.length} dari ${rows.length} model`}
      </p>

      <p className="rk-pr-hint"><T k="Geser tabel ke samping untuk melihat output dan cache read." /></p>
      <div className="rk-pr-tw" role="region" aria-label={t("Tabel harga per model")} tabIndex={0}>
        <table className="rk-pr-table">
          <thead>
            <tr>
              <th scope="col" className="rk-pr-sticky" aria-sort={sort.col === 'name' ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
                <SortHead col="name" sort={sort} onSort={setSort}>
                  <T k="Model" />
                </SortHead>
              </th>
              <th scope="col" aria-sort={sort.col === 'in' ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
                <SortHead col="in" sort={sort} onSort={setSort}>
                  Input
                </SortHead>
              </th>
              <th scope="col" aria-sort={sort.col === 'out' ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
                <SortHead col="out" sort={sort} onSort={setSort}>
                  Output
                </SortHead>
              </th>
              <th scope="col">
                <span className="rk-pr-th"><T k="Cache read" /></span>
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <Fragment key={r.slug}>
              <tr className="rk-pr-row" style={{ ['--brand' as string]: brandOf(r.slug) } as CSSProperties}>
                <th scope="row" className="rk-pr-sticky">
                  <div className="rk-pr-model">
                    <ModelLogo slug={r.slug} size={16} className="rk-pr-logo" />
                    <div className="rk-pr-model-main">
                      <div className="rk-pr-slug">
                        <span className="rk-pr-slug-text">{r.slug}</span>
                        {r.free ? <span className="rk-pr-badge rk-pr-free"><T k="Gratis" /></span> : null}
                        {r.zdr ? <span className="rk-pr-badge rk-pr-zdr">ZDR</span> : null}
                        {r.mode !== 'chat' ? <span className="rk-pr-badge rk-pr-mode">{r.mode}</span> : null}
                      </div>
                      <Notes r={r} />
                    </div>
                  </div>
                </th>
                <td>
                  {r.free ? (
                    <span className="rk-pr-rp"><T k="Gratis" /></span>
                  ) : (
                    <Price rp={r.inRp} usd={r.inUsd} pill={r.discount && r.discountOn.includes('input') ? r.discount : undefined} />
                  )}
                </td>
                <td>
                  {r.free ? (
                    <span className="rk-pr-rp"><T k="Gratis" /></span>
                  ) : isEmpty(r, r.outRp) ? (
                    <Dash />
                  ) : (
                    <Price rp={r.outRp} usd={r.outUsd} pill={r.discount && r.discountOn.includes('output') ? r.discount : undefined} />
                  )}
                </td>
                <td>{r.free || r.cacheRp === null ? <Dash /> : <Price rp={r.cacheRp} usd={r.cacheUsd} pill={r.discount && r.discountOn.includes('cache') ? r.discount : undefined} />}</td>
              </tr>
              <LongLine r={r} />
              </Fragment>
            ))}
            {shown.length === 0 ? (
              <tr>
                <td colSpan={4} className="rk-pr-empty">
                  <T k="Tidak ada model yang cocok." />
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <p className="rk-pr-unit">
        {en ? 'Price per 1 million tokens.' : 'Harga per 1 juta token.'}{billing.idrPerUsd !== null ? (en ? ' Reference rate ' : ' Kurs acuan ') + formatRp(billing.idrPerUsd) + '/USD.' : ''}
      </p>
      <p className="rk-pr-foot">
        {live ? null : (
          <>
            {en ? `Showing a copy of prices as of ${snapshotDate} because the latest model list could not be loaded.` : `Menampilkan salinan harga per ${snapshotDate} karena daftar model terbaru belum bisa diambil.`}{' '}
          </>
        )}
        {en ? 'Full, up-to-date list:' : 'Daftar lengkap dan harga terkini:'}{' '}
        <a href="https://api.kukerjain.dev/v1/models" className="rk-pr-link">
          api.kukerjain.dev/v1/models
        </a>
      </p>
    </section>
  )
}
