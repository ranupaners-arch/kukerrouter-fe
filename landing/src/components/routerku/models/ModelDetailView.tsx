import type { ReactNode } from 'react'
import { CodeTabs } from '../docs/CodeTabs'
import KeyValueCopy from '../docs/KeyValueCopy'
import { DocsTable } from '../docs/Prose'
import { API_BASE, chatSnippet, decisionSnippet, embeddingSnippet } from '../docs/snippets'
import { formatRp, formatRpPrice, formatThreshold, formatUsdPrice } from '../pricing/formatPrice'
import type { CatalogModel } from './catalogRows'
import { formatContext, formatTokens } from './catalogView'
import type { ModelDetail } from './modelDetail'
import { modelHref } from './modelHref'
import { LogoTile } from './ModelBits'
import { providerName } from './providerNames'
import { scheduleLinesTz } from './schedule'
import '../docs/docs.css'
import './models.css'

const MODE_LABEL: Record<string, string> = { chat: 'Chat', embedding: 'Embedding', decision: 'Decision' }
const ENDPOINT: Record<string, string> = { chat: 'POST /v1/chat/completions', embedding: 'POST /v1/embeddings', decision: 'POST /v1/decisions' }

/** Kalimat ringkasan TURUNAN: hanya bagian yang datanya ada. */
export function summaryOf(m: CatalogModel): string {
  const parts: string[] = []
  if (m.contextLength) parts.push(`konteks ${formatTokens(m.contextLength)} token`)
  if (m.mode === 'chat') parts.push(m.vision ? 'menerima teks dan gambar' : 'menerima teks')
  if (m.reasoning) parts.push('mendukung reasoning')
  const who = m.ownedBy ? ` dari ${providerName(m.ownedBy)}` : ''
  return `${m.name}${who} di KukerKey${parts.length ? ': ' + parts.join(', ') : ''}.`
}

/** Kartu "Cocok untuk" dan "Perlu diperhatikan" sesuai aturan PRD §7.5.1 (maks 3 butir). */
export function cardsOf(m: CatalogModel): { good: string[]; watch: string[] } {
  const good: string[] = []
  const watch: string[] = []
  if (m.mode === 'embedding') good.push('Membuat vektor untuk pencarian dan pencocokan.')
  if (m.mode === 'decision') good.push('Memutuskan pilihan atau kondisi dari sebuah state.')
  if (m.contextLength && m.contextLength >= 500_000) good.push(`Membaca basis kode atau dokumen panjang sekali jalan, dengan konteks ${formatTokens(m.contextLength)} token.`)
  if (m.vision) good.push('Membaca gambar sebagai input.')
  if (m.reasoning) good.push('Tugas yang butuh penalaran bertahap (reasoning).')
  if (m.free) good.push('Mencoba gateway tanpa memotong saldo.')
  if (!m.free && m.cacheRp !== null && m.cacheRp > 0) good.push('Prompt yang berulang: tersedia harga cache read.')

  if (!m.contextLength) watch.push('Panjang konteks belum tercatat di katalog.')
  if (!m.zdr) watch.push('Bukan model ZDR.')
  if (!m.free && m.inRp > 0 && m.outRp >= 4 * m.inRp)
    watch.push(`Harga output jauh di atas input (${formatRpPrice(m.outRp)} berbanding ${formatRpPrice(m.inRp)}); panjang jawaban yang menentukan biaya.`)
  if (m.limits) {
    const bits = [m.limits.rpm !== null ? `${m.limits.rpm} RPM` : '', m.limits.tpm !== null ? `${formatTokens(m.limits.tpm)} TPM` : '', m.limits.parallel !== null ? `${m.limits.parallel} request paralel` : '']
    watch.push(`Dibatasi ${bits.filter(Boolean).join(', ')} per model.`)
  }
  if (m.long) watch.push(`Harga berbeda untuk prompt di atas ${formatThreshold(m.long.threshold)} token.`)
  if (m.discount) watch.push(`Label diskon dari backend: ${m.discount}.`)
  return { good: good.slice(0, 3), watch: watch.slice(0, 3) }
}

function snippetsFor(m: CatalogModel) {
  if (m.mode === 'embedding') return embeddingSnippet(m.id)
  if (m.mode === 'decision') return decisionSnippet(m.id)
  return chatSnippet(m.id)
}

