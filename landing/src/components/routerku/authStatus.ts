/**
 * Status login dashboard untuk header landing, lewat iframe tersembunyi https://api.kukerjain.dev/auth-bridge.html.
 * Iframe hanya mengirim { type: 'routerku:auth', loggedIn: boolean }; pesan dari origin lain atau berbentuk lain diabaikan.
 * Render server dan sebelum ada pesan valid: dianggap belum login (tombol Masuk/Daftar).
 */
import { useEffect, useSyncExternalStore } from 'react'

export const DASHBOARD_ORIGIN = 'https://api.kukerjain.dev'
export const DASHBOARD_URL = DASHBOARD_ORIGIN + '/quickstart'
const BRIDGE_URL = DASHBOARD_ORIGIN + '/auth-bridge.html'

let loggedIn = false
let frame: HTMLIFrameElement | null = null
let users = 0
const subs = new Set<() => void>()

function onMessage(e: MessageEvent) {
  if (e.origin !== DASHBOARD_ORIGIN) return
  const d = e.data as { type?: unknown; loggedIn?: unknown } | null
  if (!d || d.type !== 'routerku:auth' || typeof d.loggedIn !== 'boolean') return
  if (d.loggedIn === loggedIn) return
  loggedIn = d.loggedIn
  subs.forEach((f) => f())
}

function ask() {
  frame?.contentWindow?.postMessage({ type: 'routerku:auth?' }, DASHBOARD_ORIGIN)
}
function onVisible() {
  if (document.visibilityState === 'visible') ask()
}

function mount() {
  if (users++ > 0) return
  window.addEventListener('message', onMessage)
  document.addEventListener('visibilitychange', onVisible)
  window.addEventListener('focus', ask)
  frame = document.createElement('iframe')
  frame.src = BRIDGE_URL
  frame.hidden = true
  frame.tabIndex = -1
  frame.setAttribute('aria-hidden', 'true')
  frame.title = 'Status login'
  document.body.appendChild(frame)
}

function unmount() {
  if (--users > 0) return
  window.removeEventListener('message', onMessage)
  document.removeEventListener('visibilitychange', onVisible)
  window.removeEventListener('focus', ask)
  frame?.remove()
  frame = null
}

const subscribe = (f: () => void) => {
  subs.add(f)
  return () => subs.delete(f)
}

/** true kalau dashboard melaporkan sudah login. Selalu false saat SSR. */
export function useDashboardLogin(): boolean {
  useEffect(() => {
    mount()
    return unmount
  }, [])
  return useSyncExternalStore(subscribe, () => loggedIn, () => false)
}
