import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { CATALOG_HREF } from '#/components/routerku/docs/docsNav'

const PATH = '/docs/guides/zdr'
const TITLE = 'ZDR (zero data retention)'
const DESC = 'Arti tanda ZDR pada model KukerKey, berapa model yang memilikinya, dan kenapa model gratis tidak termasuk.'

export const Route = createFileRoute('/docs/guides/zdr')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="ZDR" lead="ZDR (zero data retention) berarti provider upstream model tidak menyimpan data request." checked="13 Des 2026" />

      <H2 id="model-zdr">Model mana yang ZDR</H2>
      <p>
        ZDR berlaku per model, tidak untuk semua model. Saat ini {f.zdr} dari {f.total} model bertanda ZDR, mis.{' '}
        {f.zdrSample.slice(0, 4).map((id, i) => (
          <span key={id}>
            {i > 0 ? ', ' : ''}
            <code>{id}</code>
          </span>
        ))}
        .
      </p>
      {f.freeZdr === 0 ? (
        <Callout kind="warning" title="Model gratis tidak ZDR">
          <p>Saat ini tidak ada satu pun dari {f.free} model gratis yang bertanda ZDR. Jangan kirim data sensitif ke model gratis.</p>
        </Callout>
      ) : (
        <Callout kind="warning" title="Tidak semua model gratis ZDR">
          <p>
            Hanya {f.freeZdr} dari {f.free} model gratis yang bertanda ZDR. Cek tanda ZDR sebelum mengirim data sensitif.
          </p>
        </Callout>
      )}

      <H2 id="cek">Cara mengecek</H2>
      <ul>
        <li>
          Di <a href={CATALOG_HREF}>daftar model</a>, pakai filter ZDR.
        </li>
        <li>
          Dari kode, baca field <code>zdr</code> di <a href="/docs/api/models">GET /v1/models</a>. Nilainya <code>true</code> untuk model ZDR.
        </li>
        <li>
          Untuk membatasi satu aplikasi ke model ZDR saja, pakai <strong>Batasi model</strong> di pengaturan <a href="/docs/api-keys">API key</a>.
        </li>
      </ul>
    </>
  )
}
