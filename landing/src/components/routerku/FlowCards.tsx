import { useEffect, useRef, useState } from 'react'
import { T } from './lang'
import { animate, inView, stagger } from 'motion'
import { ProviderLogo, type LogoId } from './ProviderLogo'

// Ilustrasi SVG beranimasi untuk kartu "Cara kerja". Digambar sendiri, digerakkan dengan paket `motion`.
// - SSR dan prefers-reduced-motion: tampil sebagai gambar statis (keadaan akhir), tanpa animasi.
// - Animasi baru mulai saat kartu masuk viewport (inView) dan berhenti saat keluar.

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

type Ctl = { stop: () => void }

/** Jalankan loop animasi hanya selama root terlihat. `run` menerima fungsi alive() dan daftar kontrol aktif. */
function useLiveLoop(
  rootRef: { current: HTMLElement | null },
  arm: (root: HTMLElement) => void,
  run: (root: HTMLElement, alive: () => boolean, track: (c: Ctl) => void) => Promise<void>,
) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || reduced()) return
    arm(root)
    root.setAttribute('data-armed', '')
    const stopView = inView(root, () => {
      let alive = true
      const live: Ctl[] = []
      const track = (c: Ctl) => {
        live.push(c)
      }
      void run(root, () => alive, track).catch(() => {})
      return () => {
        alive = false
        live.forEach((c) => c.stop())
      }
    }, { amount: 0.35 })
    return () => {
      stopView()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** Animasikan 0..1 dengan callback, bisa dihentikan. */
function tween(track: (c: Ctl) => void, duration: number, onUpdate: (v: number) => void, ease: 'linear' | 'easeInOut' | 'easeOut' = 'easeInOut') {
  const c = animate(0, 1, { duration, ease, onUpdate })
  track(c)
  return c
}

const wait = (track: (c: Ctl) => void, s: number) => tween(track, s, () => {}, 'linear')

/* ================= 1. Endpoint bercabang ke provider ================= */

const ROUTES: { id: LogoId; name: string; model: string }[] = [
  { id: 'openai', name: 'OpenAI', model: 'gpt-5.4' },
  { id: 'anthropic', name: 'Anthropic', model: 'claude-haiku-5-5' },
  { id: 'gemini', name: 'Gemini', model: 'gemini/gemini-3.5-flash' },
  { id: 'deepseek', name: 'DeepSeek', model: 'deepseek-v4-pro' },
  { id: 'qwen', name: 'Qwen', model: 'qwen3.8-flash' },
  { id: 'zai', name: 'GLM', model: 'glm-5.3' },
]
const VB_W = 400
const VB_H = 260
const HUB = { x: 178, y: 130 }
const rowY = (i: number) => 28 + i * 41
const PILL_LEFT = 292 // posisi kiri pill provider (persen dari lebar viewBox), dipakai untuk SSR
const routePath = (i: number, endX: number = PILL_LEFT) => 'M 208 130 C 250 130 250 ' + rowY(i) + ' ' + endX.toFixed(2) + ' ' + rowY(i)

/** Konversi koordinat layar (px) ke koordinat viewBox SVG. */
function toUser(svg: SVGSVGElement) {
  const m = svg.getScreenCTM()
  if (!m) return null
  const inv = m.inverse()
  return (x: number, y: number) => new DOMPoint(x, y).matrixTransform(inv)
}

/**
 * Garis memakai vector-effect: non-scaling-stroke, sehingga Chrome menghitung stroke-dasharray dalam piksel layar,
 * bukan satuan viewBox. Tanpa koreksi, di layar lebar (skala > 1) ujung garis terpotong walau dashoffset sudah 0.
 * Nilai dash karena itu dikali skala layar SVG.
 */
function screenScale(p: SVGPathElement) {
  const svg = p.ownerSVGElement
  const m = svg?.getScreenCTM()
  return m ? Math.hypot(m.a, m.b) || 1 : 1
}
const dashLen = (p: SVGPathElement) => p.getTotalLength() * screenScale(p)

/** Garis sudah tergambar penuh: lepas dash supaya garis tampil utuh di skala berapa pun. */
function undash(p: SVGPathElement | SVGPathElement[]) {
  for (const el of Array.isArray(p) ? p : [p]) {
    el.style.strokeDasharray = ''
    el.style.strokeDashoffset = ''
  }
}

/** Sembunyikan garis (siap digambar ulang). */
function hideLine(p: SVGPathElement) {
  const len = dashLen(p)
  p.style.strokeDasharray = String(len)
  p.style.strokeDashoffset = String(len)
}

/** Setelah path diubah, samakan strokeDasharray dengan panjang baru supaya animasi gambar garis tetap utuh. */
function syncDash(p: SVGPathElement) {
  if (!p.style.strokeDasharray) return
  const len = dashLen(p)
  const off = parseFloat(p.style.strokeDashoffset || '0')
  p.style.strokeDasharray = String(len)
  if (off !== 0) p.style.strokeDashoffset = String(len)
}

/**
 * Sambungkan ujung garis cabang ke tepi kiri pill provider.
 * Diukur dari layout nyata (getBoundingClientRect) dan dihitung ulang saat ukuran berubah (ResizeObserver + resize).
 */
function useBranchEnds(rootRef: { current: HTMLElement | null }) {
  const [ends, setEnds] = useState<number[] | null>(null)
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const svg = root.querySelector('svg')
      const conv = svg && toUser(svg)
      if (!svg || !conv) return
      const pills = Array.from(root.querySelectorAll<HTMLElement>('[data-pill]'))
      if (pills.length !== ROUTES.length) return
      const next = pills.map((el) => {
        const r = el.getBoundingClientRect()
        return conv(r.left, r.top + r.height / 2).x
      })
      setEnds((prev) => (prev && prev.every((v, i) => Math.abs(v - next[i]) < 0.05) ? prev : next))
    }
    const rezoom = () => root.querySelectorAll<SVGPathElement>('path[data-line]').forEach((p) => syncDash(p))
    measure()
    const ro = new ResizeObserver(() => {
      measure()
      rezoom()
    })
    ro.observe(root)
    root.querySelectorAll('[data-pill]').forEach((el) => ro.observe(el))
    window.addEventListener('resize', rezoom)
    window.addEventListener('resize', measure)
    void document.fonts?.ready.then(measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', rezoom)
      window.removeEventListener('resize', measure)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    const root = rootRef.current
    if (!root || !ends) return
    root.querySelectorAll<SVGPathElement>('path[data-line]').forEach((p) => syncDash(p))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ends])
  return ends
}
const SRC_PATH = 'M 80 130 L 148 130'

