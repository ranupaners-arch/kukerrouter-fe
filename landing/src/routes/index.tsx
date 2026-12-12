import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

const DASHBOARD_URL = 'https://api.kukerjain.dev'
const WHATSAPP_URL = 'https://wa.me/6282258442647'

const stats = [
  { value: '100+', label: 'Model AI' },
  { value: 'Rp10.000', label: 'Minimal Top-up' },
  { value: '0', label: 'Kartu Kredit Dibutuhkan' },
]

const features = [
  {
    title: 'Top-up pakai QRIS',
    body: 'Tidak perlu kartu kredit. Isi saldo mulai Rp10.000 lewat QRIS dari e-wallet atau m-banking apa pun.',
  },
  {
    title: 'Satu API key, 100+ model',
    body: 'Claude, GPT, Gemini, DeepSeek, dan banyak model lain dalam satu katalog. Ganti model cukup ganti nama modelnya.',
  },
  {
    title: 'Kompatibel OpenAI & Anthropic',
    body: 'Pakai SDK dan tools yang sudah kamu kenal, termasuk Claude Code dan coding agent lain. Tinggal arahkan base URL-nya.',
  },
  {
    title: 'Bayar sesuai pakai',
    body: 'Tanpa langganan bulanan dan tanpa paket unlimited yang menjebak. Saldo berkurang hanya saat kamu memakai model.',
  },
  {
    title: 'Login pakai Google',
    body: 'Daftar dan masuk dashboard cukup sekali klik pakai akun Google, tanpa ribet bikin password baru.',
  },
  {
    title: 'Pantau pemakaian',
    body: 'Lihat saldo, riwayat top-up, dan pemakaian tiap model langsung dari dashboard.',
  },
]

const models = [
  { name: 'qwen3.8-flash', input: null, output: null, free: true },
  { name: 'GPT-5.4 mini', input: '$0.90', output: '$5.40', free: false },
  { name: 'Gemini 3.1 Flash Lite', input: '$0.30', output: '$1.80', free: false },
  { name: 'DeepSeek V4 Pro', input: '$1.58', output: '$4.75', free: false },
  { name: 'Claude Sonnet 5.5', input: '$2.40', output: '$12.00', free: false },
]

const steps = [
  { title: 'Daftar', body: 'Buat akun di dashboard, bisa langsung pakai akun Google.' },
  { title: 'Top-up saldo', body: 'Isi saldo lewat QRIS, mulai dari Rp10.000.' },
  { title: 'Buat API key', body: 'Generate API key dari dashboard dalam sekali klik.' },
  {
    title: 'Pakai di aplikasimu',
    body: 'Arahkan base URL ke api.kukerjain.dev dan mulai panggil model apa pun.',
  },
]

const faqs = [
  {
    q: 'Perlu kartu kredit?',
    a: 'Tidak. Top-up saldo cukup pakai QRIS, jadi bisa dari DANA, OVO, GoPay, atau m-banking.',
  },
  {
    q: 'Minimal top-up berapa?',
    a: 'Mulai Rp10.000. Cocok buat coba-coba dulu sebelum pakai serius.',
  },
  {
    q: 'Model apa saja yang tersedia?',
    a: 'Lebih dari 100 model dari berbagai provider, termasuk keluarga Claude, GPT, Gemini, dan DeepSeek. Daftar lengkap dan harga terbarunya ada di dashboard.',
  },
  {
    q: 'Bisa dipakai di Claude Code atau coding agent lain?',
    a: 'Bisa. Kukerjain API kompatibel dengan format OpenAI dan Anthropic, jadi tinggal ganti base URL dan API key di tools favoritmu.',
  },
  {
    q: 'Ada model gratisnya?',
    a: 'Ada. Beberapa model bisa dipakai gratis, cocok buat belajar dan coba-coba sebelum top-up.',
  },
]

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-line rounded-xl border bg-white">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="faq-button flex w-full items-center justify-between px-6 py-4 text-left font-semibold"
      >
        {q}
        <svg
          className="faq-icon text-muted h-5 w-5 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`faq-content px-6 ${open ? 'active' : ''}`}>
        <p className="text-muted">{a}</p>
      </div>
    </div>
  )
}

