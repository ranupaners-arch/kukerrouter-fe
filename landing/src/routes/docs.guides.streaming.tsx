import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock, CodeTabs } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { streamSnippet } from '#/components/routerku/docs/snippets'

const PATH = '/docs/guides/streaming'
const TITLE = 'Streaming'
const DESC = 'Menerima jawaban model secara bertahap lewat server-sent events di routerKu, dengan contoh cURL, Python, dan TypeScript.'

export const Route = createFileRoute('/docs/guides/streaming')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="Streaming" lead={'Tambahkan "stream": true supaya jawaban dikirim bertahap, tidak menunggu selesai.'} checked="13 Des 2026" />
      <Callout kind="untested">
        <p>Isi halaman ini berasal dari dokumentasi SumoRouter dan dashboard, belum diuji dengan key routerKu.</p>
      </Callout>

      <H2 id="contoh">Contoh</H2>
      <p>
        Pakai <code>curl -N</code> supaya output tidak ditahan buffer.
      </p>
      <CodeTabs tabs={streamSnippet(f.examples.free)} />

      <H2 id="format">Format event</H2>
      <p>
        Respons berupa server-sent events. Tiap baris <code>data:</code> berisi satu potongan JSON, dan stream diakhiri{' '}
        <code>data: [DONE]</code>. Data pemakaian token dikirim di potongan terakhir sebelum <code>[DONE]</code>.
      </p>
      <CodeBlock
        title="stream"
        code={`data: {"choices":[{"index":0,"delta":{"content":"Halo"}}]}

data: {"choices":[{"index":0,"delta":{"content":"!"}}]}

data: {"choices":[],"usage":{"prompt_tokens":9,"completion_tokens":2,"total_tokens":11}}

data: [DONE]`}
      />

      <H2 id="catatan">Catatan</H2>
      <ul>
        <li>Proxy atau load balancer di antara aplikasimu dan routerKu bisa menahan stream. Matikan buffering untuk respons ini.</li>
        <li>Kalau koneksi putus di tengah jalan, token yang sudah dihasilkan tetap ditagih.</li>
        <li>
          Endpoint <a href="/docs/api/messages">Messages</a> juga mendukung <code>stream</code> dengan format event Anthropic.
        </li>
      </ul>
    </>
  )
}
