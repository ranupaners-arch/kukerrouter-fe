import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock, CodeTabs } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import EndpointBadge from '#/components/routerku/docs/EndpointBadge'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import ParamTable from '#/components/routerku/docs/ParamTable'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { API_BASE_ANTHROPIC, messagesSnippet } from '#/components/routerku/docs/snippets'

const PATH = '/docs/api/messages'
const TITLE = 'Messages'
const DESC = 'POST /v1/messages di routerKu untuk Anthropic SDK dan Claude Code: base URL tanpa /v1, header x-api-key, parameter, dan count_tokens.'

export const Route = createFileRoute('/docs/api/messages')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  const model = f.examples.claudeFast
  return (
    <>
      <DocsPageHeader title="Messages" lead="Endpoint format Anthropic Messages, untuk Anthropic SDK dan Claude Code." checked="13 Des 2026" />
      <EndpointBadge method="POST" url={API_BASE_ANTHROPIC + '/v1/messages'} />
      <Callout title="Base URL tanpa /v1">
        <p>
          Anthropic SDK dan Claude Code menambahkan <code>/v1/messages</code> sendiri. Isi base URL dengan <code>{API_BASE_ANTHROPIC}</code>. Kalau
          diisi dengan <code>/v1</code>, path-nya jadi ganda dan request gagal.
        </p>
      </Callout>

      <H2 id="contoh">Contoh request</H2>
      <CodeTabs tabs={messagesSnippet(model)} />

      <H2 id="header">Header</H2>
      <ParamTable
        label="Header"
        params={[
          { name: 'x-api-key', required: true, header: true, children: <>API key routerKu. SDK mengisinya dari <code>api_key</code>.</> },
          { name: 'anthropic-version', required: true, header: true, children: <>Versi API Anthropic, mis. <code>2023-06-01</code>.</> },
        ]}
      />

      <H2 id="parameter">Parameter body</H2>
      <ParamTable
        params={[
          { name: 'model', type: 'string', required: true, children: 'Model ID dari katalog.' },
          { name: 'max_tokens', type: 'integer', required: true, children: 'Batas panjang output. Wajib di Anthropic SDK.' },
          { name: 'messages', type: 'array', required: true, children: <>Blok <code>text</code>, <code>image</code>, <code>document</code>, <code>tool_use</code>, dan <code>tool_result</code>.</> },
          { name: 'system', type: 'string | array', children: 'System prompt.' },
          { name: 'tools, tool_choice', children: <>Tool dari sisi klien dengan <code>input_schema</code>.</> },
          { name: 'thinking', type: 'object', children: <><code>{'{"type":"enabled","budget_tokens":N}'}</code> pada model reasoning.</> },
          { name: 'stream', type: 'boolean', children: 'Jawaban bertahap lewat server-sent events format Anthropic.' },
        ]}
      />
      <Callout kind="untested">
        <p>
          Menurut dokumentasi dashboard, endpoint ini menerima semua model chat (tidak hanya Claude) dengan menerjemahkan request-nya. Perilaku itu
          belum diuji dengan key routerKu.
        </p>
      </Callout>

      <H2 id="count-tokens">Menghitung token</H2>
      <EndpointBadge method="POST" url={API_BASE_ANTHROPIC + '/v1/messages/count_tokens'} />
      <p>Body sama dengan Messages tanpa <code>max_tokens</code>. Respons berisi perkiraan jumlah token input.</p>
      <CodeBlock
        title="Terminal"
        code={`curl ${API_BASE_ANTHROPIC}/v1/messages/count_tokens \\
  -H "x-api-key: $ROUTERKU_API_KEY" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{"model": ${JSON.stringify(model)}, "messages": [{"role": "user", "content": "Halo"}]}'`}
      />

      <H2 id="error">Format error</H2>
      <p>Error di endpoint ini memakai bentuk Anthropic. Contoh 401 ini diambil dari API routerKu:</p>
      <CodeBlock title="response · 401" code={`{"error":{"message":"missing or malformed API key","type":"authentication_error"},"type":"error"}`} />
    </>
  )
}
