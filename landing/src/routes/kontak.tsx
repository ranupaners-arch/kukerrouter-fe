import { createFileRoute } from '@tanstack/react-router'
import PageShell, { PageHead } from '#/components/routerku/pages/PageShell'
import { pageHead } from '#/components/routerku/pages/pageMeta'
import { DOCS_STATIC_DATA } from '#/components/routerku/docs/docsMeta'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import KeyValueCopy from '#/components/routerku/docs/KeyValueCopy'
import { DocsCards } from '#/components/routerku/docs/Prose'

export const Route = createFileRoute('/kontak')({
  head: () => pageHead('/kontak', 'Kontak', 'Cara menghubungi routerKu: email support@kukerjain.dev, atau menu Bantuan di dashboard setelah masuk.'),
  staticData: DOCS_STATIC_DATA,
  component: Page,
})

function Page() {
  return (
    <PageShell>
      <PageHead eyebrow="Bantuan" title="Kontak" lead="Ada pertanyaan soal akun, saldo, atau integrasi? Hubungi kami lewat email." />
      <KeyValueCopy rows={[{ label: 'Email', value: 'support@kukerjain.dev' }]} />
      <div className="rk-pg-cta">
        <a className="kj-btn kj-btn--md kj-btn--primary" href="mailto:support@kukerjain.dev">
          Kirim email
        </a>
      </div>

      <H2 id="dashboard">Dari dashboard</H2>
      <p>
        Setelah <a href="https://api.kukerjain.dev/login">masuk</a>, buka menu <strong>Bantuan</strong> di dashboard untuk melihat kontak support.
        Sertakan email akun dan, kalau soal request yang gagal, waktu kejadian serta Model ID yang dipakai.
      </p>

      <H2 id="cari-sendiri">Cari jawaban sendiri</H2>
      <DocsCards
        cards={[
          { href: '/faq', title: 'FAQ', desc: 'Pertanyaan umum soal akun, saldo, dan model.' },
          { href: '/docs', title: 'Dokumentasi', desc: 'Panduan API, integrasi, dan error.' },
        ]}
      />
    </PageShell>
  )
}
