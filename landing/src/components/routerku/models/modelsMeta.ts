import { SITE } from '../docs/docsNav'
import { DOCS_STYLESHEETS } from '../docs/docsMeta'

type Crumb = [string, string]

/** head() untuk halaman model: title, description, canonical absolut, og, twitter, JSON-LD BreadcrumbList. */
export function modelsHead(opts: { path: string; title: string; description: string; crumbs: Crumb[]; noindex?: boolean }) {
  const url = SITE + opts.path
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: opts.crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + item })),
  }
  return {
    meta: [
      { title: opts.title },
      { name: 'description', content: opts.description },
      { property: 'og:title', content: opts.title },
      { property: 'og:description', content: opts.description },
      { property: 'og:url', content: url },
      { name: 'twitter:title', content: opts.title },
      { name: 'twitter:description', content: opts.description },
      ...(opts.noindex ? [{ name: 'robots', content: 'noindex' }] : []),
    ],
    links: [{ rel: 'canonical', href: url }, ...DOCS_STYLESHEETS],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(ld) }],
  }
}