export function EndpointFlow() {
  const rootRef = useRef<HTMLDivElement>(null)
  const capRef = useRef<HTMLSpanElement>(null)
  const ends = useBranchEnds(rootRef)

  useLiveLoop(
    rootRef,
    (root) => {
      // keadaan awal sebelum terlihat: garis belum tergambar
      root.querySelectorAll<SVGPathElement>('path[data-line]').forEach((p) => hideLine(p))
    },
    async (root, alive, track) => {
      const lines = Array.from(root.querySelectorAll<SVGPathElement>('path[data-line]'))
      const src = root.querySelector<SVGPathElement>('path[data-src]')!
      const dot = root.querySelector<SVGCircleElement>('circle[data-dot]')!
      const hub = root.querySelector<SVGGElement>('g[data-hub]')!
      const pills = Array.from(root.querySelectorAll<HTMLElement>('[data-pill]'))
      const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-node]'))

      // intro: node muncul, garis tergambar
      track(animate(nodes, { opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.06) }))
      track(animate(src, { strokeDashoffset: 0 }, { duration: 0.5, ease: 'easeOut' }))
      track(animate(lines, { strokeDashoffset: 0 }, { duration: 0.8, delay: stagger(0.07, { startDelay: 0.3 }), ease: 'easeOut' }))
      await wait(track, 1.5)
      undash(lines) // garis cabang sudah penuh: tampil utuh sampai pill

      const move = (path: SVGPathElement, dur: number) => {
        const len = path.getTotalLength()
        return tween(track, dur, (v) => {
          const pt = path.getPointAtLength(v * len)
          dot.setAttribute('cx', String(pt.x))
          dot.setAttribute('cy', String(pt.y))
        })
      }

      let i = 0
      while (alive()) {
        const k = i % ROUTES.length
        const path = lines[k]
        if (capRef.current) capRef.current.textContent = ROUTES[k].model
        dot.style.opacity = '1'
        await move(src, 0.45)
        if (!alive()) break
        track(animate(hub, { scale: [1, 1.1, 1] }, { duration: 0.35 }))
        await move(path, 0.6)
        dot.style.opacity = '0'
        track(animate(pills[k], { backgroundColor: ['rgba(168,85,247,0.4)', 'rgba(255,255,255,0.05)'] }, { duration: 0.9 }))
        await wait(track, 0.7)
        i++
      }
    },
  )

  return (
    <div className="rk-flow-wrap">
      <div ref={rootRef} className="rk-flow">
        <svg viewBox={'0 0 ' + VB_W + ' ' + VB_H} aria-hidden="true" focusable="false">
          <path data-src d={SRC_PATH} className="rk-fl-line" />
          {ROUTES.map((r, i) => (
            <path key={r.id} data-line d={routePath(i, ends ? ends[i] : PILL_LEFT)} className="rk-fl-line" />
          ))}
          <g data-hub data-node style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <circle cx={HUB.x} cy={HUB.y} r={30} className="rk-fl-hub" />
            <text x={HUB.x} y={HUB.y + 3.5} textAnchor="middle" className="rk-fl-hubtext">KukerKey</text>
          </g>
          <circle data-dot cx={80} cy={130} r={4} className="rk-fl-dot" style={{ opacity: 0 }} />
        </svg>
        <div data-node className="rk-fl-node rk-fl-src" style={{ left: (10 / VB_W) * 100 + '%', top: (130 / VB_H) * 100 + '%' }}>
          <T k="Aplikasimu" />
        </div>
        {ROUTES.map((r, i) => (
          <div
            key={r.id}
            data-node
            data-pill
            className="rk-fl-node rk-fl-pill"
            style={{ left: (292 / VB_W) * 100 + '%', top: (rowY(i) / VB_H) * 100 + '%' }}
          >
            <ProviderLogo id={r.id} size={13} className="rk-fl-logo" />
            <span>{r.name}</span>
          </div>
        ))}
      </div>
      <p className="rk-fl-cap">
        model: <span ref={capRef}>{ROUTES[0].model}</span>
      </p>
    </div>
  )
}

