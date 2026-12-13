import { createFileRoute } from '@tanstack/react-router'
import { SITE, STATIC_SITEMAP_PATHS, docsPages } from '#/components/routerku/docs/docsNav'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Sitemap dari docsNav (hanya halaman ready) + rute statis. Halaman model ditambah di fase katalog.
export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const paths = [...STATIC_SITEMAP_PATHS, ...docsPages().map((p) => p.href)]
        const urls = [...new Set(paths)].map((p) => `  <url><loc>${esc(SITE + (p === '/' ? '/' : p))}</loc></url>`)
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
        return new Response(xml, {
          headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300' },
        })
      },
    },
  },
})
