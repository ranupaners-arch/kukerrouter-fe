import { createFileRoute } from '@tanstack/react-router'
import PageShell, { PageHead } from '#/components/routerku/pages/PageShell'
import { pageHead } from '#/components/routerku/pages/pageMeta'
import { getServiceStatus } from '#/components/routerku/pages/serviceStatus'
import { DOCS_STATIC_DATA } from '#/components/routerku/docs/docsMeta'
import Callout from '#/components/routerku/docs/Callout'

export const Route = createFileRoute('/status')({
  loader: () => getServiceStatus(),
  head: () => pageHead('/status', 'Status layanan', 'Status terkini API, dashboard, dan top-up routerKu, dicek langsung dari server.'),
  staticData: DOCS_STATIC_DATA,
  component: Page,
})

/** Waktu cek dalam WIB, dibuat manual supaya hasil SSR dan klien sama. */
function wib(iso: string): string {
  const d = new Date(new Date(iso).getTime() + 7 * 3600 * 1000)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} WIB`
}

function Page() {
  const s = Route.useLoaderData()
  const allOk = s.checks.every((c) => c.ok)
  return (
    <PageShell>
      <PageHead eyebrow="Status" title={allOk ? 'Semua layanan berjalan' : 'Ada layanan yang terganggu'} lead={`Dicek ${wib(s.checkedAt)}. Halaman ini memperbarui hasil paling cepat tiap 60 detik.`} />
      <ul className="rk-pg-status" role="list">
        {s.checks.map((c) => (
          <li key={c.id} data-ok={c.ok}>
            <span className="rk-pg-dot" aria-hidden="true" />
            <div>
              <strong>{c.label}</strong>
              <code>{c.desc}</code>
            </div>
            <span className="rk-pg-state">{c.ok ? 'Berjalan' : 'Terganggu'}</span>
          </li>
        ))}
      </ul>
      <Callout>
        <p>
          Status ini hanya cek langsung saat halaman dibuka, bukan pemantauan terus-menerus. Kalau ada masalah, kabari{' '}
          <a href="mailto:support@kukerjain.dev">support@kukerjain.dev</a>.
        </p>
      </Callout>
    </PageShell>
  )
}
