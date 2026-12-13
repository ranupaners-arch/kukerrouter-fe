// Membuat ulang src/components/routerku/pricing/priceSnapshot.ts dari API publik routerKu.
// Jalankan dari folder landing/: node scripts/snapshot-harga.mjs   (Node 22.18+ / 24, bisa mengimpor .ts)
import { writeFileSync } from 'node:fs'
import { buildRows } from '../src/components/routerku/pricing/priceRows.ts'
import { buildCatalog } from '../src/components/routerku/models/catalogRows.ts'

const get = async (url) => {
  const res = await fetch(url, { headers: { accept: 'application/json' } })
  if (!res.ok) throw new Error(url + ' ' + res.status)
  return res.json()
}

const [api, v1] = await Promise.all([get('https://api.kukerjain.dev/api/models'), get('https://api.kukerjain.dev/v1/models')])
const rows = buildRows(api, v1)
if (rows.length < 10) throw new Error('data tidak lengkap: ' + rows.length)
const date = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' })

const out = [
  '/**',
  ' * Snapshot cadangan harga model, dipakai kalau API tidak terjangkau saat render.',
  ' * Dibuat otomatis oleh scripts/snapshot-harga.mjs dari GET /api/models dan GET /v1/models. Jangan edit tangan.',
  ' */',
  "import type { PriceRow } from './priceRows'",
  '',
  `export const SNAPSHOT_DATE = '${date}'`,
  '',
  'export const PRICE_SNAPSHOT: PriceRow[] = [',
  ...rows.map((r) => '  ' + JSON.stringify(r) + ','),
  ']',
  '',
].join('\n')

writeFileSync(new URL('../src/components/routerku/pricing/priceSnapshot.ts', import.meta.url), out)
console.log('snapshot ditulis:', rows.length, 'model,', date)

// Snapshot katalog model (harga + metadata) untuk /models dan /models/<id>
const catalog = buildCatalog(api, v1)
if (catalog.length < 10) throw new Error('katalog tidak lengkap: ' + catalog.length)
const catOut = [
  '/**',
  ' * Snapshot cadangan katalog model, dipakai kalau API tidak terjangkau saat render.',
  ' * Dibuat otomatis oleh scripts/snapshot-harga.mjs dari GET /api/models dan GET /v1/models. Jangan edit tangan.',
  ' */',
  "import type { CatalogModel } from './catalogRows'",
  '',
  `export const CATALOG_SNAPSHOT_DATE = '${date}'`,
  '',
  'export const CATALOG_SNAPSHOT: CatalogModel[] = [',
  ...catalog.map((r) => '  ' + JSON.stringify(r) + ','),
  ']',
  '',
].join('\n')
writeFileSync(new URL('../src/components/routerku/models/catalogSnapshot.ts', import.meta.url), catOut)
console.log('snapshot katalog ditulis:', catalog.length, 'model')
