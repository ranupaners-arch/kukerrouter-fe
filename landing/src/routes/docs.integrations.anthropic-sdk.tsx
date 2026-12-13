import { createFileRoute } from '@tanstack/react-router'
import { API_BASE_ANTHROPIC, messagesSnippet } from '#/components/routerku/docs/snippets'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock, CodeTabs } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'

const PATH = '/docs/integrations/anthropic-sdk'
const TITLE = 'Anthropic SDK'
const DESC = 'Pakai routerKu dengan Anthropic SDK untuk Python dan TypeScript: base URL tanpa /v1, messages.create, dan count_tokens.'

export const Route = createFileRoute('/docs/integrations/anthropic-sdk')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})


function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="Anthropic SDK" lead="Anthropic SDK resmi bisa dipakai dengan mengganti base URL dan API key." checked="13 Des 2026" />
      <Callout title="Base URL tanpa /v1">
        <p>
          Isi <code>base_url</code> dengan <code>{API_BASE_ANTHROPIC}</code>. SDK menambahkan <code>/v1/messages</code> sendiri.
        </p>
      </Callout>
      <H2 id="pasang">Pasang</H2>
      <CodeBlock title="Terminal" code={`pip install anthropic\n# atau\nnpm install @anthropic-ai/sdk`} />
      <H2 id="pesan">Kirim pesan</H2>
      <CodeTabs tabs={messagesSnippet(f.examples.claudeFast).filter((t) => t.lang !== 'curl')} />
      <H2 id="count-tokens">Hitung token</H2>
      <CodeBlock
        title="Python"
        code={`res = client.messages.count_tokens(model=${JSON.stringify(f.examples.claudeFast)}, messages=[{"role": "user", "content": "Halo"}])
print(res.input_tokens)`}
      />
      <p>
        Detail parameter ada di <a href="/docs/api/messages">Messages</a>.
      </p>
      <Callout kind="untested">
        <p>Contoh di halaman ini belum dijalankan dengan key routerKu.</p>
      </Callout>
    </>
  )
}
