// Worker untuk dashboard customer Kukerjain API.
// - Static assets (hasil npm run build, folder dist/) dilayani dari binding ASSETS, fallback SPA ke index.html.
// - Path backend SumoRouter (/v1, /api, /mcp) diteruskan ke origin. Di api.kukerjain.dev, path ini
//   juga dikecualikan lewat route tanpa Worker, jadi kode di sini cuma jaring pengaman.
// - /admin dan /admin/* dijawab 404 (tanpa redirect). Domain ini khusus customer; panel admin dibuka lewat
//   URL bawaan SumoRouter dan tidak pernah lewat sini.
// - /assets/* yang tidak ada di build ini dijawab 404 (bukan SPA fallback), supaya chunk usang tidak dapat HTML.

const BACKEND_PREFIXES = ['/v1', '/api', '/mcp']

/** @param {string} path @param {string} prefix */
const under = (path, prefix) => path === prefix || path.startsWith(prefix + '/')

/** @param {Request} request @param {{ BACKEND_URL: string }} env */
function toBackend(request, env) {
  const url = new URL(request.url)
  const backend = new URL(env.BACKEND_URL)
  // Host yang sama (route di api.kukerjain.dev): subrequest ke zone sendiri langsung ke origin.
  if (url.host === backend.host) return fetch(request)

  // Host lain (preview workers.dev): proxy ke BACKEND_URL, sama seperti cloudflare/proxy.js.
  const target = new URL(url.pathname + url.search, backend)
  const headers = new Headers(request.headers)
  headers.delete('host')
  const ip = request.headers.get('cf-connecting-ip')
  if (ip) {
    headers.set('x-real-ip', ip)
    headers.set('x-forwarded-for', ip)
  }
  headers.set('x-forwarded-host', url.host)
  headers.set('x-forwarded-proto', url.protocol.replace(':', ''))
  return fetch(target, {
    method: request.method,
    headers,
    body: request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body,
    redirect: 'manual',
  })
}

export default {
  /** @param {Request} request @param {{ ASSETS: Fetcher, BACKEND_URL: string }} env */
  async fetch(request, env) {
    const url = new URL(request.url)
    const path = url.pathname

    if (under(path, '/admin')) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } })
    if (BACKEND_PREFIXES.some((p) => under(path, p))) return toBackend(request, env)
    if (request.method !== 'GET' && request.method !== 'HEAD') return toBackend(request, env)

    const asset = await env.ASSETS.fetch(request)
    if (asset.status !== 404) return asset
    if (path.startsWith('/assets/')) return new Response('Not found', { status: 404 })

    // SPA fallback: route client-side (/keys, /usage, ...) dapat index.html.
    return env.ASSETS.fetch(new Request(new URL('/', url), { method: 'GET', headers: request.headers }))
  },
}
