import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeTabs } from '#/components/routerku/docs/CodeTabs'
import KeyValueCopy from '#/components/routerku/docs/KeyValueCopy'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsCards } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { API_BASE, API_BASE_ANTHROPIC, chatSnippet } from '#/components/routerku/docs/snippets'
import { getModelStats } from '#/components/routerku/modelStats'

const TITLE = 'Dasar API'
const DESC =
  'Base URL, autentikasi, dan endpoint routerKu: satu API key untuk banyak model AI lewat format OpenAI dan Anthropic, dibayar Rupiah.'

export const Route = createFileRoute('/docs/')({
  head: () => docsHead('/docs', TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getModelStats(),
  component: DocsIndex,
})

const ENDPOINTS: [string, string, string][] = [
  ['POST', '/v1/chat/completions', 'Chat format OpenAI'],
  ['POST', '/v1/responses', 'Responses format OpenAI'],
  ['POST', '/v1/messages', 'Messages format Anthropic'],
  ['POST', '/v1/messages/count_tokens', 'Hitung token format Anthropic'],
  ['POST', '/v1/embeddings', 'Embedding teks'],
  ['POST', '/v1/decisions', 'Model decision'],
  ['POST', '/v1/systemone', 'Model decision'],
  ['GET', '/v1/models', 'Daftar model, publik tanpa key'],
]

function DocsIndex() {
  const stats = Route.useLoaderData()
  const model = stats.freeSample[0] ?? 'kukerouter-free'
  return (
    <>
      <DocsPageHeader
        title="Dasar API"
        lead={`routerKu memberi satu API key untuk ${stats.total} model AI lewat endpoint berformat OpenAI dan Anthropic. Saldo dalam Rupiah, top-up lewat QRIS.`}
        checked="13 Des 2026"
      />

      <KeyValueCopy
        rows={[
          { label: 'Base URL OpenAI', value: API_BASE },
          { label: 'Base URL Anthropic', value: API_BASE_ANTHROPIC },
          { label: 'Autentikasi', value: 'Authorization: Bearer $ROUTERKU_API_KEY' },
          { label: 'Contoh model', value: model },
        ]}
      />
      <Callout title="Endpoint Anthropic tidak memakai /v1">
        <p>
          SDK dan tool berformat Anthropic (mis. Claude Code) menambahkan path <code>/v1/messages</code> sendiri. Isi base URL-nya dengan{' '}
          <code>{API_BASE_ANTHROPIC}</code>, tanpa <code>/v1</code>.
        </p>
      </Callout>

      <H2 id="uji-koneksi">Uji koneksi</H2>
      <p>
        Simpan API key sebagai variabel lingkungan <code>ROUTERKU_API_KEY</code>, lalu kirim satu request. Contoh ini memakai model gratis{' '}
        <code>{model}</code>, jadi tidak memotong saldo.
      </p>
      <CodeTabs tabs={chatSnippet(model)} />
      <Callout kind="untested">
        <p>Contoh ini belum dijalankan dengan key routerKu. Kalau hasilnya berbeda, hubungi support@kukerjain.dev.</p>
      </Callout>

      <H2 id="endpoint">Endpoint yang didukung</H2>
      <div className="rk-dc-tablewrap">
        <table className="rk-dc-table">
          <thead>
            <tr>
              <th scope="col">Metode</th>
              <th scope="col">Path</th>
              <th scope="col">Fungsi</th>
            </tr>
          </thead>
          <tbody>
            {ENDPOINTS.map(([method, path, desc]) => (
              <tr key={path}>
                <td>{method}</td>
                <td>
                  <code>{path}</code>
                </td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Hanya endpoint di atas yang tersedia. routerKu bukan salinan penuh OpenAI API: gambar, audio, batch, files, rerank, dan moderasi tidak
        didukung.
      </p>

      <H2 id="model">Model dan harga</H2>
      <p>
        Saat ini ada {stats.total} model. Harga per model, termasuk {stats.free} model gratis, ada di halaman <a href="/pricing">Harga</a>. Penjelasan lengkap ada di <a href="/docs/models">Model & Model ID</a>. Tulis
        Model ID persis seperti di daftar itu, termasuk karakter <code>/</code> dan <code>:</code> bila ada.
      </p>

      <H2 id="mulai">Mulai dari sini</H2>
      <DocsCards
        cards={[
          { href: '/docs/quickstart', title: 'Quickstart', desc: 'Dari akun baru sampai request pertama.' },
          { href: '/docs/api', title: 'Referensi API', desc: 'Endpoint, parameter, dan format respons.' },
          { href: '/docs/models', title: 'Model & Model ID', desc: 'Cara menulis Model ID dan memilih model.' },
          { href: '/docs/integrations', title: 'Integrasi', desc: 'Claude Code, OpenAI SDK, dan lainnya.' },
          { href: '/docs/billing', title: 'Saldo & top-up', desc: 'Cara saldo terpotong dan cara mengisinya.' },
          { href: '/docs/authentication', title: 'Autentikasi', desc: 'Header API key dan cara menjaganya.' },
        ]}
      />
    </>
  )
}
