import { createFileRoute, notFound } from '@tanstack/react-router'
import ModelDetailView from '#/components/routerku/models/ModelDetailView'
import ModelsShell from '#/components/routerku/models/ModelsShell'
import { getModelDetail } from '#/components/routerku/models/modelDetail'
import { modelHref, modelIdFromSplat } from '#/components/routerku/models/modelHref'
import { modelsHead } from '#/components/routerku/models/modelsMeta'
import { providerName } from '#/components/routerku/models/providerNames'
import { formatContext } from '#/components/routerku/models/catalogView'
import { formatRpPrice } from '#/components/routerku/pricing/formatPrice'
import { DOCS_STATIC_DATA } from '#/components/routerku/docs/docsMeta'

// /models/<id>: id boleh berisi "/" dan ":" (splat). Id yang tidak ada di katalog live memberi 404.
export const Route = createFileRoute('/models/$')({
  loader: async ({ params }) => {
    const id = modelIdFromSplat(params._splat ?? '')
    if (!id) throw notFound()
    const data = await getModelDetail({ data: id })
    if (!data) throw notFound()
    return data
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: 'Model tidak ditemukan | Kukerjain Router' }, { name: 'robots', content: 'noindex' }] }
    const m = loaderData.model
    const price = m.free ? 'Gratis.' : `Harga ${formatRpPrice(m.inRp)} input · ${formatRpPrice(m.outRp)} output per 1 juta token.`
    const ctx = m.contextLength ? `: konteks ${formatContext(m.contextLength)} token` : ''
    const who = m.ownedBy ? ` dari ${providerName(m.ownedBy)}` : ''
    return modelsHead({
      path: modelHref(m.id),
      title: `${m.name}${m.name !== m.id ? ` (${m.id})` : ''} · Harga & Spesifikasi | Kukerjain Router`,
      description: `${m.name}${who} di KukerKey${ctx}. ${price}`,
      crumbs: [
        ['Beranda', '/'],
        ['Katalog model', '/models'],
        [m.name, modelHref(m.id)],
      ],
    })
  },
  staticData: DOCS_STATIC_DATA,
  component: ModelPage,
})

function ModelPage() {
  const data = Route.useLoaderData()
  return (
    <ModelsShell>
      <ModelDetailView data={data} />
    </ModelsShell>
  )
}
