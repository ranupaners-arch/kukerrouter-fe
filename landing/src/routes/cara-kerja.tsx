import { createFileRoute } from '@tanstack/react-router'
import PageShell, { PageHead } from '#/components/routerku/pages/PageShell'
import { pageHead } from '#/components/routerku/pages/pageMeta'
import { getAuthMethods } from '#/components/routerku/pages/authMethods'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { DOCS_STATIC_DATA } from '#/components/routerku/docs/docsMeta'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsCards, Steps } from '#/components/routerku/docs/Prose'
import { formatRp } from '#/components/routerku/pricing/formatPrice'

const DESC = 'Apa itu routerKu dan cara mulai: daftar, top-up Rupiah lewat QRIS, buat API key, lalu bayar per token yang dipakai.'

export const Route = createFileRoute('/cara-kerja')({
  loader: async () => {
    const [facts, auth] = await Promise.all([getDocsFacts(), getAuthMethods()])
    return { facts, auth }
  },
  head: () => pageHead('/cara-kerja', 'Cara kerja', DESC),
  staticData: DOCS_STATIC_DATA,
  component: Page,
})

function signupText(auth: { emailPassword: boolean; google: boolean } | null): string {
  if (!auth) return 'Buat akun di dashboard routerKu.'
  const ways = [auth.emailPassword ? 'email dan password' : '', auth.google ? 'akun Google' : ''].filter(Boolean)
  if (!ways.length) return 'Buat akun di dashboard routerKu.'
  return `Buat akun di dashboard routerKu dengan ${ways.join(' atau ')}.${auth.emailPassword ? ' Kalau daftar dengan email, masukkan kode verifikasi yang dikirim ke email kamu.' : ''}`
}

function Page() {
  const { facts: f, auth } = Route.useLoaderData()
  const b = f.billing
  return (
    <PageShell>
      <PageHead
        eyebrow="Cara kerja"
        title="Satu API key untuk banyak model AI"
        lead={`routerKu meneruskan request kamu ke ${f.total} model AI lewat satu endpoint berformat OpenAI dan Anthropic. Kamu membayar dalam Rupiah lewat QRIS, tanpa kartu kredit.`}
      />

      <H2 id="mulai">Cara mulai</H2>
      <Steps>
        <li>
          <strong>Daftar</strong>
          <p>{signupText(auth)}</p>
        </li>
        <li>
          <strong>Isi saldo lewat QRIS</strong>
          <p>
            Top-up dalam Rupiah dari aplikasi bank atau e-wallet yang mendukung QRIS, mulai {formatRp(b.minTopupIdr)} sampai {formatRp(b.maxTopupIdr)}.
          </p>
        </li>
        <li>
          <strong>Buat API key</strong>
          <p>Satu key per aplikasi. Tiap key bisa diberi batas kredit, model yang diizinkan, IP, dan tanggal kedaluwarsa.</p>
        </li>
        <li>
          <strong>Panggil API</strong>
          <p>Pakai SDK OpenAI atau Anthropic yang sudah kamu kenal, cukup ganti base URL dan API key.</p>
        </li>
      </Steps>

      <H2 id="saldo">Cara saldo terpakai</H2>
      <ul>
        <li>Saldo dalam Rupiah dan dipotong per request, sesuai jumlah token.</li>
        <li>Token input, output, dan cache read dihitung terpisah, dengan harga masing-masing per model.</li>
        <li>{f.free} model gratis tidak memotong saldo.</li>
        <li>Kalau saldo tidak cukup, request ditolak (status 402) sampai kamu top-up lagi.</li>
      </ul>

      <H2 id="lanjut">Selanjutnya</H2>
      <DocsCards
        cards={[
          { href: '/pricing', title: 'Harga', desc: 'Harga Rupiah per 1 juta token untuk tiap model.' },
          { href: '/docs/quickstart', title: 'Quickstart', desc: 'Kirim request pertama dalam beberapa menit.' },
          { href: '/models', title: 'Katalog model', desc: `${f.total} model dengan konteks dan kemampuannya.` },
          { href: '/faq', title: 'FAQ', desc: 'Jawaban untuk pertanyaan yang sering muncul.' },
        ]}
      />
      <div className="rk-pg-cta">
        <a className="kj-btn kj-btn--md kj-btn--primary" href="https://api.kukerjain.dev/register">
          Daftar
        </a>
        <a className="kj-btn kj-btn--md kj-btn--outline" href="https://api.kukerjain.dev/login">
          Masuk
        </a>
      </div>
    </PageShell>
  )
}
