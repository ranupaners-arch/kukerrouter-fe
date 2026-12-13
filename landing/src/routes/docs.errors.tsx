import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { CodeBlock } from '#/components/routerku/docs/CodeTabs'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsTable } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'

const PATH = '/docs/errors'
const TITLE = 'Error'
const DESC = 'Kode status error API routerKu, bentuk error format OpenAI dan Anthropic, dan kapan sebaiknya request diulang.'

export const Route = createFileRoute('/docs/errors')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  component: Page,
})

// Daftar kode dan artinya dari dokumentasi dashboard (src/pages/ApiDocs.tsx). Hanya 401 yang sudah dicek langsung.
const ROWS: [string, string, string][] = [
  ['400', 'Request tidak valid, mis. field wajib hilang atau model dipakai di endpoint yang salah.', 'Jangan ulang; perbaiki request.'],
  ['401', 'API key tidak ada, salah, atau sudah dicabut.', 'Jangan ulang; periksa key.'],
  ['402', 'Saldo habis, atau key mencapai batas kreditnya.', 'Jangan ulang; isi saldo atau naikkan batas key.'],
  ['403', 'Key tidak diizinkan memakai model ini.', 'Jangan ulang; ubah model yang diizinkan.'],
  ['404', 'Model tidak dikenal.', 'Jangan ulang; cek Model ID.'],
  ['413', 'Body request terlalu besar.', 'Jangan ulang; perkecil body.'],
  ['429', 'Batas laju terlewati (per key, atau per akun untuk semua key).', 'Ulang dengan jeda yang makin panjang.'],
  ['500', 'Kesalahan di sisi routerKu.', 'Ulang dengan jeda.'],
  ['502', 'Provider model sedang tidak bisa dihubungi.', 'Ulang dengan jeda.'],
]

function Page() {
  return (
    <>
      <DocsPageHeader title="Error" lead="Request yang gagal memberi kode status HTTP dan body JSON yang menjelaskan sebabnya." checked="13 Des 2026" />

      <H2 id="bentuk">Bentuk error</H2>
      <p>Endpoint format OpenAI. Contoh ini respons nyata untuk request tanpa key:</p>
      <CodeBlock title="response · 401" code={`{"error":{"code":401,"message":"missing or malformed API key","type":"authentication_error"}}`} />
      <p>
        Endpoint format Anthropic (<code>/v1/messages</code>):
      </p>
      <CodeBlock title="response · 401" code={`{"error":{"message":"missing or malformed API key","type":"authentication_error"},"type":"error"}`} />

      <H2 id="kode">Kode status</H2>
      <DocsTable head={['Kode', 'Arti', 'Yang dilakukan']} rows={ROWS.map(([c, a, b]) => [<code key={c}>{c}</code>, a, b])} />
      <Callout kind="untested">
        <p>Selain 401, kode di atas berasal dari dokumentasi dashboard dan belum diuji langsung di routerKu.</p>
      </Callout>

      <H2 id="ulang">Mengulang request</H2>
      <p>
        Ulang hanya untuk 429 dan 5xx, dengan jeda yang makin panjang (mis. 1, 2, lalu 4 detik) dan batas jumlah percobaan. Kode 4xx lain tidak
        akan berhasil kalau diulang tanpa perubahan.
      </p>
    </>
  )
}
