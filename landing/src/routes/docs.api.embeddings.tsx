import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock, CodeTabs } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import EndpointBadge from '#/components/routerku/docs/EndpointBadge'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import ParamTable from '#/components/routerku/docs/ParamTable'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { modelHref } from '#/components/routerku/models/modelHref'
import { API_BASE, embeddingSnippet } from '#/components/routerku/docs/snippets'

const PATH = '/docs/api/embeddings'
const TITLE = 'Embeddings'
const DESC = 'POST /v1/embeddings di routerKu: ubah teks jadi vektor untuk pencarian dan RAG, dengan daftar model embedding live dan contoh kode.'

export const Route = createFileRoute('/docs/api/embeddings')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="Embeddings" lead="Mengubah teks menjadi vektor untuk pencarian, pengelompokan, dan RAG. Format OpenAI Embeddings." checked="13 Des 2026" />
      <EndpointBadge method="POST" url={API_BASE + '/embeddings'} />
      <p>Hanya model embedding yang dilayani di sini. Saat ini ada {f.embedding}:</p>
      <ul>
        {f.embeddingIds.map((id) => (
          <li key={id}>
            <a href={modelHref(id)}>
              <code>{id}</code>
            </a>
          </li>
        ))}
      </ul>
      <p>
        Lihat juga <a href="/models?mode=embedding">katalog model embedding</a>.
      </p>

      <H2 id="contoh">Contoh request</H2>
      <CodeTabs tabs={embeddingSnippet(f.examples.embedding)} />

      <H2 id="parameter">Parameter body</H2>
      <ParamTable
        params={[
          { name: 'model', type: 'string', required: true, children: 'Model embedding dari daftar di atas.' },
          { name: 'input', type: 'string | array', required: true, children: 'Satu teks atau daftar teks.' },
          { name: 'dimensions', type: 'integer', children: 'Panjang vektor yang lebih pendek, kalau model mendukungnya.' },
        ]}
      />

      <H2 id="respons">Respons</H2>
      <p>Contoh ini dipersingkat dan belum diambil dari request nyata.</p>
      <CodeBlock
        title="response · 200"
        code={`{
  "object": "list",
  "data": [
    { "index": 0, "embedding": [0.0123, -0.0456, …] },
    { "index": 1, "embedding": [0.0789, 0.0012, …] }
  ],
  "usage": { "prompt_tokens": 2, "total_tokens": 2 }
}`}
      />
      <Callout kind="untested">
        <p>Isi halaman ini berasal dari dokumentasi dashboard dan belum diuji dengan key routerKu.</p>
      </Callout>
    </>
  )
}
