import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsCards, DocsTable } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'

const PATH = '/docs/integrations'
const TITLE = 'Integrasi'
const DESC = 'Pasang KukerKey di Claude Code, OpenAI SDK, dan tool lain: protokol yang dipakai tiap tool dan base URL yang harus diisi.'

export const Route = createFileRoute('/docs/integrations/')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  component: Page,
})

function Page() {
  return (
    <>
      <DocsPageHeader title="Integrasi" lead="Tool yang bisa memakai base URL kustom bisa memakai KukerKey. Pilih panduan sesuai tool kamu." checked="13 Des 2026" />
      <DocsCards
        cards={[
          { href: '/docs/integrations/claude-code', title: 'Claude Code', desc: 'Agent coding di terminal, lewat endpoint Anthropic Messages.' },
          { href: '/docs/integrations/openai-sdk', title: 'OpenAI SDK', desc: 'Python dan JavaScript/TypeScript, cukup ganti base URL dan key.' },
          { href: '/docs/integrations/anthropic-sdk', title: 'Anthropic SDK', desc: 'Python dan TypeScript, base URL tanpa /v1.' },
          { href: '/docs/integrations/codex-cli', title: 'Codex CLI', desc: 'Agent coding di terminal dari OpenAI, lewat endpoint Responses.' },
          { href: '/docs/integrations/opencode', title: 'OpenCode', desc: 'Agent coding di terminal, sebagai provider OpenAI-compatible.' },
          { href: '/docs/integrations/cursor', title: 'Cursor', desc: 'Editor AI, lewat override OpenAI Base URL.' },
          { href: '/docs/integrations/cline', title: 'Cline, Roo & Kilo', desc: 'Ekstensi agent VS Code dengan provider OpenAI Compatible.' },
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
      <p>Tool lain yang mendukung provider OpenAI-compatible biasanya cukup diisi base URL, API key, dan Model ID.</p>
    </>
  )
}