/* ================= 2. Alur top-up QRIS ================= */

// Pola QR 11x11: tiga finder di sudut, sisanya deterministik (bukan kode QR sungguhan).
// Saldo user dalam Rupiah: top-up Rp 50.000 jadi saldo Rp 50.000.
const TOPUP_RP = 50_000
const rp = (n: number) => 'Rp ' + Math.round(n).toLocaleString('id-ID')

const QR_N = 11
function qrCells(): [number, number][] {
  const out: [number, number][] = []
  const finder = (r: number, c: number) => (r < 3 && c < 3) || (r < 3 && c >= QR_N - 3) || (r >= QR_N - 3 && c < 3)
  for (let r = 0; r < QR_N; r++) {
    for (let c = 0; c < QR_N; c++) {
      if (finder(r, c)) {
        out.push([r, c])
        continue
      }
      if ((r < 4 && c < 4) || (r < 4 && c >= QR_N - 4) || (r >= QR_N - 4 && c < 4)) continue
      if ((r * 7 + c * 13 + r * c) % 3 !== 0) out.push([r, c])
    }
  }
  return out
}
const QR_CELLS = qrCells()
const QR_X = 24
const QR_Y = 62
const QR_S = 11 // sisi sel
const QR_SIZE = QR_N * QR_S
// garis dari tepi kanan latar QR (QR_X - 10 + QR_SIZE + 20) ke tepi kiri kartu saldo (x=224)
const FLOW_PATH = 'M ' + (QR_X - 10 + QR_SIZE + 20) + ' 128 L 224 128'

