import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import Callout from '#/components/routerku/docs/Callout'
import KeyValueCopy from '#/components/routerku/docs/KeyValueCopy'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { API_BASE } from '#/components/routerku/docs/snippets'

const PATH = '/docs/integrations/cursor'
const TITLE = 'Cursor'
const DESC = 'Pakai routerKu di Cursor lewat Override OpenAI Base URL, beserta batasannya: request lewat server Cursor dan Tab tetap memakai model Cursor.'

export const Route = createFileRoute('/docs/integrations/cursor')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

const Untested = () => (
  <Callout kind="untested">
    <p>Konfigurasi ini diambil dari dashboard dan belum diuji end-to-end dengan key routerKu.</p>
  </Callout>
)

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="Cursor" lead="Cursor bisa memakai model routerKu lewat override OpenAI Base URL." checked="13 Des 2026" />
      <Untested />
      <H2 id="langkah">Langkah</H2>
      <ol>
        <li>
          Buka <strong>Cursor Settings → Models → API Keys</strong>.
        </li>
        <li>
          Di bagian <strong>OpenAI API Key</strong>, isi kolom berikut:
        </li>
      </ol>
      <KeyValueCopy
        rows={[
          { label: 'API key', value: 'API key routerKu kamu', copy: null },
          { label: 'Override OpenAI Base URL', value: API_BASE },
          { label: 'Model ID', value: f.examples.chat },
        ]}
      />
      <ol start={3}>
        <li>Klik Verify, lalu tambahkan Model ID di daftar model dan aktifkan. Matikan model bawaan lain agar tidak tertukar.</li>
      </ol>
      <H2 id="batasan">Batasan</H2>
      <Callout kind="warning" title="Request lewat server Cursor">
        <p>
          Cursor mengirim request lewat servernya dulu, jadi base URL harus bisa diakses publik. Fitur Tab/autocomplete tetap memakai model
          Cursor.
        </p>
      </Callout>
    </>
  )
}
