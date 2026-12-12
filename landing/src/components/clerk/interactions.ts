import { useEffect } from 'react'

// State alternatif tiap halaman di-capture dari clerk.com (public/clerk/states/<slug>.json):
// - panels: HTML panel disclosure/tab dalam keadaan terbuka, key = id panel
// - variants: HTML kontainer seksi untuk tiap opsi radiogroup, key = "<index radiogroup>:<index opsi>"
type States = { panels: Record<string, string>; variants: Record<string, string> }

// ganti panel dengan HTML ter-capture, id tetap milik panel lama (aman untuk varian mobile "m-")
function swapPanel(panel: Element, html: string) {
  const id = panel.id
  const tpl = document.createElement('template')
  tpl.innerHTML = html
  const next = tpl.content.firstElementChild
  if (!next) return
  next.id = id
  panel.replaceWith(next)
}

function containerOf(rg: Element): Element {
  const sec = rg.closest('section')
  if (sec) return sec
  let c: Element = rg
  while (c.parentElement && c.parentElement.tagName !== 'MAIN') c = c.parentElement
  return c
}

export function useClerkInteractions(slug: string) {
  useEffect(() => {
    let states: States | null = null
    let alive = true
    fetch('/clerk/states/' + slug + '.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (alive) states = j
      })
      .catch(() => {})
    const closedCache = new Map<string, string>()

    function onClick(e: MouseEvent) {
      const t = e.target as HTMLElement
      if (t.closest('header')) return

      // tombol copy prompt / copy kode
      const copyBtn = t.closest<HTMLElement>('button')
      if (copyBtn && /copy/i.test(copyBtn.textContent || copyBtn.getAttribute('aria-label') || '')) {
        const block = copyBtn.closest('div')?.parentElement
        const text = block?.querySelector('code, pre, input')?.textContent || block?.textContent || ''
        navigator.clipboard?.writeText(text.trim()).catch(() => {})
      }

      // radiogroup (segmented control / tab radio): ganti isi seksi dengan varian ter-capture
      const opt = t.closest<HTMLElement>('[role=radiogroup] label, [role=radiogroup] [role=radio]')
      if (opt && states) {
        const rg = opt.closest('[role=radiogroup]')!
        // varian mobile (.ck-m) belum punya state ter-capture: biarkan apa adanya
        if (rg.closest('.ck-m')) return
        const groups = Array.from(document.querySelectorAll('main [role=radiogroup]')).filter((g) => !g.closest('.ck-m'))
        const j = groups.indexOf(rg)
        const opts = Array.from(rg.querySelectorAll('label:has(input[type=radio]), [role=radio]'))
        const i = opts.indexOf(opt)
        const html = states.variants[j + ':' + i]
        if (html) {
          e.preventDefault()
          containerOf(rg).innerHTML = html
        }
        return
      }

      // disclosure / accordion / tab dengan aria-controls
      const btn = t.closest<HTMLElement>('button[aria-controls], [role=tab][aria-controls]')
      if (!btn) return
      const id = btn.getAttribute('aria-controls')!
      const panel = document.getElementById(id)
      const isTab = btn.getAttribute('role') === 'tab'
      if (isTab) {
        btn.closest('[role=tablist]')?.querySelectorAll<HTMLElement>('[role=tab]').forEach((tab) => {
          const on = tab === btn
          tab.setAttribute('aria-selected', String(on))
          tab.setAttribute('data-state', on ? 'active' : 'inactive')
          if (on) tab.setAttribute('data-selected', 'true')
          else tab.removeAttribute('data-selected')
          const p = document.getElementById(tab.getAttribute('aria-controls') || '')
          if (p && !on) p.setAttribute('hidden', '')
        })
        const html = states?.panels[id.replace(/^m-/, '')]
        if (panel && html) swapPanel(panel, html)
        else panel?.removeAttribute('hidden')
        return
      }
      const open = btn.getAttribute('aria-expanded') !== 'true'
      btn.setAttribute('aria-expanded', String(open))
      btn.setAttribute('data-state', open ? 'open' : 'closed')
      if (open) btn.setAttribute('data-expanded', 'true')
      else btn.removeAttribute('data-expanded')
      const wrap = btn.closest('[data-rac]')
      if (wrap) {
        if (open) wrap.setAttribute('data-expanded', 'true')
        else wrap.removeAttribute('data-expanded')
      }
      if (!panel) return
      if (open) {
        closedCache.set(id, panel.outerHTML)
        const html = states?.panels[id.replace(/^m-/, '')]
        if (html) swapPanel(panel, html)
        else {
          panel.removeAttribute('hidden')
          panel.setAttribute('data-state', 'open')
        }
      } else {
        const html = closedCache.get(id)
        if (html) panel.outerHTML = html
        else panel.setAttribute('hidden', '')
      }
    }
    // animasi masuk saat scroll: mulai dari style awal (data-clerk-reveal), lalu ke style akhir
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue
          const el = en.target as HTMLElement
          io.unobserve(el)
          const end = el.dataset.clerkRevealEnd ?? ''
          el.style.transition = 'opacity .6s cubic-bezier(.33,1,.68,1), transform .6s cubic-bezier(.33,1,.68,1), filter .6s cubic-bezier(.33,1,.68,1)'
          requestAnimationFrame(() => el.setAttribute('style', end + ';transition:' + el.style.transition))
        }
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    )
    document.querySelectorAll<HTMLElement>('[data-clerk-reveal]').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.top < innerHeight && r.bottom > 0) return
      el.dataset.clerkRevealEnd = el.getAttribute('style') ?? ''
      el.setAttribute('style', el.dataset.clerkReveal ?? '')
      io.observe(el)
    })
    document.addEventListener('click', onClick)
    return () => {
      io.disconnect()
      alive = false
      document.removeEventListener('click', onClick)
    }
  }, [slug])
}