export function QrisFlow() {
  const rootRef = useRef<HTMLDivElement>(null)

  useLiveLoop(
    rootRef,
    (root) => {
      hideLine(root.querySelector<SVGPathElement>('path[data-flow]')!)
      hideLine(root.querySelector<SVGPathElement>('path[data-check]')!)
      root.querySelector<SVGTextElement>('text[data-saldo]')!.textContent = 'Rp 0'
    },
    async (root, alive, track) => {
      const scan = root.querySelector<SVGRectElement>('rect[data-scan]')!
      const flow = root.querySelector<SVGPathElement>('path[data-flow]')!
      const check = root.querySelector<SVGPathElement>('path[data-check]')!
      const saldo = root.querySelector<SVGTextElement>('text[data-saldo]')!
      const paid = root.querySelector<SVGGElement>('g[data-paid]')!
      const card = root.querySelector<SVGGElement>('g[data-card]')!
      const qr = root.querySelector<SVGGElement>('g[data-qr]')!
      const cl = dashLen(check)

      track(animate([qr, card], { opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.15) }))
      await wait(track, 0.8)

      while (alive()) {
        // 1. pindai
        saldo.textContent = 'Rp 0'
        paid.style.opacity = '0'
        hideLine(flow)
        hideLine(check)
        scan.style.opacity = '1'
        for (let n = 0; n < 2 && alive(); n++) {
          await tween(track, 0.7, (v) => scan.setAttribute('y', String(QR_Y - 3 + v * (QR_SIZE - 2))))
          await tween(track, 0.7, (v) => scan.setAttribute('y', String(QR_Y - 3 + (1 - v) * (QR_SIZE - 2))))
        }
        scan.style.opacity = '0'
        if (!alive()) break
        // 2. bayar: garis mengalir, tulisan dibayar muncul
        track(animate(flow, { strokeDashoffset: 0 }, { duration: 0.6, ease: 'easeOut' }))
        track(animate(paid, { opacity: [0, 1] }, { duration: 0.4, delay: 0.3 }))
        await wait(track, 0.9)
        undash(flow) // garis sudah penuh: tampil utuh dari QR sampai kartu saldo
        // 3. saldo naik
        await tween(
          track,
          1.1,
          (v) => {
            saldo.textContent = rp(v * TOPUP_RP)
          },
          'easeOut',
        )
        saldo.textContent = rp(TOPUP_RP)
        track(animate(check, { strokeDashoffset: 0 }, { duration: 0.5, ease: 'easeOut' }))
        track(animate(card, { scale: [1, 1.04, 1] }, { duration: 0.5 }))
        await wait(track, 2.6)
        // 4. ulangi
        track(animate(check, { strokeDashoffset: cl }, { duration: 0.3 }))
        await wait(track, 0.4)
      }
    },
  )

  return (
    <div className="rk-flow-wrap">
      <div ref={rootRef} className="rk-flow">
        <svg viewBox={'0 0 ' + VB_W + ' ' + VB_H} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="rk-scan-g" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#a855f7" stopOpacity="0" />
              <stop offset="0.5" stopColor="#a855f7" stopOpacity="0.9" />
              <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g data-qr data-node>
            <rect x={QR_X - 10} y={QR_Y - 10} width={QR_SIZE + 20} height={QR_SIZE + 20} rx={8} className="rk-fl-qrbg" />
            {QR_CELLS.map(([r, c]) => (
              <rect key={r + '-' + c} x={QR_X + c * QR_S} y={QR_Y + r * QR_S} width={QR_S - 1.5} height={QR_S - 1.5} rx={1.5} className="rk-fl-qrcell" />
            ))}
            <rect data-scan x={QR_X - 6} y={QR_Y - 3} width={QR_SIZE + 12} height={6} fill="url(#rk-scan-g)" style={{ opacity: 0 }} />
            <text x={QR_X + QR_SIZE / 2} y={QR_Y + QR_SIZE + 26} textAnchor="middle" className="rk-fl-label">QRIS</text>
          </g>

          <path data-flow d={FLOW_PATH} className="rk-fl-line rk-fl-line-hi" />
          <g data-paid>
            <text x={193} y={112} textAnchor="middle" className="rk-fl-small">{rp(TOPUP_RP)}</text>
          </g>

          <g data-card data-node style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <rect x={224} y={82} width={160} height={92} rx={12} className="rk-fl-card" />
            <text x={240} y={106} className="rk-fl-label"><T k="Saldo kredit" /></text>
            <text data-saldo x={240} y={144} className="rk-fl-saldo rk-fl-saldo-rp">{rp(TOPUP_RP)}</text>
            <path data-check d="M 352 100 L 358 106 L 370 92" className="rk-fl-check" />
          </g>
        </svg>
      </div>
    </div>
  )
}
