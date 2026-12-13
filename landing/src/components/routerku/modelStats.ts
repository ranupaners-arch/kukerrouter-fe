/**
 * Angka hidup dari GET https://api.kukerjain.dev/v1/models untuk kartu fitur (ZDR, model gratis, harga cache).
 * Diambil di server saat render (cache 5 menit). Kalau gagal, dipakai snapshot terakhir yang dicek manual.
 */
export type ModelStats = {
  total: number
  zdr: number
  free: number
  cache: { slug: string; inputUsd: number; cacheReadUsd: number }
  zdrSample: string[]
  freeSample: string[]
  live: boolean
}

export const FALLBACK_STATS: ModelStats = {
  total: 82,
  zdr: 56,
  free: 13,
  cache: { slug: 'claude-haiku-5-5', inputUsd: 0.12, cacheReadUsd: 0.012 },
  zdrSample: ['claude-haiku-5-5', 'gpt-5.4', 'gemini/gemini-3.5-flash', 'deepseek-v4-pro', 'qwen3.8-flash', 'glm-5.3', 'kimi-k3', 'grok-4.7'],
  freeSample: ['kukerouter-free', 'gpt-oss-120b:free', 'nemotron-3-ultra-550b-a55b:free', 'qwen3.8-27b:free'],
  live: false,
}

type ApiModel = {
  id: string
  zdr?: boolean
  pricing?: { prompt?: string; completion?: string; input_cache_read?: string }
}

const URL = 'https://api.kukerjain.dev/v1/models'
const TTL_MS = 5 * 60 * 1000
let cached: { at: number; stats: ModelStats } | null = null

const perMillion = (v: string | undefined): number => Math.round(Number(v ?? 0) * 1e6 * 1e6) / 1e6

export function computeStats(models: ApiModel[]): ModelStats {
  const isFree = (m: ApiModel) => Number(m.pricing?.prompt) === 0 && Number(m.pricing?.completion) === 0
  const zdrIds = new Set(models.filter((m) => m.zdr).map((m) => m.id))
  const pick = (want: string[], pool: (m: ApiModel) => boolean, fallback: string[]) => {
    const ok = want.filter((id) => models.some((m) => m.id === id && pool(m)))
    return ok.length >= 4 ? ok : fallback
  }
  const haiku = models.find((m) => m.id === FALLBACK_STATS.cache.slug)
  const hasCache = haiku && Number(haiku.pricing?.input_cache_read) > 0 && Number(haiku.pricing?.prompt) > 0
  return {
    total: models.length,
    zdr: zdrIds.size,
    free: models.filter(isFree).length,
    cache: hasCache
      ? { slug: haiku.id, inputUsd: perMillion(haiku.pricing?.prompt), cacheReadUsd: perMillion(haiku.pricing?.input_cache_read) }
      : FALLBACK_STATS.cache,
    zdrSample: pick(FALLBACK_STATS.zdrSample, (m) => !!m.zdr, FALLBACK_STATS.zdrSample),
    freeSample: pick(FALLBACK_STATS.freeSample, isFree, FALLBACK_STATS.freeSample),
    live: true,
  }
}

export async function getModelStats(): Promise<ModelStats> {
  if (cached && Date.now() - cached.at < TTL_MS) return cached.stats
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 3000)
    const res = await fetch(URL, { signal: ctrl.signal, headers: { accept: 'application/json' } })
    clearTimeout(timer)
    if (!res.ok) throw new Error(String(res.status))
    const json = (await res.json()) as { data?: ApiModel[] }
    if (!json.data || json.data.length < 10) throw new Error('data tidak lengkap')
    const stats = computeStats(json.data)
    cached = { at: Date.now(), stats }
    return stats
  } catch {
    return cached?.stats ?? FALLBACK_STATS
  }
}
