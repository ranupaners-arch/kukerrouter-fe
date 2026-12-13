import { useEffect } from 'react'

// Efek halaman home routerKu: CSS + IntersectionObserver saja, tanpa library animasi.
// - kartu dan label baris muncul halus saat masuk viewport (kelas rk-pre -> rk-in)
// - host Shadow DOM kartu diberi kelas rk-live saat terlihat, supaya animasi kecil di dalamnya mulai
// Semua dilewati saat prefers-reduced-motion: reduce; konten tetap tampil penuh tanpa JS.

const REVEAL = 'main .rk-row-label, main .rk-card, main .group.relative.isolate.rounded-2xl'

function goLive(el: HTMLElement) {
  el.classList.add('rk-in')
  el.querySelectorAll<HTMLElement>('.rk-card-v > div').forEach((h) => h.classList.add('rk-live'))
}

export function useHomeEffects() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const items = Array.from(document.querySelectorAll<HTMLElement>(REVEAL))
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue
          io.unobserve(en.target)
          goLive(en.target as HTMLElement)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    for (const el of items) {
      const r = el.getBoundingClientRect()
      if (r.top < innerHeight * 0.92 && r.bottom > 0) {
        goLive(el) // sudah terlihat saat load: tidak perlu disembunyikan dulu
        continue
      }
      const i = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0
      el.style.setProperty('--rk-d', (i % 4) * 70 + 'ms')
      el.classList.add('rk-pre')
      io.observe(el)
    }

    return () => {
      io.disconnect()
    }
  }, [])
}
