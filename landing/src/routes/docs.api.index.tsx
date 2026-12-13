import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import KeyValueCopy from '#/components/routerku/docs/KeyValueCopy'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsTable } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { API_BASE, API_BASE_ANTHROPIC } from '#/components/routerku/docs/snippets'

const PATH = '/docs/api'
const TITLE = 'Gambaran API'
const DESC = 'Endpoint API routerKu: Chat Completions dan Responses format OpenAI, Messages format Anthropic, Embeddings, Decisions, dan daftar model.'

export const Route = createFileRoute('/docs/api/')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  component: Page,
})

const code = (s: string) => <code>{s}</code>
const link = (href: string, s: string) => <a href={href}>{s}</a>

function Page() {
  return (
    <>
      <DocsPageHeader title="Gambaran API" lead="routerKu meneruskan request ke model yang kamu pilih lewat beberapa format standar." checked="13 Des 2026" />
      <KeyValueCopy
        rows={[
          { label: 'Base URL OpenAI', value: API_BASE },
          { label: 'Base URL Anthropic', value: API_BASE_ANTHROPIC },
        ]}
      />

      <H2 id="endpoint">Endpoint</H2>
      <DocsTable
        head={['Endpoint', 'Format', 'Halaman']}
        rows={[
          [code('POST /v1/chat/completions'), 'OpenAI Chat Completions', link('/docs/api/chat-completions', 'Chat Completions')],
          [code('POST /v1/responses'), 'OpenAI Responses', '—'],
          [code('POST /v1/messages'), 'Anthropic Messages', link('/docs/api/messages', 'Messages')],
          [code('POST /v1/messages/count_tokens'), 'Anthropic', link('/docs/api/messages#count-tokens', 'Messages')],
          [code('POST /v1/embeddings'), 'OpenAI Embeddings', link('/docs/api/embeddings', 'Embeddings')],
          [code('POST /v1/decisions'), 'Decisions', link('/docs/api/decisions', 'Decisions')],
          [code('POST /v1/systemone'), 'System One', link('/docs/api/decisions#systemone', 'Decisions')],
          [code('GET /v1/models'), 'OpenAI Models (publik)', link('/docs/api/models', 'Models')],
        ]}
      />
      <Callout kind="warning" title="Yang tidak tersedia">
        <p>
          routerKu bukan salinan penuh OpenAI API. <code>/v1/completions</code>, gambar, audio, rerank, moderasi, batch, dan files tidak tersedia.
          Detail satu model (<code>GET /v1/models/&#123;id&#125;</code>) juga tidak tersedia; pakai daftar lengkap.
        </p>
      </Callout>

      <H2 id="format">Format request dan respons</H2>
      <p>
        Body request dan respons mengikuti format aslinya, jadi SDK resmi OpenAI dan Anthropic bisa dipakai dengan mengganti base URL dan key.
        Semua request memakai JSON (<code>Content-Type: application/json</code>).
      </p>

      <H2 id="cors">Memanggil dari browser</H2>
      <p>
        Endpoint <code>/v1</code> mengirim header CORS terbuka, jadi secara teknis bisa dipanggil dari browser. Tetap panggil dari server: API key
        di kode browser bisa dibaca siapa saja. Lihat <a href="/docs/authentication#keamanan">Autentikasi</a>.
      </p>
    </>
  )
}
