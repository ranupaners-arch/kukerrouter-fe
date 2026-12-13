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
import { API_BASE, decisionSnippet } from '#/components/routerku/docs/snippets'

const PATH = '/docs/api/decisions'
const TITLE = 'Decisions'
const DESC = 'POST /v1/decisions dan /v1/systemone di routerKu: tanya model decision dengan pertanyaan bertipe dan dapatkan probabilitas, bukan teks.'

export const Route = createFileRoute('/docs/api/decisions')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader
        title="Decisions"
        lead="Model decision menjawab pertanyaan bertipe tentang sebuah input dan mengembalikan probabilitas: ya/tidak, satu pilihan dari daftar, atau sebuah tingkat."
        checked="13 Des 2026"
      />
      <EndpointBadge method="POST" url={API_BASE + '/decisions'} />
      <p>
        Hanya model dengan <code>mode</code> <code>decision</code> yang dilayani di sini. Saat ini:{' '}
        {f.decisionIds.map((id, i) => (
          <span key={id}>
            {i > 0 ? ', ' : ''}
            <a href={modelHref(id)}>
              <code>{id}</code>
            </a>
          </span>
        ))}
        .
      </p>

      <H2 id="contoh">Contoh request</H2>
      <CodeTabs tabs={decisionSnippet(f.examples.decision)} />

      <H2 id="parameter">Parameter body</H2>
      <ParamTable
        params={[
          { name: 'model', type: 'string', required: true, children: 'Model decision.' },
          { name: 'input', type: 'string | array', required: true, children: <>Teks yang dinilai, atau pesan berisi bagian <code>input_text</code>.</> },
          {
            name: 'questions',
            type: 'array',
            required: true,
            children: (
              <>
                1–128 pertanyaan. Tipe <code>predicate</code> (ya/tidak), <code>choice</code> (dengan <code>choices</code>), atau <code>score</code> (dengan{' '}
                <code>levels</code>). Jawaban kembali dengan urutan yang sama.
              </>
            ),
          },
        ]}
      />

      <H2 id="respons">Respons</H2>
      <p>Contoh ini dipersingkat dan belum diambil dari request nyata.</p>
      <CodeBlock
        title="response · 200"
        code={`{
  "model": ${JSON.stringify(f.examples.decision)},
  "answers": [
    { "type": "predicate", "name": "is_refund", "probability": 0.99 }
  ],
  "usage": { "input_tokens": 358, "output_tokens": 66 }
}`}
      />
      <ul>
        <li>Tidak ada streaming.</li>
        <li>
          Pertanyaan yang tidak mau dijawab model kembali sebagai <code>{'{"type": "refusal"}'}</code>.
        </li>
      </ul>

      <H2 id="systemone">Format System One</H2>
      <EndpointBadge method="POST" url={API_BASE + '/systemone'} />
      <p>
        Model decision yang sama dengan format System One dari TypeSafe: sebuah <code>state</code> dan pertanyaan bernama (<code>noul</code>,{' '}
        <code>choice</code>, <code>score</code>).
      </p>
      <CodeBlock
        title="Terminal"
        code={`curl ${API_BASE}/systemone \\
  -H "Authorization: Bearer $ROUTERKU_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": ${JSON.stringify(f.decisionIds[f.decisionIds.length - 1] ?? f.examples.decision)},
    "state": "Saya ditagih dua kali, tolong refund",
    "questions": {"is_refund": {"type": "noul", "instructions": "Apakah ini permintaan refund?"}}
  }'`}
      />
      <Callout kind="untested">
        <p>Isi halaman ini berasal dari dokumentasi dashboard dan belum diuji dengan key routerKu.</p>
      </Callout>
    </>
  )
}
