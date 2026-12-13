import { Outlet, createFileRoute } from '@tanstack/react-router'
import DocsLayout from '#/components/routerku/docs/DocsLayout'

// Layout bersama semua halaman /docs. head dan staticData diisi di tiap halaman anak.
export const Route = createFileRoute('/docs')({
  component: () => (
    <DocsLayout>
      <Outlet />
    </DocsLayout>
  ),
})
