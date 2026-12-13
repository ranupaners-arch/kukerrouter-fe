/**
 * Angka dan contoh model untuk halaman docs, diringkas di server dari katalog live (getModelCatalog)
 * dan /api/billing/config. Hanya ringkasan kecil yang dikirim ke klien, bukan seluruh katalog.
 * Semua contoh model dipilih dari data live supaya tidak basi; urutan preferensi hanya untuk memilih.
 */
import { createServerFn } from '@tanstack/react-start'
import { loadModelCatalog } from '../models/modelCatalog'
import { getBillingInfo, type BillingInfo } from '../pricing/billingInfo'
import type { CatalogModel } from '../models/catalogRows'

export type DocsFacts = {
  total: number
  chat: number
  embedding: number
  decision: number
  free: number
  zdr: number
  /** Model gratis yang bertanda ZDR (saat ini 0). */
  freeZdr: number
  vision: number
  reasoning: number
  cache: number
  long: number
  offpeak: number
  limited: number
  examples: { free: string; chat: string; claude: string; claudeFast: string; embedding: string; decision: string }
  idWithSlash: string | null
  idWithColon: string | null
  embeddingIds: string[]
  decisionIds: string[]
  zdrSample: string[]
  live: boolean
  billing: BillingInfo
}

const pick = (ms: CatalogModel[], prefs: string[], ok: (m: CatalogModel) => boolean): string => {
  for (const p of prefs) if (ms.some((m) => m.id === p && ok(m))) return p
  return ms.find(ok)?.id ?? prefs[0]
}

export function summarize(ms: CatalogModel[], live: boolean, billing: BillingInfo): DocsFacts {
  const chat = (m: CatalogModel) => m.mode === 'chat'
  return {
    total: ms.length,
    chat: ms.filter(chat).length,
    embedding: ms.filter((m) => m.mode === 'embedding').length,
    decision: ms.filter((m) => m.mode === 'decision').length,
    free: ms.filter((m) => m.free).length,
    zdr: ms.filter((m) => m.zdr).length,
    freeZdr: ms.filter((m) => m.free && m.zdr).length,
    vision: ms.filter((m) => m.vision).length,
    reasoning: ms.filter((m) => m.reasoning).length,
    cache: ms.filter((m) => m.cacheRp !== null && m.cacheRp > 0).length,
    long: ms.filter((m) => m.long).length,
    offpeak: ms.filter((m) => m.off).length,
    limited: ms.filter((m) => m.limits).length,
    examples: {
      free: pick(ms, ['kukerouter-free'], (m) => m.free && chat(m)),
      chat: pick(ms, ['gpt-5.4', 'gemini/gemini-3.5-flash'], (m) => chat(m) && !m.free),
      claude: pick(ms, ['claude-sonnet-5-5'], (m) => chat(m) && m.id.startsWith('claude')),
      claudeFast: pick(ms, ['claude-haiku-5-5'], (m) => chat(m) && m.id.startsWith('claude')),
      embedding: pick(ms, ['text-embedding-3-small'], (m) => m.mode === 'embedding'),
      decision: pick(ms, ['jev-1.13.0'], (m) => m.mode === 'decision'),
    },
    idWithSlash: ms.find((m) => m.id.includes('/') && !m.id.startsWith('models/'))?.id ?? null,
    idWithColon: ms.find((m) => m.id.includes(':'))?.id ?? null,
    embeddingIds: ms.filter((m) => m.mode === 'embedding').map((m) => m.id),
    decisionIds: ms.filter((m) => m.mode === 'decision').map((m) => m.id),
    zdrSample: ms.filter((m) => m.zdr).slice(0, 6).map((m) => m.id),
    live,
    billing,
  }
}

export const getDocsFacts = createServerFn({ method: 'GET' }).handler(async (): Promise<DocsFacts> => {
  const [catalog, billing] = await Promise.all([loadModelCatalog(), getBillingInfo()])
  return summarize(catalog.models, catalog.live, billing)
})
