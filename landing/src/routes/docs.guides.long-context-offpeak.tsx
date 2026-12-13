import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DocsTable } from '#/components/routerku/docs/Prose'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'
import { modelHref } from '#/components/routerku/models/modelHref'
import { formatThreshold } from '#/components/routerku/pricing/formatPrice'

const PATH = '/docs/guides/long-context-offpeak'
const TITLE = 'Konteks panjang & off-peak'
const DESC = 'Model routerKu dengan harga berbeda untuk prompt sangat panjang, dan model dengan harga off-peak beserta jadwalnya dalam WIB dan UTC.'

export const Route = createFileRoute('/docs/guides/long-context-offpeak')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="Konteks panjang & off-peak" lead="Sebagian model punya harga kedua: untuk prompt yang sangat panjang, atau untuk jam di luar jam sibuk." checked="13 Des 2026" />

      <H2 id="konteks-panjang">Harga konteks panjang</H2>
      <p>
        Kalau prompt melewati ambang token tertentu, seluruh request ditagih dengan harga konteks panjang model itu. Saat ini {f.long} model
        punya harga ini:
      </p>
      {f.longModels.length ? (
        <DocsTable
          head={['Model', 'Berlaku di atas']}
          rows={f.longModels.map((m) => [
            <a key={m.id} href={modelHref(m.id)}>
              <code>{m.id}</code>
            </a>,
            `${formatThreshold(m.threshold)} token`,
          ])}
        />
      ) : null}
      <Callout kind="untested">
        <p>Cara ambang dihitung (seluruh request atau hanya bagian di atas ambang) belum diuji di routerKu.</p>
      </Callout>

      <H2 id="off-peak">Harga off-peak</H2>
      <p>Di jam off-peak, model berikut memakai harga yang lebih rendah. Jadwal ditampilkan dalam WIB (UTC+7) dan UTC.</p>
      {f.offpeakModels.map((m) => (
        <div key={m.id}>
          <h3 className="rk-dc-h3" id={'offpeak-' + m.id.replace(/[^a-z0-9]+/gi, '-')}>
            <a href={modelHref(m.id)}>{m.id}</a>
          </h3>
          <DocsTable
            head={['WIB', 'UTC']}
            rows={[
              [m.wib.map((l) => <div key={l}>{l}</div>), m.utc.map((l) => <div key={l}>{l}</div>)],
            ]}
          />
        </div>
      ))}
      <p>
        Harga off-peak tiap model ada di halaman detail modelnya.
      </p>
    </>
  )
}
