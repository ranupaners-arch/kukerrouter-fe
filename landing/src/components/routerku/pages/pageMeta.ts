import { SITE } from '../docs/docsNav'
import { DOCS_STYLESHEETS } from '../docs/docsMeta'

/** head() untuk halaman informasi. `ld` = JSON-LD tambahan (mis. FAQPage). */
export function pageHead(path: string, title: string, description: string, ld?: object) {
  const url = SITE + path
  const full = `${title} | Kukerjain Router`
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
    scripts: ld ? [{ type: 'application/ld+json', children: JSON.stringify(ld) }] : [],
  }
}
