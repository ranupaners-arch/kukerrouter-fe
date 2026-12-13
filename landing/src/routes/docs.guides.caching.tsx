import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import Callout from '#/components/routerku/docs/Callout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'
import { getDocsFacts } from '#/components/routerku/docs/docsFacts'

const PATH = '/docs/guides/caching'
const TITLE = 'Prompt caching'
const DESC = 'Arti harga cache read di routerKu, cara menyusun prompt supaya bagian yang berulang bisa dibaca dari cache, dan model yang punya harga cache.'

export const Route = createFileRoute('/docs/guides/caching')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  loader: () => getDocsFacts(),
  component: Page,
})

function Page() {
  const f = Route.useLoaderData()
  return (
    <>
      <DocsPageHeader title="Prompt caching" lead="Token input yang dibaca dari cache punya harga sendiri, terpisah dari input biasa." checked="13 Des 2026" />

      <H2 id="arti">Apa itu cache read</H2>
      <p>
        Kalau awal prompt sama dengan request sebelumnya, provider bisa membaca bagian itu dari cache. Token tersebut ditagih dengan harga{' '}
        <strong>cache read</strong>, bukan harga input biasa. Saat ini {f.cache} model punya harga cache read. Angkanya per model ada di{' '}
        <a href="/pricing">Harga</a> dan di <a href="/models">katalog model</a>.
      </p>

      <H2 id="susun">Menyusun prompt</H2>
      <ul>
        <li>Taruh bagian yang tetap (system prompt, instruksi, dokumen acuan, definisi tool) di awal.</li>
        <li>Taruh bagian yang berubah (pertanyaan user, data terbaru) di akhir.</li>
        <li>Jangan menyisipkan nilai yang selalu berubah, seperti waktu saat ini, di awal prompt.</li>
      </ul>
      <Callout kind="untested">
        <p>
          Kapan cache terpakai ditentukan provider masing-masing model. Perilakunya belum diuji di routerKu, jadi pantau biaya per request di menu{' '}
          <strong>Usage</strong> dashboard.
        </p>
      </Callout>
    </>
  )
}
