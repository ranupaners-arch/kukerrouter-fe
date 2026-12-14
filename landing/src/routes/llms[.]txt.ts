import { createFileRoute } from '@tanstack/react-router'
import { DOCS_NAV, SITE } from '#/components/routerku/docs/docsNav'

// llms.txt: ringkasan situs untuk agent/AI, dibangun dari docsNav (hanya halaman yang tayang).
export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: () => {
        const lines = [
          '# KukerKey',
          '',
          '> Satu API key untuk banyak model AI lewat endpoint berformat OpenAI (https://api.kukerjain.dev/v1) dan Anthropic (https://api.kukerjain.dev). Saldo dalam Rupiah, top-up lewat QRIS.',
          '',
          ...DOCS_NAV.flatMap((g) => {
            const items = g.items.filter((i) => i.ready)
            return items.length ? [`## ${g.title}`, '', ...items.map((i) => `- [${i.title}](${SITE}${i.href})`), ''] : []
          }),
          '## Lainnya',
          '',
          `- [Cara kerja](${SITE}/cara-kerja)`,
          `- [FAQ](${SITE}/faq)`,
          `- [Kontak](${SITE}/kontak)`,
          `- [Daftar model (JSON, publik)](https://api.kukerjain.dev/v1/models)`,
          '',
        ]
        return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300' } })
      },
    },
  },
})
