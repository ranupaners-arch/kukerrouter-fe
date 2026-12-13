import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { Steps } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { formatRp } from '#/components/routerku/pricing/formatPrice'

const PATH = '/docs/billing'
const TITLE = 'Saldo & top-up'
const DESC = 'Cara saldo routerKu dipotong per token dan cara top-up dalam Rupiah lewat QRIS, termasuk batas nominal, kupon, dan peringatan saldo rendah.'

export const Route = createFileRoute('/docs/billing')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  const b = f.billing
  return (
    <>
      <DocsPageHeader title="Saldo & top-up" lead="Saldo dalam Rupiah, diisi lewat QRIS, dan dipotong sesuai token yang dipakai." checked="13 Des 2026" />

      <H2 id="potongan">Cara saldo terpotong</H2>
      <ul>
        <li>Tiap request dihitung dari jumlah token input, output, dan cache read, dengan harga masing-masing per model.</li>
        <li>
          Harga per 1 juta token untuk tiap model ada di halaman <a href="/pricing">Harga</a>.
        </li>
        <li>{f.free} model gratis tidak memotong saldo.</li>
        <li>
          Request yang tidak tertutup saldo ditolak dengan status 402. Lihat <a href="/docs/errors">Error</a>.
        </li>
      </ul>
      {b.idrPerUsd ? (
        <p>
          Harga USD di <code>GET /v1/models</code> hanya acuan. Kurs acuan saat ini {formatRp(b.idrPerUsd)} per 1 USD.
        </p>
      ) : null}

      <H2 id="top-up">Top-up lewat QRIS</H2>
      <Steps>
        <li>
          <strong>Buka menu Tagihan</strong>
          <p>
            Masuk ke <a href="https://api.kukerjain.dev/login">dashboard</a>, buka <strong>Tagihan</strong>, lalu pilih <strong>Top up</strong>.
          </p>
        </li>
        <li>
          <strong>Isi nominal</strong>
          <p>
            Minimal {formatRp(b.minTopupIdr)}, maksimal {formatRp(b.maxTopupIdr)}.
          </p>
        </li>
        <li>
          <strong>Bayar</strong>
          <p>Scan kode QRIS dengan aplikasi bank atau e-wallet apa pun yang mendukung QRIS. Saldo bertambah setelah pembayaran berhasil.</p>
        </li>
      </Steps>
      <Callout>
        <p>
          Top-up yang belum dibayar bisa dibatalkan dari riwayat pembayaran. Kalau sudah terlanjur bayar, saldo tetap masuk setelah pembayaran
          dikonfirmasi.
        </p>
      </Callout>

      <H2 id="lainnya">Fitur lain di menu Tagihan</H2>
      <ul>
        <li>
          <strong>Riwayat</strong>: tab Transaksi dan Pembayaran berisi top-up, voucher, dan perubahan saldo lain.
        </li>
        <li>
          <strong>Redeem kode</strong>: masukkan kode kupon atau voucher untuk menambah saldo.
        </li>
        <li>
          <strong>Peringatan saldo rendah</strong>: kirim satu email saat saldo turun di bawah batas yang kamu atur; aktif lagi setelah top-up.
        </li>
      </ul>
      <p>
        Untuk membatasi pemakaian per aplikasi, atur <strong>Batas kredit</strong> di <a href="/docs/api-keys">API key</a>.
      </p>
    </>
  )
}
