import { createFileRoute } from '@tanstack/react-router'
import { formatTokens } from '#/components/routerku/models/catalogView'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsTable } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'

const PATH = '/docs/rate-limits'
const TITLE = 'Batas laju'
const DESC = 'Batas laju di routerKu: batas per model dari katalog live dan batas per API key yang bisa kamu atur sendiri.'

export const Route = createFileRoute('/docs/rate-limits')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  const n = (v: number | null) => (v === null ? '—' : formatTokens(v))
  return (
    <>
      <DocsPageHeader title="Batas laju" lead="Ada dua lapis batas: batas khusus sebagian model, dan batas per API key yang kamu atur sendiri." checked="13 Des 2026" />

      <H2 id="per-model">Batas per model</H2>
      <p>
        {f.limited} dari {f.total} model punya batas khusus. Sisanya tidak punya batas khusus model. Angkanya ada di field <code>limits</code> pada{' '}
        <a href="/docs/api/models">GET /v1/models</a> dan di halaman detail tiap model.
      </p>
      {f.limitGroups.length ? (
        <DocsTable
          head={['Request per menit', 'Token per menit', 'Request paralel', 'Jumlah model']}
          rows={f.limitGroups.map((g) => [n(g.rpm), n(g.tpm), n(g.parallel), `${g.count}${g.free ? ` (${g.free} gratis)` : ''}`])}
        />
      ) : null}

      <H2 id="per-key">Batas per API key</H2>
      <p>
        Di pengaturan <a href="/docs/api-keys">API key</a>, kamu bisa mengatur <strong>Request per menit</strong> dan <strong>Request paralel</strong> untuk tiap key.
        Batas akun untuk semua key tetap berlaku.
      </p>

      <H2 id="429">Kalau terkena batas</H2>
      <p>
        Request yang melewati batas ditolak dengan status 429. Ulang dengan jeda yang makin panjang. Kode lain ada di <a href="/docs/errors">Error</a>.
      </p>
      <Callout kind="untested">
        <p>Respons 429 dan header <code>Retry-After</code> belum diuji di routerKu.</p>
      </Callout>
    </>
  )
}
