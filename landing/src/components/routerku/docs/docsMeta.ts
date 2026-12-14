import { SITE, findNav } from './docsNav'

/** Tema halaman docs: sama dengan home (terang), supaya satu keluarga. Dipakai di staticData tiap rute docs. */
export const DOCS_STATIC_DATA = {
  htmlClass:
    'WpjB7a_variable _0kru0G_variable FMl8Nq_variable bH8fPa_variable h-full scroll-pt-(--root-scroll-pt,4rem) bg-(--root-bg) antialiased [--root-bg:var(--light,var(--color-gray-50))_var(--dark,var(--color-gray-950))] [font-synthesis-weight:none] signed-out neutral rk-kj',
  htmlStyle: '--root-pr:0px',
  bodyClass: 'flex min-h-full flex-col bg-(--root-bg)',
}

/** Stylesheet yang sama dengan home dan /pricing (utilitas dan font), untuk header dan footer bersama. */
export const DOCS_STYLESHEETS = [
  { rel: 'stylesheet', href: '/clerk/css/2hlgekfp619hd-d5286d685377.css' },
  { rel: 'stylesheet', href: '/clerk/css/27ppyhgh8tqcn-ded861c22c91.css' },
  { rel: 'stylesheet', href: '/clerk/css/2ylmq-mj70ubd-8d47df755b6c.css' },
]

/** head() lengkap untuk satu halaman docs: title, description, canonical, og, twitter, JSON-LD BreadcrumbList. */
export function docsHead(path: string, title: string, description: string) {
  const url = SITE + (path === '/' ? '' : path)
  const full = `${title} | Kukerjain Router`
  const hit = findNav(path)
  const crumbs: [string, string][] = [['Beranda', SITE + '/'], ['Docs', SITE + '/docs']]
  if (path !== '/docs') crumbs.push([hit?.item.title ?? title, url])
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  return {
    meta: [
      { title: full },
      { name: 'description', content: description },
      { property: 'og:title', content: full },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { name: 'twitter:title', content: full },
      { name: 'twitter:description', content: description },
    ],
    links: [{ rel: 'canonical', href: url }, ...DOCS_STYLESHEETS],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(ld) }],
  }
}
