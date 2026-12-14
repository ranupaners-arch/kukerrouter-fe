import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsCards } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { CATALOG_HREF } from '#/components/routerku/docs/docsNav'

const PATH = '/docs/models'
const TITLE = 'Model & Model ID'
const DESC = 'Cara menulis Model ID di KukerKey dan memilih model: id ditulis persis seperti di katalog, termasuk karakter / dan :.'

export const Route = createFileRoute('/docs/models')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  const ids = [f.examples.chat, f.idWithSlash, f.idWithColon, f.examples.embedding].filter((x): x is string => !!x)
  return (
    <>
      <DocsPageHeader title="Model & Model ID" lead={`KukerKey punya ${f.total} model. Pilih satu dengan menulis Model ID-nya di field model.`} checked="13 Des 2026" />

      <H2 id="model-id">Menulis Model ID</H2>
      <p>
        Model ID ditulis <strong>persis</strong> seperti di katalog: huruf kecil, tanpa spasi, termasuk karakter <code>/</code> dan <code>:</code>{' '}
        bila ada. Contoh id yang ada saat ini:
      </p>
      <ul>
        {ids.map((id) => (
          <li key={id}>
            <code>{id}</code>
          </li>
        ))}
      </ul>
      <CodeBlock title="body" code={`{ "model": ${JSON.stringify(f.idWithSlash ?? f.examples.chat)}, "messages": [{ "role": "user", "content": "Halo" }] }`} />
      <Callout>
        <p>
          Akhiran seperti <code>:free</code> adalah bagian dari id, bukan opsi. Model dengan dan tanpa akhiran itu dihitung sebagai model yang
          berbeda, dengan harga masing-masing.
        </p>
      </Callout>

      <H2 id="jenis">Jenis model</H2>
      <p>
        Field <code>mode</code> menentukan endpoint yang dipakai: <strong>chat</strong> ({f.chat} model) lewat Chat Completions, Responses, atau
        Messages; <strong>embedding</strong> ({f.embedding}) lewat Embeddings; <strong>decision</strong> ({f.decision}) lewat Decisions.
      </p>

      <H2 id="memilih">Memilih model</H2>
      <ul>
        <li>{f.free} model gratis, tidak memotong saldo. Cocok untuk mencoba.</li>
        <li>
          {f.zdr} model bertanda ZDR. Lihat <a href="/docs/guides/zdr">ZDR</a>.
        </li>
        <li>
          {f.vision} model bisa membaca gambar, dan {f.reasoning} model mendukung reasoning.
        </li>
      </ul>
      <DocsCards
        cards={[
          { href: CATALOG_HREF, title: 'Lihat semua model', desc: 'Daftar lengkap dengan harga, konteks, dan kemampuan.' },
          { href: '/docs/api/models', title: 'GET /v1/models', desc: 'Ambil daftar model dari kode.' },
        ]}
      />
    </>
  )
}
