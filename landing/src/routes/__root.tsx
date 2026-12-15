import { HeadContent, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import '#/styles/kukerjain.css'
import { DOCS_STATIC_DATA } from '#/components/routerku/docs/docsMeta' // tema terang untuk rute tanpa staticData (404)
import { THEME_BOOT_SCRIPT } from '#/components/routerku/theme'

// Landasan clone clerk.com: CSS + aset di public/clerk (hasil capture DOM)
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Kukerjain Router (KukerKey) | Satu API Key untuk 70+ Model AI' },
      {
        name: 'description',
        content:
          'Satu API key untuk 70+ model AI (GPT, Claude, Gemini, DeepSeek, dan lainnya) lewat satu endpoint standar OpenAI. Bayar pakai Rupiah via QRIS, tanpa kartu kredit.',
      },
      { name: 'theme-color', content: '#131316' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Kukerjain Router' },
      { property: 'og:locale', content: 'id_ID' },
      { property: 'og:url', content: 'https://router.kukerjain.dev/' },
      { property: 'og:title', content: 'Kukerjain Router (KukerKey) | Satu API Key untuk 70+ Model AI' },
      {
        property: 'og:description',
        content: 'Satu endpoint standar OpenAI untuk 70+ model AI. Top-up pakai QRIS dalam Rupiah, tanpa kartu kredit.',
      },
      { property: 'og:image', content: 'https://router.kukerjain.dev/og.png' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'KukerKey: satu API key untuk 70+ model AI' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Kukerjain Router (KukerKey) | Satu API Key untuk 70+ Model AI' },
      {
        name: 'twitter:description',
        content: 'Satu endpoint standar OpenAI untuk 70+ model AI. Top-up pakai QRIS dalam Rupiah, tanpa kartu kredit.',
      },
      { name: 'twitter:image', content: 'https://router.kukerjain.dev/og.png' },
    ],
    links: [
      // Preload Suisse Regular (400) dan Medium (500) supaya teks tidak "lompat" dari font cadangan saat refresh
      { rel: 'preload', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous', href: '/clerk/assets/SuisseIntl_Regular-sp0z_z2ccbdvksh-8f5d92643303.woff2' },
      { rel: 'preload', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous', href: '/clerk/assets/SuisseIntl_Medium-sp3034-r-4niicv-504fc9ffd0ed.woff2' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'icon', href: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
    ],
  }),
  shellComponent: RootDocument,
})

type PageTheme = { htmlClass?: string; htmlStyle?: string; bodyClass?: string }

// "a:b;c:d" -> objek style React (custom property tetap apa adanya)
function toStyle(s = ''): Record<string, string> {
  const o: Record<string, string> = {}
  for (const d of s.split(';')) {
    const i = d.indexOf(':')
    if (i < 0) continue
    let k = d.slice(0, i).trim()
    if (!k) continue
    if (!k.startsWith('--')) k = k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())
    o[k] = d.slice(i + 1).trim()
  }
  return o
}

function RootDocument({ children }: { children: React.ReactNode }) {
  // tema per halaman (light/dark/neutral) disimpan di staticData tiap route
  const theme = useRouterState({
    select: (s) => {
      const d = (s.matches[s.matches.length - 1]?.staticData ?? {}) as PageTheme
      return d.htmlClass ? d : (DOCS_STATIC_DATA as PageTheme)
    },
  })
  return (
    <html lang="id" className={theme.htmlClass} style={toStyle(theme.htmlStyle)} suppressHydrationWarning>
      <head>
        {/* pasang tema docs (terang/gelap/sistem) sebelum halaman tampil supaya tidak berkedip */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <HeadContent />
        {/* varian markup desktop vs mobile (hasil capture 1440 dan 390) */}
        <style>{'.ck-d{display:contents}.ck-m{display:none}@media (max-width:767.98px){.ck-d{display:none}.ck-m{display:contents}}'}</style>
      </head>
      <body
        className={theme.bodyClass}
        style={{ ['--scrollbar-offset' as string]: 'calc(var(--root-pr, 0px) + var(--removed-body-scroll-bar-size, 0px))' }}
      >
        {children}
        <Scripts />
      </body>
    </html>
  )
}
