import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock, CodeTabs } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { API_BASE, chatSnippet, streamSnippet } from '#/components/routerku/docs/snippets'

const PATH = '/docs/integrations/openai-sdk'
const TITLE = 'OpenAI SDK'
const DESC = 'Pakai routerKu dengan OpenAI SDK resmi untuk Python dan JavaScript/TypeScript: ganti base URL dan API key, lalu panggil chat, streaming, dan embeddings.'

export const Route = createFileRoute('/docs/integrations/openai-sdk')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  const emb = JSON.stringify(f.examples.embedding)
  return (
    <>
      <DocsPageHeader title="OpenAI SDK" lead="SDK resmi OpenAI bisa dipakai langsung. Ganti base URL dan API key, sisanya sama." checked="13 Des 2026" />

      <H2 id="pasang">Pasang SDK</H2>
      <CodeBlock title="Terminal" code={`pip install openai\n# atau\nnpm install openai`} />

      <H2 id="chat">Chat</H2>
      <CodeTabs tabs={chatSnippet(f.examples.chat).filter((t) => t.lang !== 'curl')} />

      <H2 id="streaming">Streaming</H2>
      <CodeTabs tabs={streamSnippet(f.examples.chat).filter((t) => t.lang !== 'curl')} />

      <H2 id="embeddings">Embeddings</H2>
      <p>Hanya model embedding yang dilayani di sini ({f.embeddingIds.map((id) => id).join(', ')}).</p>
      <CodeTabs
        tabs={[
          {
            lang: 'python',
            code: `import os
from openai import OpenAI

client = OpenAI(base_url="${API_BASE}", api_key=os.environ["ROUTERKU_API_KEY"])
res = client.embeddings.create(model=${emb}, input=["halo", "dunia"])
print(len(res.data[0].embedding))`,
          },
          {
            lang: 'ts',
            code: `import OpenAI from "openai";

const client = new OpenAI({ baseURL: "${API_BASE}", apiKey: process.env.ROUTERKU_API_KEY });
const res = await client.embeddings.create({ model: ${emb}, input: ["halo", "dunia"] });
console.log(res.data[0].embedding.length);`,
          },
        ]}
      />
      <Callout kind="untested">
        <p>Contoh di halaman ini belum dijalankan dengan key routerKu.</p>
      </Callout>
    </>
  )
}
