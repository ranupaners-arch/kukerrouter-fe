import { createFileRoute } from '@tanstack/react-router'
import { DocsPageHeader } from '#/components/routerku/docs/DocsLayout'
import { H2 } from '#/components/routerku/docs/HeadingAnchor'
import ParamTable from '#/components/routerku/docs/ParamTable'
import Callout from '#/components/routerku/docs/Callout'
import { DOCS_STATIC_DATA, docsHead } from '#/components/routerku/docs/docsMeta'

const PATH = '/docs/api-keys'
const TITLE = 'API key'
const DESC = 'Kontrol per API key di KukerKey: batas kredit dengan reset berkala, model yang diizinkan, kedaluwarsa, IP, laju request, dan sensor secret.'

export const Route = createFileRoute('/docs/api-keys')({
  head: () => docsHead(PATH, TITLE, DESC),
  staticData: DOCS_STATIC_DATA,
  component: Page,
})

// Daftar ini mengikuti form "Buat API key" / "Edit API key" di dashboard (menu API Keys).
function Page() {
  return (
    <>
      <DocsPageHeader
        title="API key"
        lead="Setiap key punya pengaturan sendiri. Atur di dashboard, menu API Keys, lewat Buat API key atau Edit."
        checked="13 Des 2026"
      />

      <H2 id="pengaturan">Pengaturan per key</H2>
      <ParamTable
        label="Pengaturan API key"
        params={[
          { name: 'Nama', children: 'Label untuk mengenali key, mis. production.' },
          { name: 'Batas kredit', children: 'Saldo maksimal yang boleh dipakai key ini. Kosongkan agar key bisa memakai seluruh saldo akun.' },
          { name: 'Reset limit', children: 'Tidak pernah (limit total), setiap hari, setiap minggu, atau setiap bulan. Pemakaian dihitung ulang tiap tengah malam sesuai zona waktu situs.' },
          { name: 'Batasi model', children: 'Key hanya bisa memanggil model yang dipilih. Matikan untuk mengizinkan semua model.' },
          { name: 'Kedaluwarsa', children: 'Tidak pernah, atau dalam sekian hari. Key kedaluwarsa ditolak; key berumur pendek membatasi dampak jika bocor.' },
          { name: 'Alamat IP yang diizinkan', children: 'Satu IP atau rentang CIDR per baris (mis. 10.0.0.0/8). Kosongkan untuk mengizinkan semua alamat.' },
          { name: 'Request per menit', children: 'Batas laju untuk key ini. Batas akun untuk semua key tetap berlaku.' },
          { name: 'Request paralel', children: 'Jumlah request yang boleh berjalan bersamaan dengan key ini.' },
          { name: 'Sensor secret di prompt', children: 'API key, token, private key, dan password di URL diganti [REDACTED] sebelum prompt dikirim ke provider model. Berguna untuk coding agent yang membaca file konfigurasi.' },
        ]}
      />

      <H2 id="regenerate-cabut">Regenerate dan cabut</H2>
      <ul>
        <li>
          <strong>Regenerate</strong> membuat secret baru dengan pengaturan yang sama. Secret lama langsung tidak bisa dipakai.
        </li>
        <li>
          <strong>Cabut</strong> menghentikan key seketika. Aplikasi yang memakainya langsung berhenti bekerja, dan tindakan ini tidak bisa dibatalkan.
        </li>
      </ul>
      <Callout>
        <p>Request dari key yang melewati batasnya ditolak. Kode status tiap kasus ada di halaman <a href="/docs/errors">Error</a>.</p>
      </Callout>
    </>
  )
}
