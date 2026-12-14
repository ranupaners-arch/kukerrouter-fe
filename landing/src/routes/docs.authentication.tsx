import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import ParamTable from '#/components/routerku/docs/ParamTable'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { API_BASE, API_BASE_ANTHROPIC } from '#/components/routerku/docs/snippets'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'

const PATH = '/docs/authentication'
const TITLE = 'Autentikasi'
const DESC = 'Cara mengirim API key KukerKey di setiap request: header Authorization Bearer untuk format OpenAI, x-api-key untuk format Anthropic.'

export const Route = createFileRoute('/docs/authentication')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="Autentikasi" lead="Setiap request ke /v1 membawa API key. Hanya GET /v1/models yang bisa dipanggil tanpa key." checked="13 Des 2026" />

      <H2 id="header">Header yang diterima</H2>
      <ParamTable
        label="Header autentikasi"
        params={[
          { name: 'Authorization', type: 'Bearer <key>', header: true, children: <>Untuk endpoint format OpenAI, mis. <code>/v1/chat/completions</code>.</> },
          { name: 'x-api-key', type: '<key>', header: true, children: <>Untuk endpoint format Anthropic (<code>/v1/messages</code>), dipakai Anthropic SDK dan Claude Code.</> },
        ]}
      />
      <CodeBlock
        title="Terminal"
        code={`# format OpenAI
curl ${API_BASE}/models -H "Authorization: Bearer $KUKERKEY_API_KEY"

# format Anthropic (base URL tanpa /v1, path ditambah sendiri)
curl ${API_BASE_ANTHROPIC}/v1/messages \\
  -H "x-api-key: $KUKERKEY_API_KEY" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{"model": "${f.examples.claudeFast}", "max_tokens": 256, "messages": [{"role": "user", "content": "Halo"}]}'`}
      />

      <H2 id="tanpa-key">Request tanpa key</H2>
      <p>Request tanpa key atau dengan key yang salah ditolak dengan status 401. Contoh respons ini diambil dari API KukerKey:</p>
      <CodeBlock title="response · 401" code={`{"error":{"code":401,"message":"missing or malformed API key","type":"authentication_error"}}`} />

      <H2 id="keamanan">Menjaga key tetap aman</H2>
      <Callout kind="warning" title="Jangan taruh key di frontend">
        <p>
          Endpoint <code>/v1</code> bisa dipanggil dari browser, tapi key yang ada di kode browser atau aplikasi mobile bisa dibaca siapa saja.
          Panggil API dari server kamu sendiri.
        </p>
      </Callout>
      <ul>
        <li>
          Simpan key di variabel lingkungan seperti <code>KUKERKEY_API_KEY</code>, jangan di source code.
        </li>
        <li>Key lengkap hanya ditampilkan sekali saat dibuat. Kalau hilang, buat ulang lewat Regenerate.</li>
        <li>Buat satu key per aplikasi atau environment, supaya satu key bisa dicabut tanpa mengganggu yang lain.</li>
        <li>
          Kalau key bocor, cabut segera di menu <strong>API Keys</strong>. Key lain tetap berfungsi.
        </li>
      </ul>
      <p>
        Pembatasan per key (kredit, model, IP, kedaluwarsa) dijelaskan di <a href="/docs/api-keys">API key</a>.
      </p>
    </>
  )
}
