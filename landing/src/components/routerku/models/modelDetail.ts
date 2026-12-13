/**
 * Data untuk /models/<id>: satu model + kartu "Model lain" + kurs acuan. Diambil dari katalog yang sama
 * (loadModelCatalog, cache 5 menit), jadi tidak ada fetch tambahan dan klien hanya menerima satu model.
 */
import { createServerFn } from '@tanstack/react-start'
import { loadModelCatalog } from './catalogData'
import { getBillingInfo } from '../pricing/billingInfo'
import type { CatalogModel } from './catalogRows'
import { providerKey } from './providerNames'

export type Related = { label: string; model: CatalogModel }

export type ModelDetail = {
  model: CatalogModel
  related: Related[]
  idrPerUsd: number | null
  live: boolean
  snapshotDate: string
}

export function relatedModels(m: CatalogModel, all: CatalogModel[]): Related[] {
  const pool = all.filter((x) => x.mode === m.mode && x.id !== m.id)
  const out: Related[] = []
  const used = new Set<string>()
  const add = (label: string, x: CatalogModel | undefined) => {
    if (x && !used.has(x.id)) {
      used.add(x.id)
      out.push({ label, model: x })
    }
  }
  if (!m.free) add('Lebih murah', pool.filter((x) => !x.free && x.inRp > 0 && x.inRp < m.inRp).sort((a, b) => b.inRp - a.inRp)[0])
  const pk = providerKey(m.ownedBy)
  if (pk) add('Sesama penyedia', pool.filter((x) => providerKey(x.ownedBy) === pk).sort((a, b) => a.inRp - b.inRp)[0])
  if (m.free) add('Sesama model gratis', pool.filter((x) => x.free)[0])
  if (m.contextLength)
    add('Konteks lebih besar', pool.filter((x) => (x.contextLength ?? 0) > (m.contextLength ?? 0)).sort((a, b) => (a.contextLength ?? 0) - (b.contextLength ?? 0))[0])
  return out
}

export const getModelDetail = createServerFn({ method: 'GET' })
  .validator((id: unknown) => {
    if (typeof id !== 'string' || id.length > 200) throw new Error('id tidak valid')
    return id
  })
  .handler(async ({ data: id }): Promise<ModelDetail | null> => {
    const [catalog, billing] = await Promise.all([loadModelCatalog(), getBillingInfo()])
    const model = catalog.models.find((m) => m.id === id)
    if (!model) return null
    return { model, related: relatedModels(model, catalog.models), idrPerUsd: billing.idrPerUsd, live: catalog.live, snapshotDate: catalog.snapshotDate }
  })