function Home() {
  useReveal()

  return (
    <div className="text-ink min-h-screen bg-white font-sans antialiased">
      {/* Navigasi */}
      <header className="border-line fixed top-0 z-50 w-full border-b bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2 text-xl font-bold">
            <img
              src="https://kukerjain.dev/icon.png"
              alt=""
              className="h-8 w-8 rounded-lg"
            />
            Kukerjain <span className="text-brand">API</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#fitur" className="text-muted hover:text-ink">
              Fitur
            </a>
            <a href="#harga" className="text-muted hover:text-ink">
              Harga
            </a>
            <a href="#cara-kerja" className="text-muted hover:text-ink">
              Cara Kerja
            </a>
            <a href="#faq" className="text-muted hover:text-ink">
              FAQ
            </a>
            <a href={DASHBOARD_URL} className="btn-primary px-5 py-2 font-medium">
              Masuk Dashboard
            </a>
          </nav>
          <a
            href={DASHBOARD_URL}
            className="btn-primary px-4 py-2 text-sm font-medium md:hidden"
          >
            Dashboard
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="from-surface relative bg-gradient-to-b to-white px-4 pt-36 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="reveal bg-free-bg text-free-text mb-6 inline-block rounded-full px-3 py-1 text-sm font-medium">
              Top-up QRIS, tanpa kartu kredit
            </p>
            <h1 className="reveal stagger-1 mb-6 text-5xl leading-tight font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              Satu API untuk
              <br />
              <span className="text-brand">semua model AI</span>
            </h1>
            <p className="reveal stagger-2 text-muted mx-auto mb-10 max-w-2xl text-xl leading-relaxed">
              Akses Claude, GPT, Gemini, DeepSeek, dan 100+ model lain lewat
              satu API key. Isi saldo pakai QRIS mulai Rp10.000, bayar hanya
              sesuai pemakaian.
            </p>
            <div className="reveal stagger-3 mb-16 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={DASHBOARD_URL}
                className="btn-primary px-8 py-4 font-semibold shadow-lg"
              >
                Mulai Sekarang
              </a>
              <a
                href="#harga"
                className="border-line hover:border-brand hover:text-brand rounded-lg border-2 bg-white px-8 py-4 font-semibold transition-colors"
              >
                Lihat Harga Model
              </a>
            </div>

            <div className="border-line reveal stagger-4 mx-auto grid max-w-3xl grid-cols-3 gap-8 border-t pt-12">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="mb-2 text-3xl font-bold sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="text-muted text-xs tracking-wide uppercase sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-line reveal stagger-5 mx-auto mt-16 max-w-2xl overflow-hidden rounded-xl border text-left shadow-sm">
              <div className="border-line bg-surface text-muted border-b px-4 py-2 text-xs font-medium">
                Contoh pemakaian (format OpenAI)
              </div>
              <pre className="overflow-x-auto bg-neutral-950 p-4 text-sm leading-relaxed text-neutral-100">
                {`curl https://api.kukerjain.dev/v1/chat/completions \\
  -H "Authorization: Bearer $KUKERJAIN_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-sonnet-5",
    "messages": [{ "role": "user", "content": "Halo!" }]
  }'`}
              </pre>
            </div>
          </div>
        </section>

        {/* Fitur */}
        <section id="fitur" className="relative bg-white px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="reveal mx-auto mb-16 max-w-3xl text-center">
              <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Kenapa Kukerjain API?
              </h2>
              <p className="text-muted text-xl">
                Cara paling gampang mengakses model AI kelas dunia dari
                Indonesia, tanpa kartu kredit.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className={`reveal stagger-${(i % 6) + 1} border-line hover:border-brand rounded-xl border bg-white p-8 transition-colors`}
                >
                  <div className="btn-primary mb-6 flex h-12 w-12 items-center justify-center text-lg font-bold">
                    {i + 1}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">{f.title}</h3>
                  <p className="text-muted leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Harga */}
        <section
          id="harga"
          className="border-line bg-surface border-t px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="reveal mx-auto mb-16 max-w-3xl text-center">
              <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Harga model
              </h2>
              <p className="text-muted text-xl">
                Harga per 1 juta token, sama seperti yang tampil di dashboard.
                Saldo top-up dalam Rupiah lewat QRIS.
              </p>
            </div>
            <div className="border-line reveal mx-auto max-w-4xl overflow-hidden rounded-xl border bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-muted">
                  <tr>
                    <th className="px-6 py-4 font-medium">Model</th>
                    <th className="px-6 py-4 font-medium">Input / 1 jt token</th>
                    <th className="px-6 py-4 font-medium">Output / 1 jt token</th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((m) => (
                    <tr key={m.name} className="border-line border-t">
                      <td className="px-6 py-4 font-medium">
                        {m.name}
                        {m.free && (
                          <span className="bg-free-bg text-free-text ml-2 rounded-full px-2 py-0.5 text-xs font-semibold">
                            Gratis
                          </span>
                        )}
                      </td>
                      <td className="text-muted px-6 py-4">{m.input ?? '—'}</td>
                      <td className="text-muted px-6 py-4">{m.output ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="reveal text-muted mt-6 text-center">
              Daftar lengkap 100+ model dan harga terbarunya ada di{' '}
              <a href={DASHBOARD_URL} className="text-brand font-medium underline">
                dashboard
              </a>
              .
            </p>
          </div>
        </section>

        {/* Cara kerja */}
        <section id="cara-kerja" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="reveal mx-auto mb-16 max-w-3xl text-center">
              <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Cara kerja
              </h2>
              <p className="text-muted text-xl">
                Dari daftar sampai API key siap dipakai, cuma empat langkah.
              </p>
            </div>
            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`reveal stagger-${i + 1} border-line rounded-xl border bg-white p-8`}
                >
                  <span className="btn-primary flex h-10 w-10 items-center justify-center font-bold">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="text-muted mt-2 leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="border-line bg-surface border-t px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-3xl">
            <div className="reveal mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Pertanyaan umum
              </h2>
              <p className="text-muted text-xl">
                Yang paling sering ditanyakan soal Kukerjain API.
              </p>
            </div>
            <div className="space-y-4">
              {faqs.map((f) => (
                <FaqItem key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-neutral-950 px-4 py-20 text-white sm:px-6 lg:px-8">
          <div className="reveal mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Siap coba model AI apa pun hari ini?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-neutral-400">
              Daftar gratis, top-up mulai Rp10.000 pakai QRIS, dan API key kamu
              siap dipakai dalam hitungan menit.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={DASHBOARD_URL}
                className="btn-primary px-8 py-4 font-semibold shadow-lg"
              >
                Buat Akun Gratis
              </a>
              <a
                href={WHATSAPP_URL}
                className="rounded-lg border-2 border-neutral-700 px-8 py-4 font-semibold transition-colors hover:border-neutral-500"
              >
                Tanya via WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-line border-t bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="/" className="flex items-center gap-2 text-xl font-bold">
              <img
                src="https://kukerjain.dev/icon.png"
                alt=""
                className="h-8 w-8 rounded-lg"
              />
              Kukerjain <span className="text-brand">API</span>
            </a>
            <p className="text-muted mt-4 max-w-sm">
              Satu API untuk semua model AI. Top-up QRIS mulai Rp10.000, tanpa
              kartu kredit.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Produk</h3>
            <ul className="text-muted space-y-3">
              <li>
                <a href="#fitur" className="hover:text-ink">
                  Fitur
                </a>
              </li>
              <li>
                <a href="#harga" className="hover:text-ink">
                  Harga Model
                </a>
              </li>
              <li>
                <a href={DASHBOARD_URL} className="hover:text-ink">
                  Dashboard
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Bantuan</h3>
            <ul className="text-muted space-y-3">
              <li>
                <a href="#faq" className="hover:text-ink">
                  FAQ
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} className="hover:text-ink">
                  WhatsApp Admin
                </a>
              </li>
              <li>
                <a href="mailto:support@kukerjain.dev" className="hover:text-ink">
                  support@kukerjain.dev
                </a>
              </li>
              <li>
                <a href="https://kukerjain.dev" className="hover:text-ink">
                  kukerjain.dev
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-line text-muted mx-auto mt-12 max-w-7xl border-t pt-8 text-sm">
          © {new Date().getFullYear()} Kukerjain API. Bagian dari kukerjain.dev.
        </div>
      </footer>
    </div>
  )
}
