import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { API_BASE } from '#/components/routerku/docs/snippets'

const PATH = '/docs/integrations/opencode'
const TITLE = 'OpenCode'
const DESC = 'Pakai routerKu di OpenCode sebagai provider OpenAI-compatible lewat opencode.json, untuk versi 2 dan 1.x.'

export const Route = createFileRoute('/docs/integrations/opencode')({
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
  const model = f.examples.claude
  const v2 = {
    $schema: 'https://opencode.ai/config.json',
    providers: {
      routerku: {
        name: 'routerKu',
        env: ['ROUTERKU_API_KEY'],
        package: '@opencode/ai/providers/openai-compatible',
        settings: { baseURL: API_BASE, apiKey: '{env:ROUTERKU_API_KEY}' },
        models: { [model]: { name: model } },
      },
    },
    model: `routerku/${model}`,
  }
  const v1 = {
    $schema: 'https://opencode.ai/config.json',
    provider: {
      routerku: {
        name: 'routerKu',
        npm: '@ai-sdk/openai-compatible',
        options: { baseURL: API_BASE, apiKey: '{env:ROUTERKU_API_KEY}' },
        models: { [model]: { name: model } },
      },
    },
    model: `routerku/${model}`,
  }
  return (
    <>
      <DocsPageHeader title="OpenCode" lead="OpenCode memakai routerKu sebagai provider OpenAI-compatible." checked="13 Des 2026" />
      <Untested />
      <H2 id="pasang">Pasang</H2>
      <CodeBlock title="Terminal" code="curl -fsSL https://opencode.ai/install | bash" />
      <H2 id="konfigurasi">Konfigurasi</H2>
      <p>
        Tambahkan ke <code>~/.config/opencode/opencode.json</code>. OpenCode 2 memakai <code>providers</code>, <code>package</code>, dan{' '}
        <code>settings</code>; versi 1.x memakai <code>provider</code>, <code>npm</code>, dan <code>options</code>. Jangan campur kedua format.
      </p>
      <CodeBlock title="opencode.json (versi 2)" code={JSON.stringify(v2, null, 2)} />
      <CodeBlock title="opencode.json (versi 1.x)" code={JSON.stringify(v1, null, 2)} />
      <H2 id="jalankan">Jalankan</H2>
      <CodeBlock title="Terminal" code={`export ROUTERKU_API_KEY="isi-dengan-key-kamu"\nopencode`} />
      <p>
        Pilih model lain dengan perintah <code>/models</code> di dalam OpenCode.
      </p>
    </>
  )
}