function Sec({ n, id, title, children }: { n: number; id: string; title: string; children: ReactNode }) {
  return (
    <section className="rk-mdd-sec" aria-labelledby={id}>
      <h2 id={id}>
        <span>{String(n).padStart(2, '0')}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

const rpCell = (m: CatalogModel, rp: number | null) => (m.free ? 'GRATIS' : rp === null ? '—' : formatRpPrice(rp))
const usdCell = (m: CatalogModel, usd: number | null) => (m.free ? 'GRATIS' : usd === null ? '—' : formatUsdPrice(usd))
const disc = (m: CatalogModel, col: string) => (m.discount && m.discountOn.includes(col) ? <span className="rk-md-disc"> {m.discount}</span> : null)

export default function ModelDetailView({ data }: { data: ModelDetail }) {
  const { model: m, related, idrPerUsd, live, snapshotDate } = data
  const cards = cardsOf(m)
  const showOut = m.mode === 'chat' || m.free || m.outRp > 0
  let n = 0
  const toc: [string, string][] = [
    ['ringkasan', 'Ringkasan'],
    ['harga', 'Harga'],
    ['batas', 'Batas laju'],
    ['spesifikasi', 'Spesifikasi'],
    ['konfigurasi', 'Konfigurasi'],
    ...(related.length ? ([['model-lain', 'Model lain']] as [string, string][]) : []),
  ]

  const priceRows: ReactNode[][] = [
    [<>Input{disc(m, 'input')}</>, rpCell(m, m.inRp), usdCell(m, m.inUsd)],
    ...(showOut ? [[<>Output{disc(m, 'output')}</>, rpCell(m, m.outRp), usdCell(m, m.outUsd)]] : []),
    ...(m.cacheRp !== null ? [[<>Cache read{disc(m, 'cache')}</>, rpCell(m, m.cacheRp), usdCell(m, m.cacheUsd)]] : []),
    ...(m.cacheWriteRp !== null ? [['Tulis cache', rpCell(m, m.cacheWriteRp), '—']] : []),
  ]

  return (
    <article className="rk-mdd">
      <nav aria-label="Breadcrumb" className="rk-mdd-crumb">
        <ol>
          <li>
            <a href="/">Beranda</a>
          </li>
          <li>
            <a href="/models">Katalog model</a>
          </li>
          <li aria-current="page">{m.name}</li>
        </ol>
      </nav>

      <header>
        <div className="rk-mdd-title">
          <LogoTile m={m} size={48} />
          <div>
            <h1>{m.name}</h1>
            <div className="rk-mdd-subline">
              <span>
                {providerName(m.ownedBy)} · {MODE_LABEL[m.mode] ?? m.mode}
              </span>
              {m.free ? <span className="rk-mdd-badge">Gratis</span> : null}
              {m.zdr ? <span className="rk-mdd-badge">ZDR</span> : null}
            </div>
          </div>
        </div>
        {!live ? <p className="rk-md-fallback">Data cadangan per {snapshotDate}. Data terbaru sedang tidak bisa diambil.</p> : null}
      </header>

      <div className="rk-mdd-layout">
        <aside className="rk-mdd-side" aria-label="Ringkasan model">
          <div className="rk-mdd-box">
            <KeyValueCopy
              rows={[
                { label: 'Model ID', value: m.id },
                { label: 'Base URL', value: API_BASE },
              ]}
            />
            <dl className="rk-mdd-facts">
              <div>
                <dt>Input</dt>
                <dd>{m.free ? 'GRATIS' : formatRpPrice(m.inRp)}</dd>
              </div>
              {showOut ? (
                <div>
                  <dt>Output</dt>
                  <dd>{m.free ? 'GRATIS' : formatRpPrice(m.outRp)}</dd>
                </div>
              ) : null}
              <div>
                <dt>Konteks</dt>
                <dd>{formatContext(m.contextLength)}</dd>
              </div>
            </dl>
            <p className="rk-mdd-facts-note">Harga per 1 juta token.</p>
            <div className="rk-mdd-cta">
              <a className="kj-btn kj-btn--sm kj-btn--primary" href="https://api.kukerjain.dev/register">
                Buat API key
              </a>
              <a className="kj-btn kj-btn--sm kj-btn--outline" href="/docs/quickstart">
                Cara pakai
              </a>
            </div>
          </div>
          <nav className="rk-mdd-toc" aria-label="Di halaman ini">
            <p>Di halaman ini</p>
            <ul role="list">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={'#' + id}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="rk-mdd-main">

      <Sec n={++n} id="ringkasan" title="Ringkasan">
        <p>{summaryOf(m)}</p>
        {cards.good.length || cards.watch.length ? (
          <div className="rk-mdd-cards">
            {cards.good.length ? (
              <div className="rk-mdd-card">
                <h3>Cocok untuk</h3>
                <ul>
                  {cards.good.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {cards.watch.length ? (
              <div className="rk-mdd-card">
                <h3>Perlu diperhatikan</h3>
                <ul>
                  {cards.watch.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
      </Sec>

      <Sec n={++n} id="harga" title="Harga">
        <DocsTable head={['Kelas token', 'Rp per 1 jt token', 'USD per 1 jt token']} rows={priceRows} />
        <p className="rk-mdd-note">
          Harga per 1 juta token, dari daftar harga KukerKey.{idrPerUsd ? ` Kurs acuan ${formatRp(idrPerUsd)}/USD.` : ''} Bandingkan dengan model lain di{' '}
          <a href="/pricing">Harga</a>.
        </p>
        {m.long ? (
          <>
            <h3 className="rk-mdd-h3">Konteks panjang</h3>
            <p>Prompt di atas {formatTokens(m.long.threshold)} token memakai harga ini:</p>
            <DocsTable
              head={['Kelas token', 'Rp per 1 jt token', 'USD per 1 jt token']}
              rows={[
                ['Input', formatRpPrice(m.long.inRp), m.long.inUsd === null ? '—' : formatUsdPrice(m.long.inUsd)],
                ...(m.long.outRp !== null ? [['Output', formatRpPrice(m.long.outRp), m.long.outUsd === null ? '—' : formatUsdPrice(m.long.outUsd)]] : []),
                ...(m.long.cacheRp !== null ? [['Cache read', formatRpPrice(m.long.cacheRp), m.long.cacheUsd === null ? '—' : formatUsdPrice(m.long.cacheUsd)]] : []),
              ]}
            />
          </>
        ) : null}
        {m.off ? (
          <>
            <h3 className="rk-mdd-h3">Off-peak</h3>
            <DocsTable
              head={['Kelas token', 'Rp per 1 jt token', 'USD per 1 jt token']}
              rows={[
                ['Input', formatRpPrice(m.off.inRp), m.off.inUsd === null ? '—' : formatUsdPrice(m.off.inUsd)],
                ['Output', formatRpPrice(m.off.outRp), m.off.outUsd === null ? '—' : formatUsdPrice(m.off.outUsd)],
                ...(m.off.cacheRp !== null ? [['Cache read', formatRpPrice(m.off.cacheRp), m.off.cacheUsd === null ? '—' : formatUsdPrice(m.off.cacheUsd)]] : []),
              ]}
            />
            {m.off.windows.length ? (
              <div className="rk-mdd-cards">
                <div className="rk-mdd-card">
                  <h3>Jam off-peak (WIB)</h3>
                  {scheduleLinesTz(m.off.windows, 420).map((l) => (
                    <span key={l} className="rk-mdd-sched">
                      {l}
                    </span>
                  ))}
                </div>
                <div className="rk-mdd-card">
                  <h3>Jam off-peak (UTC)</h3>
                  {scheduleLinesTz(m.off.windows, 0).map((l) => (
                    <span key={l} className="rk-mdd-sched">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </>
        ) : null}
      </Sec>

      <Sec n={++n} id="batas" title="Batas laju">
        {m.limits ? (
          <dl className="rk-mdd-spec">
            <div>
              <dt>Request per menit</dt>
              <dd>{m.limits.rpm ?? '—'}</dd>
            </div>
            <div>
              <dt>Token per menit</dt>
              <dd>{m.limits.tpm !== null ? formatTokens(m.limits.tpm) : '—'}</dd>
            </div>
            <div>
              <dt>Request paralel</dt>
              <dd>{m.limits.parallel ?? '—'}</dd>
            </div>
          </dl>
        ) : (
          <p>Tanpa batas khusus model. Batas per API key tetap berlaku; lihat <a href="/docs/api-keys">API key</a>.</p>
        )}
      </Sec>

      <Sec n={++n} id="spesifikasi" title="Spesifikasi">
        <dl className="rk-mdd-spec">
          <div>
            <dt>Jenis</dt>
            <dd>{MODE_LABEL[m.mode] ?? m.mode}</dd>
          </div>
          <div>
            <dt>Konteks</dt>
            <dd>{m.contextLength ? `${formatTokens(m.contextLength)} token (${formatContext(m.contextLength)})` : '—'}</dd>
          </div>
          <div>
            <dt>Modalitas input</dt>
            <dd>{m.vision ? 'Teks, gambar' : 'Teks'}</dd>
          </div>
          <div>
            <dt>Gratis</dt>
            <dd>{m.free ? 'Ya' : 'Tidak'}</dd>
          </div>
          <div>
            <dt>Reasoning</dt>
            <dd>{m.reasoning ? 'Ya' : 'Tidak'}</dd>
          </div>
          <div>
            <dt>ZDR</dt>
            <dd>{m.zdr ? 'Ya' : 'Tidak'}</dd>
          </div>
          <div>
            <dt>Penyedia</dt>
            <dd>{providerName(m.ownedBy)}</dd>
          </div>
          <div>
            <dt>Endpoint</dt>
            <dd>
              <code>{ENDPOINT[m.mode] ?? ENDPOINT.chat}</code>
            </dd>
          </div>
        </dl>
      </Sec>

      <Sec n={++n} id="konfigurasi" title="Konfigurasi">
        <CodeTabs tabs={snippetsFor(m)} />
      </Sec>

      {related.length ? (
        <Sec n={++n} id="model-lain" title="Model lain">
          <div className="rk-mdd-related">
            {related.map((r) => (
              <div className="rk-mdd-rel" key={r.label}>
                <p>{r.label}</p>
                <div className="rk-md-model">
                  <LogoTile m={r.model} />
                  <span className="rk-md-names">
                    <a href={modelHref(r.model.id)} className="rk-md-link">
                      {r.model.name}
                    </a>
                    <span className="rk-md-prov-name">
                      {r.model.free ? 'Gratis' : `Input ${formatRpPrice(r.model.inRp)}`} · konteks {formatContext(r.model.contextLength)}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Sec>
      ) : null}

      <nav className="rk-mdd-foot" aria-label="Tautan lain">
        <a href="/models">Katalog model</a>
        <a href="/docs">Dokumentasi</a>
        <a href="/pricing">Harga</a>
      </nav>
        </div>
      </div>
    </article>
  )
}
