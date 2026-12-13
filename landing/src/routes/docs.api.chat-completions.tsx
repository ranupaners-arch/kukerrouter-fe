import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock, CodeTabs } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import EndpointBadge from '#/components/routerku/docs/EndpointBadge'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import ParamTable from '#/components/routerku/docs/ParamTable'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { API_BASE, chatSnippet } from '#/components/routerku/docs/snippets'

const PATH = '/docs/api/chat-completions'
const TITLE = 'Chat Completions'
const DESC = 'POST /v1/chat/completions di routerKu: parameter, contoh request cURL, Python, dan TypeScript, serta bentuk respons format OpenAI.'

export const Route = createFileRoute('/docs/api/chat-completions')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  const model = f.examples.chat
  return (
    <>
      <DocsPageHeader title="Chat Completions" lead="Membuat balasan dari daftar pesan, dengan format OpenAI Chat Completions." checked="13 Des 2026" />
      <EndpointBadge method="POST" url={API_BASE + '/chat/completions'} />
      <p>
        Hanya model dengan <code>mode</code> <code>chat</code> di <a href="/docs/api/models">GET /v1/models</a> yang dilayani di sini (saat ini{' '}
        {f.chat} model).
      </p>

      <H2 id="contoh">Contoh request</H2>
      <CodeTabs tabs={chatSnippet(model)} />

      <H2 id="parameter">Parameter body</H2>
      <ParamTable
        params={[
          { name: 'model', type: 'string', required: true, children: <>Model ID persis seperti di katalog, mis. <code>{model}</code>.</> },
          { name: 'messages', type: 'array', required: true, children: <>Pesan <code>system</code>, <code>user</code>, <code>assistant</code>, dan <code>tool</code>. Konten user boleh campuran teks dan <code>image_url</code> untuk model yang bisa membaca gambar.</> },
          { name: 'stream', type: 'boolean', children: <>Kirim jawaban bertahap lewat server-sent events. Lihat <a href="/docs/guides/streaming">Streaming</a>.</> },
          { name: 'max_tokens / max_completion_tokens', type: 'integer', children: 'Batas panjang output.' },
          { name: 'temperature, top_p, stop, seed, n', children: 'Opsi sampling, diteruskan ke model yang mendukungnya.' },
          { name: 'tools, tool_choice, parallel_tool_calls', children: 'Function calling.' },
          { name: 'response_format', type: 'object', children: <><code>{'{"type":"json_object"}'}</code> atau <code>json_schema</code>.</> },
          { name: 'reasoning_effort', type: 'string', children: <><code>low</code>, <code>medium</code>, atau <code>high</code> pada model reasoning ({f.reasoning} model saat ini).</> },
        ]}
      />
      <Callout kind="untested">
        <p>Daftar parameter ini diambil dari dokumentasi dashboard. Tool calling, gambar, JSON mode, dan reasoning belum diuji dengan key routerKu.</p>
      </Callout>

      <H2 id="respons">Respons</H2>
      <p>Bentuk respons mengikuti OpenAI. Contoh di bawah dipersingkat dan belum diambil dari request nyata.</p>
      <CodeBlock
        title="response · 200"
        code={`{
  "id": "chatcmpl-…",
  "model": ${JSON.stringify(model)},
  "choices": [
    {
      "index": 0,
      "message": { "role": "assistant", "content": "Halo! Ada yang bisa dibantu?" },
      "finish_reason": "stop"
    }
  ],
  "usage": { "prompt_tokens": 9, "completion_tokens": 12, "total_tokens": 21 }
}`}
      />

      <H2 id="gambar">Mengirim gambar</H2>
      <p>
        Untuk model yang bisa membaca gambar ({f.vision} model saat ini), kirim konten user sebagai array berisi teks dan <code>image_url</code>.
      </p>
      <CodeBlock
        title="body"
        code={`{
  "model": ${JSON.stringify(model)},
  "messages": [
    {
      "role": "user",
      "content": [
        { "type": "text", "text": "Apa isi gambar ini?" },
        { "type": "image_url", "image_url": { "url": "https://contoh.com/foto.jpg" } }
      ]
    }
  ]
}`}
      />
      <p>
        Error yang bisa muncul ada di halaman <a href="/docs/errors">Error</a>.
      </p>
    </>
  )
}
