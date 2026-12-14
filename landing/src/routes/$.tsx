import { createFileRoute, notFound } from '@tanstack/react-router'
import NotFound from '#/components/routerku/docs/NotFound'
import { DOCS_STATIC_DATA, DOCS_STYLESHEETS } from '#/components/routerku/docs/docsMeta'

// Penampung semua URL yang tidak cocok dengan rute lain. Loader melempar notFound() supaya status HTTP 404,
// dan head() di sini memberi judul serta noindex di <head> (komponen 404 bawaan router tidak punya head sendiri).
export const Route = createFileRoute('/$')({
  loader: () => {
    throw notFound()
  },
  head: () => ({
    meta: [{ title: 'Halaman tidak ditemukan | Kukerjain Router' }, { name: 'robots', content: 'noindex' }],
    links: DOCS_STYLESHEETS,
  }),
  staticData: DOCS_STATIC_DATA,
  notFoundComponent: NotFound,
  component: NotFound,
})
