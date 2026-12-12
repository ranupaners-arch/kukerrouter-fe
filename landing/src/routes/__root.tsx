import { HeadContent, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'

// Landasan clone clerk.com: CSS + aset di public/clerk (hasil capture DOM)
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Clerk clone — landasan Kukerjain API' },
    ],
    links: [
      { rel: 'icon', href: 'https://kukerjain.dev/icon.png' },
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
    select: (s) => (s.matches[s.matches.length - 1]?.staticData ?? {}) as PageTheme,
  })
  return (
    <html lang="en" className={theme.htmlClass} style={toStyle(theme.htmlStyle)} suppressHydrationWarning>
      <head>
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
