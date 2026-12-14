import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock, CodeTabs } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import EndpointBadge from '#/components/routerku/docs/EndpointBadge'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import ParamTable from '#/components/routerku/docs/ParamTable'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { API_BASE, modelsSnippet } from '#/components/routerku/docs/snippets'

const PATH = '/docs/api/models'
const TITLE = 'Models'
const DESC = 'GET /v1/models di KukerKey: daftar semua model beserta harga per token, mode, kemampuan, ZDR, dan batas laju. Publik, tanpa API key.'

export const Route = createFileRoute('/docs/api/models')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

// Dipotong dari respons nyata GET /v1/models, 13 Des 2026 (satu objek di dalam "data").
const SAMPLE = `{
  "object": "list",
  "data": [
    {
      "id": "claude-sonnet-5-5",
      "object": "model",
      "name": "claude-sonnet-5-5",
      "owned_by": "anthropic",
      "mode": "chat",
      "context_length": 1000000,
      "supports_vision": true,
      "supports_reasoning": false,
      "zdr": true,
      "pricing": {
        "prompt": "0.000002400000",
        "completion": "0.000012000000",
        "input_cache_read": "0.000000120000",
        "input_cache_write": "0.000003000000"
      },
      "pricing_long_context": null,
      "pricing_offpeak": null,
      "pricing_min_per_request": null,
      "limits": { "requests_per_minute": null, "tokens_per_minute": null, "max_parallel_requests": null },
      "created": 1796908056,
      "description": ""
    }
  ]
}`

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="Models" lead={`Daftar semua model yang bisa dipanggil, saat ini ${f.total} model. Endpoint ini publik dan tidak butuh API key.`} checked="13 Des 2026" />
      <EndpointBadge method="GET" url={API_BASE + '/models'} />

      <H2 id="contoh">Contoh request</H2>
      <CodeTabs tabs={modelsSnippet()} />

      <H2 id="respons">Respons</H2>
      <p>Contoh ini dipotong dari respons nyata (satu model saja).</p>
      <CodeBlock title="response · 200" code={SAMPLE} />

      <H2 id="field">Field per model</H2>
      <ParamTable
        label="Field respons"
        params={[
          { name: 'id', type: 'string', children: <>Model ID untuk field <code>model</code> di request. Bisa berisi <code>/</code> dan <code>:</code>.</> },
          { name: 'mode', type: 'string', children: <><code>chat</code> ({f.chat}), <code>embedding</code> ({f.embedding}), atau <code>decision</code> ({f.decision}). Menentukan endpoint yang melayani model.</> },
          { name: 'owned_by', type: 'string', children: 'Penyedia model. Bisa kosong.' },
          { name: 'context_length', type: 'integer | null', children: 'Panjang konteks dalam token. Bisa null bila belum tercatat.' },
          { name: 'supports_vision', type: 'boolean', children: 'Model bisa membaca gambar.' },
          { name: 'supports_reasoning', type: 'boolean', children: 'Model mendukung reasoning.' },
          { name: 'zdr', type: 'boolean', children: <>Zero data retention dari provider upstream. Lihat <a href="/docs/guides/zdr">ZDR</a>.</> },
          { name: 'pricing', type: 'object', children: <>Harga dalam USD <strong>per token</strong> (string): <code>prompt</code>, <code>completion</code>, <code>input_cache_read</code>, <code>input_cache_write</code>. Kalikan 1.000.000 untuk harga per 1 juta token.</> },
          { name: 'pricing_long_context', type: 'object | null', children: <>Harga untuk prompt di atas <code>threshold_tokens</code>. Ada di {f.long} model.</> },
          { name: 'pricing_offpeak', type: 'object | null', children: <>Harga di luar jam sibuk beserta <code>windows</code> (hari ISO 1–7 dan jam UTC). Ada di {f.offpeak} model.</> },
          { name: 'limits', type: 'object', children: <>Batas per model: <code>requests_per_minute</code>, <code>tokens_per_minute</code>, <code>max_parallel_requests</code>. null berarti tidak ada batas khusus model.</> },
        ]}
      />
      <Callout>
        <p>
          Harga di <code>pricing</code> dalam USD. Saldo KukerKey dalam Rupiah; harga Rupiah per model ada di halaman <a href="/pricing">Harga</a>.
          Field <code>description</code> saat ini kosong dan <code>created</code> bukan tanggal rilis model.
        </p>
      </Callout>

      <H2 id="anthropic">Bentuk daftar Anthropic</H2>
      <p>
        Kirim header <code>anthropic-version</code> untuk mendapat bentuk daftar Anthropic (<code>id</code>, <code>display_name</code>,{' '}
        <code>created_at</code>, <code>type</code>). Bentuk ini tidak memuat harga.
      </p>
      <CodeBlock title="Terminal" code={`curl ${API_BASE}/models -H "anthropic-version: 2023-06-01"`} />
      <Callout kind="warning" title="Detail satu model tidak tersedia">
        <p>
          <code>GET /v1/models/&#123;id&#125;</code> mengembalikan 404. Ambil daftar lengkap lalu cari id-nya.
        </p>
      </Callout>
    </>
  )
}
