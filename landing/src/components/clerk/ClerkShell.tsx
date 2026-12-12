import { useClerkInteractions } from './interactions'

// Wrapper halaman clone: pasang interaksi (disclosure, tab, segmented/radio) di klien
export default function ClerkShell({ slug, children }: { slug: string; children: React.ReactNode }) {
  useClerkInteractions(slug)
  return <>{children}</>
}
