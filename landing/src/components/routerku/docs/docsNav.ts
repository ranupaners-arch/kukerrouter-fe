/**
 * Satu-satunya sumber navigasi docs: sidebar, breadcrumb, prev/next, dan sitemap membaca file ini.
 * Item `ready: false` = halaman belum dibuat; tidak tampil di mana pun sampai flag-nya diubah jadi true
 * (supaya tidak ada tautan mati). Struktur mengikuti PRD §7.3.1.
 */
export type NavIcon =
  | 'book'
  | 'rocket'
  | 'cube'
  | 'lock'
  | 'key'
  | 'terminal'
  | 'plug'
  | 'code'
  | 'stream'
  | 'warning'
  | 'wallet'
  | 'shield'
  | 'gauge'
  | 'database'
  | 'list'
  | 'tag'

export type NavItem = {
  title: string
  href: string
  icon: NavIcon
  /** false = halaman belum ada, disembunyikan dari sidebar/prev-next/sitemap. */
  ready: boolean
}

export type NavGroup = { title: string; items: NavItem[] }

export const DOCS_NAV: NavGroup[] = [
  {
    title: 'Mulai',
    items: [
      { title: 'Dasar API', href: '/docs', icon: 'book', ready: true },
      { title: 'Quickstart', href: '/docs/quickstart', icon: 'rocket', ready: true },
      { title: 'Model & Model ID', href: '/docs/models', icon: 'cube', ready: true },
      { title: 'Autentikasi', href: '/docs/authentication', icon: 'lock', ready: true },
      { title: 'API key', href: '/docs/api-keys', icon: 'key', ready: true },
    ],
  },
  {
    title: 'Setup per aplikasi',
    items: [
      { title: 'Semua integrasi', href: '/docs/integrations', icon: 'plug', ready: true },
      { title: 'Claude Code', href: '/docs/integrations/claude-code', icon: 'terminal', ready: true },
      { title: 'OpenAI SDK', href: '/docs/integrations/openai-sdk', icon: 'plug', ready: true },
      { title: 'Codex CLI', href: '/docs/integrations/codex-cli', icon: 'terminal', ready: true },
      { title: 'OpenCode', href: '/docs/integrations/opencode', icon: 'terminal', ready: true },
      { title: 'Cursor', href: '/docs/integrations/cursor', icon: 'plug', ready: true },
      { title: 'Cline, Roo & Kilo', href: '/docs/integrations/cline', icon: 'plug', ready: true },
      { title: 'Anthropic SDK', href: '/docs/integrations/anthropic-sdk', icon: 'plug', ready: true },
    ],
  },
  {
    title: 'Referensi API',
    items: [
      { title: 'Gambaran API', href: '/docs/api', icon: 'code', ready: true },
      { title: 'Chat Completions', href: '/docs/api/chat-completions', icon: 'code', ready: true },
      { title: 'Messages', href: '/docs/api/messages', icon: 'code', ready: true },
      { title: 'Models', href: '/docs/api/models', icon: 'list', ready: true },
      { title: 'Streaming', href: '/docs/guides/streaming', icon: 'stream', ready: true },
      { title: 'Error', href: '/docs/errors', icon: 'warning', ready: true },
      { title: 'Responses', href: '/docs/api/responses', icon: 'code', ready: false },
      { title: 'Embeddings', href: '/docs/api/embeddings', icon: 'code', ready: true },
      { title: 'Decisions', href: '/docs/api/decisions', icon: 'code', ready: true },
    ],
  },
  {
    title: 'Pemakaian & tagihan',
    items: [
      { title: 'Saldo & top-up', href: '/docs/billing', icon: 'wallet', ready: true },
      { title: 'ZDR', href: '/docs/guides/zdr', icon: 'shield', ready: true },
      { title: 'Batas laju', href: '/docs/rate-limits', icon: 'gauge', ready: true },
      { title: 'Prompt caching', href: '/docs/guides/caching', icon: 'database', ready: true },
      { title: 'Konteks panjang & off-peak', href: '/docs/guides/long-context-offpeak', icon: 'database', ready: true },
    ],
  },
  {
    title: 'Model',
    items: [
      { title: 'Katalog model', href: '/models', icon: 'list', ready: true },
      { title: 'Harga', href: '/pricing', icon: 'tag', ready: true },
    ],
  },
]

export const SITE = 'https://router.kukerjain.dev'

/** Grup yang masih punya item siap tayang. */
export const publishedGroups = (): NavGroup[] =>
  DOCS_NAV.map((g) => ({ ...g, items: g.items.filter((i) => i.ready) })).filter((g) => g.items.length > 0)

/** Halaman di dalam layout docs (awalan /docs), berurutan; dasar prev/next dan sitemap docs. */
export const docsPages = (): NavItem[] =>
  publishedGroups()
    .flatMap((g) => g.items)
    .filter((i) => i.href === '/docs' || i.href.startsWith('/docs/'))

export const normalizePath = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

export function findNav(pathname: string): { item: NavItem; group: NavGroup } | null {
  const path = normalizePath(pathname)
  for (const g of DOCS_NAV) {
    const item = g.items.find((i) => i.ready && i.href === path)
    if (item) return { item, group: g }
  }
  return null
}

export function prevNext(pathname: string): { prev: NavItem | null; next: NavItem | null } {
  const pages = docsPages()
  const i = pages.findIndex((p) => p.href === normalizePath(pathname))
  if (i < 0) return { prev: null, next: null }
  return { prev: pages[i - 1] ?? null, next: pages[i + 1] ?? null }
}

/** Rute statis non-docs yang masuk sitemap. */
export const STATIC_SITEMAP_PATHS = ['/', '/pricing', '/models', '/cara-kerja', '/faq', '/kontak', '/status']

/** Tujuan tautan "daftar model" dari halaman docs. */
export const CATALOG_HREF = '/models'
