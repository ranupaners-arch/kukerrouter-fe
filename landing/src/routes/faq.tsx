import { createFileRoute } from '@tanstack/react-router'
import PageShell, { PageHead } from '#/components/routerku/pages/PageShell'
import { pageHead } from '#/components/routerku/pages/pageMeta'
import { getAuthMethods, type AuthMethods } from '#/components/routerku/pages/authMethods'
import { getDocsFacts, type DocsFacts } from '#/components/routerku/docs/docsFacts'
import { DOCS_STATIC_DATA } from '#/components/routerku/docs/docsMeta'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import { formatRp } from '#/components/routerku/pricing/formatPrice'

type QA = { q: string; a: string; href?: [string, string] }
type Group = { id: string; title: string; items: QA[] }

// Jawaban hanya memuat fakta dari API publik, dashboard, atau halaman yang sudah ada. Pertanyaan yang butuh
// keputusan Ranupane (refund, masa aktif saldo, paket) sengaja belum dimasukkan.
function buildFaq(f: DocsFacts, auth: AuthMethods): Group[] {
  const b = f.billing
  const ways = auth ? [auth.emailPassword ? 'email dan password' : '', auth.google ? 'akun Google' : ''].filter(Boolean) : []
  return [
    {
      id: 'umum',
      title: 'Umum',
      items: [
        { q: 'Apa itu KukerKey?', a: `KukerKey memberi satu API key untuk ${f.total} model AI lewat endpoint berformat OpenAI dan Anthropic. Saldo dalam Rupiah dan diisi lewat QRIS.` },
        { q: 'Apakah KukerKey menyalin semua fitur OpenAI API?', a: 'Tidak. Yang tersedia: chat completions, responses, messages (format Anthropic), embeddings, decisions, dan daftar model. Gambar, audio, rerank, moderasi, batch, dan files tidak tersedia.', href: ['/docs/api', 'Gambaran API'] },
      ],
    },
    {
      id: 'akun',
      title: 'Akun dan daftar',
      items: [
        { q: 'Bagaimana cara daftar?', a: ways.length ? `Daftar di dashboard KukerKey dengan ${ways.join(' atau ')}.` : 'Daftar di dashboard KukerKey.', href: ['https://api.kukerjain.dev/register', 'Halaman daftar'] },
        { q: 'Perlu kartu kredit?', a: 'Tidak. Saldo diisi lewat QRIS dalam Rupiah.' },
      ],
    },
    {
      id: 'saldo',
      title: 'Top-up dan saldo',
      items: [
        { q: 'Berapa minimal dan maksimal top-up?', a: `Minimal ${formatRp(b.minTopupIdr)}, maksimal ${formatRp(b.maxTopupIdr)} per top-up.` },
        { q: 'Bagaimana saldo dipotong?', a: 'Per request, sesuai jumlah token input, output, dan cache read, dengan harga masing-masing per model.', href: ['/docs/billing', 'Saldo dan top-up'] },
        { q: 'Apa yang terjadi kalau saldo habis?', a: 'Request yang tidak tertutup saldo ditolak dengan status 402 sampai kamu top-up lagi.' },
        { q: 'Bisa membatalkan top-up?', a: 'Top-up yang belum dibayar bisa dibatalkan dari riwayat pembayaran di menu Tagihan. Kalau sudah terlanjur bayar, saldo tetap masuk setelah pembayaran dikonfirmasi.' },
      ],
    },
    {
      id: 'model',
      title: 'Model dan harga',
      items: [
        { q: 'Berapa harga tiap model?', a: 'Harga dalam Rupiah per 1 juta token, dengan input, output, dan cache read terpisah. Daftar lengkapnya ada di halaman Harga.', href: ['/pricing', 'Harga'] },
        { q: 'Ada model gratis?', a: `Ada, saat ini ${f.free} model. Model gratis tidak memotong saldo.`, href: ['/models?fitur=gratis', 'Lihat model gratis'] },
        { q: 'Bagaimana menulis nama model?', a: 'Tulis Model ID persis seperti di katalog, termasuk karakter / dan : bila ada.', href: ['/docs/models', 'Model dan Model ID'] },
      ],
    },
    {
      id: 'privasi',
      title: 'Privasi dan ZDR',
      items: [
        {
          q: 'Apa itu ZDR?',
          a: `ZDR (zero data retention) berarti provider upstream model tidak menyimpan data request. Saat ini ${f.zdr} dari ${f.total} model bertanda ZDR.${f.freeZdr === 0 ? ' Tidak ada model gratis yang bertanda ZDR.' : ''}`,
          href: ['/docs/guides/zdr', 'ZDR'],
        },
      ],
    },
    {
      id: 'teknis',
      title: 'Teknis dan integrasi',
      items: [
        { q: 'Apakah bisa dipakai dengan SDK OpenAI?', a: 'Bisa. Ganti base URL ke https://api.kukerjain.dev/v1 dan pakai API key KukerKey.', href: ['/docs/integrations/openai-sdk', 'Panduan OpenAI SDK'] },
        { q: 'Apakah bisa dipakai di Claude Code?', a: 'Bisa diatur lewat endpoint format Anthropic, dengan base URL https://api.kukerjain.dev tanpa /v1.', href: ['/docs/integrations/claude-code', 'Panduan Claude Code'] },
        { q: 'Boleh memanggil API dari browser?', a: 'Secara teknis bisa, tapi jangan: API key di kode browser bisa dibaca siapa saja. Panggil dari server kamu sendiri.' },
      ],
    },
    {
      id: 'dukungan',
      title: 'Dukungan',
      items: [{ q: 'Bagaimana cara menghubungi KukerKey?', a: 'Kirim email ke support@kukerjain.dev.', href: ['/kontak', 'Kontak'] }],
    },
  ]
}

export const Route = createFileRoute('/faq')({
  loader: async () => {
    const [facts, auth] = await Promise.all([getDocsFacts(), getAuthMethods()])
    return { facts, auth }
  },
  head: ({ loaderData }) => {
    const groups = loaderData ? buildFaq(loaderData.facts, loaderData.auth) : []
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: groups.flatMap((g) => g.items).map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
    }
    return pageHead('/faq', 'FAQ', 'Jawaban pertanyaan umum soal KukerKey: daftar, top-up QRIS, saldo, harga model, ZDR, dan integrasi.', ld)
  },
  staticData: DOCS_STATIC_DATA,
  component: Page,
})

function Page() {
  const { facts, auth } = Route.useLoaderData()
  const groups = buildFaq(facts, auth)
  return (
    <PageShell>
      <PageHead eyebrow="Bantuan" title="Pertanyaan yang sering muncul" lead="Belum ketemu jawabannya? Kirim email ke support@kukerjain.dev." />
      {groups.map((g) => (
        <section key={g.id} aria-labelledby={g.id}>
          <H2 id={g.id}>{g.title}</H2>
          {g.items.map((i) => (
            <details className="rk-pg-faq" key={i.q}>
              <summary>{i.q}</summary>
              <div>
                <p>
                  {i.a}
                  {i.href ? (
                    <>
                      {' '}
                      <a href={i.href[0]}>{i.href[1]}</a>.
                    </>
                  ) : null}
                </p>
              </div>
            </details>
          ))}
        </section>
      ))}
    </PageShell>
  )
}
