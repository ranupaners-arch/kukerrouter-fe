import { createFileRoute, useNavigate } from '@tanstack/react-router'
import ModelCatalog from '#/components/routerku/models/ModelCatalog'
import ModelsShell from '#/components/routerku/models/ModelsShell'
import { getModelCatalog } from '#/components/routerku/models/catalogData'
import { parseSearch, type CatalogSearch } from '#/components/routerku/models/catalogView'
import { modelsHead } from '#/components/routerku/models/modelsMeta'
import { DOCS_STATIC_DATA } from '#/components/routerku/docs/docsMeta'

export const Route = createFileRoute('/models/')({
  validateSearch: (raw: Record<string, unknown>): CatalogSearch => parseSearch(raw),
  loader: () => getModelCatalog(),
  head: ({ loaderData }) =>
    modelsHead({
      path: '/models',
      title: 'Katalog Model | Kukerjain Router',
      description: `${loaderData?.models.length ?? 'Semua'} model AI di KukerKey dengan harga Rupiah per 1 juta token, panjang konteks, dan kemampuan: chat, embedding, dan decision.`,
      crumbs: [
        ['Beranda', '/'],
        ['Katalog model', '/models'],
      ],
    }),
  staticData: DOCS_STATIC_DATA,
  component: ModelsPage,
})

function ModelsPage() {
  const catalog = Route.useLoaderData()
  const search = Route.useSearch()
  const navigate = useNavigate({ from: '/models/' })
  return (
    <ModelsShell>
      <ModelCatalog
        models={catalog.models}
        live={catalog.live}
        snapshotDate={catalog.snapshotDate}
        search={search}
        onSearch={(next) => navigate({ search: next, replace: true, resetScroll: false })}
      />
    </ModelsShell>
  )
}
