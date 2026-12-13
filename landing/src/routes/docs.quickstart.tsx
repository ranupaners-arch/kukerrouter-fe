import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock, CodeTabs } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsCards, Steps } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { chatSnippet } from '#/components/routerku/docs/snippets'
import { formatRp } from '#/components/routerku/pricing/formatPrice'

const PATH = '/docs/quickstart'
const TITLE = 'Quickstart'
const DESC = 'Kirim request pertama ke routerKu dalam lima langkah: daftar, top-up QRIS, buat API key, simpan key, lalu panggil API.'

export const Route = createFileRoute('/docs/quickstart')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="Quickstart" lead="Dari akun baru sampai request pertama dalam lima langkah." checked="13 Des 2026" />
      <Steps>
        <li>
          <strong>Daftar akun</strong>
          <p>
            Buka <a href="https://api.kukerjain.dev/register">halaman daftar</a> di dashboard. Kalau sudah punya akun,{' '}
            <a href="https://api.kukerjain.dev/login">masuk</a>.
          </p>
        </li>
        <li>
          <strong>Isi saldo lewat QRIS</strong>
          <p>
            Di dashboard, buka menu <strong>Tagihan</strong> lalu pilih <strong>Top up</strong>. Bayar dengan aplikasi bank atau e-wallet yang
            mendukung QRIS. Nominal mulai {formatRp(f.billing.minTopupIdr)} sampai {formatRp(f.billing.maxTopupIdr)}. Mau mencoba dulu? Lewati
            langkah ini dan pakai model gratis di langkah 5.
          </p>
        </li>
        <li>
          <strong>Buat API key</strong>
          <p>
            Buka menu <strong>API Keys</strong> lalu <strong>Buat API key</strong>. Key lengkap hanya ditampilkan sekali, jadi langsung salin.
          </p>
        </li>
        <li>
          <strong>Simpan key sebagai variabel lingkungan</strong>
          <p>Jangan menulis key langsung di source code.</p>
          <CodeBlock title="Terminal" code={'export ROUTERKU_API_KEY="isi-dengan-key-kamu"'} />
        </li>
        <li>
          <strong>Kirim request pertama</strong>
          <p>
            Contoh ini memakai model gratis <code>{f.examples.free}</code>. Ganti dengan model lain dari halaman <a href="/pricing">Harga</a>{' '}
            kapan saja.
          </p>
          <CodeTabs tabs={chatSnippet(f.examples.free)} />
          <Callout kind="untested">
            <p>Contoh ini belum dijalankan dengan key routerKu.</p>
          </Callout>
        </li>
      </Steps>

      <H2 id="berikutnya">Langkah berikutnya</H2>
      <DocsCards
        cards={[
          { href: '/docs/api-keys', title: 'Atur API key', desc: 'Batas kredit, model yang diizinkan, IP, dan kedaluwarsa per key.' },
          { href: '/docs/integrations', title: 'Pasang di tool', desc: 'Claude Code, OpenAI SDK, dan lainnya.' },
          { href: '/docs/api', title: 'Referensi API', desc: 'Endpoint, parameter, dan format respons.' },
          { href: '/docs/billing', title: 'Saldo dan top-up', desc: 'Cara saldo terpotong dan cara mengisinya.' },
        ]}
      />
    </>
  )
}
