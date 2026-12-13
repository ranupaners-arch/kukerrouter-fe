import { createFileRoute } from '@tanstack/react-router'
import { SITE, STATIC_SITEMAP_PATHS, docsPages } from '#/components/routerku/docs/docsNav'
import { loadModelCatalog } from '#/components/routerku/models/catalogData'
import { modelHref } from '#/components/routerku/models/modelHref'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Sitemap dari docsNav (hanya halaman ready) + rute statis + satu URL per model live (lastmod = waktu data diambil).
export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const catalog = await loadModelCatalog()
        const lastmod = catalog.fetchedAt.slice(0, 10)
        const paths = [...new Set([...STATIC_SITEMAP_PATHS, ...docsPages().map((p) => p.href)])]
        const urls = [
          ...paths.map((p) => `  <url><loc>${esc(SITE + p)}</loc></url>`),
          ...catalog.models.map((m) => `  <url><loc>${esc(SITE + modelHref(m.id))}</loc><lastmod>${lastmod}</lastmod></url>`),
        ]
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
        return new Response(xml, {
          headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300' },
        })
      },
    },
  },
})
