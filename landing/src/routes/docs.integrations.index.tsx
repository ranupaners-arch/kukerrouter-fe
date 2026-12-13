import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsCards, DocsTable } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'

const PATH = '/docs/integrations'
const TITLE = 'Integrasi'
const DESC = 'Pasang routerKu di Claude Code, OpenAI SDK, dan tool lain: protokol yang dipakai tiap tool dan base URL yang harus diisi.'

export const Route = createFileRoute('/docs/integrations/')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  component: Page,
})

function Page() {
  return (
    <>
      <DocsPageHeader title="Integrasi" lead="Tool yang bisa memakai base URL kustom bisa memakai routerKu. Pilih panduan sesuai tool kamu." checked="13 Des 2026" />
      <DocsCards
        cards={[
          { href: '/docs/integrations/claude-code', title: 'Claude Code', desc: 'Agent coding di terminal, lewat endpoint Anthropic Messages.' },
          { href: '/docs/integrations/openai-sdk', title: 'OpenAI SDK', desc: 'Python dan JavaScript/TypeScript, cukup ganti base URL dan key.' },
        ]}
      />
      <H2 id="protokol">Protokol per jenis tool</H2>
      <DocsTable
        head={['Tool memakai', 'Base URL', 'Endpoint']}
        rows={[
          ['Format OpenAI (Chat Completions)', <code key="a">https://api.kukerjain.dev/v1</code>, <a key="b" href="/docs/api/chat-completions">Chat Completions</a>],
          ['Format Anthropic (Messages)', <code key="a">https://api.kukerjain.dev</code>, <a key="b" href="/docs/api/messages">Messages</a>],
        ]}
      />
      <p>
        Panduan untuk Codex CLI, OpenCode, Cursor, Cline, dan Anthropic SDK menyusul setelah diuji. Sementara itu, tool OpenAI-compatible
        biasanya cukup diisi base URL, API key, dan Model ID.
      </p>
    </>
  )
}
