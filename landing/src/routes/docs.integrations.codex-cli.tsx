import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { API_BASE } from '#/components/routerku/docs/snippets'

const PATH = '/docs/integrations/codex-cli'
const TITLE = 'Codex CLI'
const DESC = 'Pakai routerKu di Codex CLI lewat ~/.codex/config.toml: provider kustom dengan base URL routerKu, env_key, dan wire_api responses.'

export const Route = createFileRoute('/docs/integrations/codex-cli')({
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
  const model = f.examples.chat
  return (
    <>
      <DocsPageHeader title="Codex CLI" lead="Codex CLI terhubung ke routerKu lewat endpoint Responses." checked="13 Des 2026" />
      <Untested />
      <H2 id="pasang">Pasang</H2>
      <CodeBlock title="Terminal" code="npm install -g @openai/codex" />
      <H2 id="konfigurasi">Konfigurasi</H2>
      <p>
        Tambahkan ke <code>~/.codex/config.toml</code>. Key dibaca dari variabel lingkungan <code>ROUTERKU_API_KEY</code>.
      </p>
      <CodeBlock
        title="~/.codex/config.toml"
        code={`model = "${model}"
model_provider = "routerku"

[model_providers.routerku]
name = "routerKu"
base_url = "${API_BASE}"
env_key = "ROUTERKU_API_KEY"
wire_api = "responses"`}
      />
      <H2 id="jalankan">Jalankan</H2>
      <CodeBlock title="Terminal" code={`export ROUTERKU_API_KEY="isi-dengan-key-kamu"\ncodex`} />
    </>
  )
}
