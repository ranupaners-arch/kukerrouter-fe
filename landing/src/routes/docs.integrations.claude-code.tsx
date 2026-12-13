import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import ParamTable from '#/components/routerku/docs/ParamTable'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { API_BASE_ANTHROPIC } from '#/components/routerku/docs/snippets'

const PATH = '/docs/integrations/claude-code'
const TITLE = 'Claude Code'
const DESC = 'Pakai routerKu di Claude Code: atur ANTHROPIC_BASE_URL tanpa /v1, ANTHROPIC_AUTH_TOKEN, dan model, sementara atau permanen di settings.json.'

export const Route = createFileRoute('/docs/integrations/claude-code')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  const main = f.examples.claude
  const fast = f.examples.claudeFast
  return (
    <>
      <DocsPageHeader
        title="Claude Code"
        lead="Claude Code terhubung ke routerKu lewat endpoint Anthropic Messages."
        checked="13 Des 2026"
      />
      <Callout kind="untested">
        <p>Konfigurasi ini diambil dari dashboard dan belum diuji end-to-end dengan key routerKu.</p>
      </Callout>

      <H2 id="pasang">Pasang Claude Code</H2>
      <CodeBlock title="Terminal" code="npm install -g @anthropic-ai/claude-code" />

      <H2 id="sementara">Coba di terminal (sesi ini saja)</H2>
      <CodeBlock
        title="Terminal"
        code={`export ANTHROPIC_BASE_URL="${API_BASE_ANTHROPIC}"
export ANTHROPIC_AUTH_TOKEN="$ROUTERKU_API_KEY"
export ANTHROPIC_MODEL="${main}"
export ANTHROPIC_DEFAULT_OPUS_MODEL="${main}"
export ANTHROPIC_DEFAULT_SONNET_MODEL="${main}"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="${fast}"
claude`}
      />
      <Callout title="Base URL tanpa /v1">
        <p>
          Claude Code menambahkan <code>/v1/messages</code> sendiri. Isi <code>ANTHROPIC_BASE_URL</code> dengan <code>{API_BASE_ANTHROPIC}</code>.
        </p>
      </Callout>

      <H2 id="permanen">Simpan permanen</H2>
      <p>
        Tambahkan ke <code>~/.claude/settings.json</code>. File JSON tidak membaca variabel lingkungan, jadi ganti teks{' '}
        <code>&lt;ROUTERKU_API_KEY&gt;</code> dengan key kamu dan jangan commit file ini.
      </p>
      <CodeBlock
        title="~/.claude/settings.json"
        code={JSON.stringify(
          {
            env: {
              ANTHROPIC_BASE_URL: API_BASE_ANTHROPIC,
              ANTHROPIC_AUTH_TOKEN: '<ROUTERKU_API_KEY>',
              ANTHROPIC_MODEL: main,
              ANTHROPIC_DEFAULT_OPUS_MODEL: main,
              ANTHROPIC_DEFAULT_SONNET_MODEL: main,
              ANTHROPIC_DEFAULT_HAIKU_MODEL: fast,
            },
          },
          null,
          2,
        )}
      />

      <H2 id="variabel">Variabel</H2>
      <ParamTable
        label="Variabel lingkungan"
        params={[
          { name: 'ANTHROPIC_BASE_URL', required: true, children: <code>{API_BASE_ANTHROPIC}</code> },
          { name: 'ANTHROPIC_AUTH_TOKEN', required: true, children: 'API key routerKu.' },
          { name: 'ANTHROPIC_MODEL', children: 'Model utama. Model ID dari katalog, tidak harus Claude.' },
          { name: 'ANTHROPIC_DEFAULT_HAIKU_MODEL', children: 'Model cepat untuk tugas ringan di latar belakang.' },
        ]}
      />

      <H2 id="cek">Cek koneksi</H2>
      <p>
        Di dalam Claude Code, jalankan <code>/status</code> untuk memastikan base URL dan model sudah benar.
      </p>
    </>
  )
}
