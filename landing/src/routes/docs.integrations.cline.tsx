import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import Callout from '#/components/routerku/docs/Callout'
import KeyValueCopy from '#/components/routerku/docs/KeyValueCopy'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { API_BASE } from '#/components/routerku/docs/snippets'

const PATH = '/docs/integrations/cline'
const TITLE = 'Cline, Roo & Kilo'
const DESC = 'Pakai routerKu di ekstensi VS Code Cline, Roo Code, dan Kilo Code dengan provider OpenAI Compatible.'

export const Route = createFileRoute('/docs/integrations/cline')({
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
      <DocsPageHeader title="Cline, Roo & Kilo" lead="Ketiga ekstensi agent VS Code ini memakai provider OpenAI Compatible." checked="13 Des 2026" />
      <Untested />
      <H2 id="langkah">Langkah</H2>
      <ol>
        <li>
          Buka panel ekstensi di VS Code, klik ikon Settings (gerigi), lalu <strong>API Configuration</strong>.
        </li>
        <li>
          Pilih provider <strong>OpenAI Compatible</strong>, lalu isi kolom berikut:
        </li>
      </ol>
      <KeyValueCopy
        rows={[
          { label: 'Base URL', value: API_BASE },
          { label: 'API key', value: 'API key routerKu kamu', copy: null },
          { label: 'Model ID', value: f.examples.claude },
        ]}
      />
      <p>Model ID boleh diganti dengan model chat apa pun dari katalog.</p>
    </>
  )
}
