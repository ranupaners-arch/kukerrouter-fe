/**
 * Static sample data for the dashboard previews. Nothing here is fetched and
 * no key is real: prefixes are masked placeholders such as `sk-rk-••••a91f`.
 */

export const SAMPLE_BRAND = 'KukerKey'
export const SAMPLE_API_BASE = 'https://api.kukerjain.dev/v1'
export const SAMPLE_BALANCE_RP = 128_500
/** Rupiah per 1 USD, used to turn a top-up into dollar credit. */
export const SAMPLE_RATE_IDR_PER_USD = 18_200

export interface SampleKey {
  id: string
  name: string
  /** Masked prefix, never a secret. */
  keyPrefix: string
  /** Batas pemakaian kredit dalam Rupiah; null berarti tanpa batas. */
  limitRp: number | null
  usageRp: number
  /** Model slugs the key may call; empty means every model. */
  allowedModels: string[]
  /** Relative time, null when the key was never used. */
  lastUsed: string | null
  expiresOn?: string
  ipRestricted?: boolean
  redactSecrets?: boolean
}

export const SAMPLE_KEYS: SampleKey[] = [
  {
    id: 'k1',
    name: 'production',
    keyPrefix: 'sk-rk-••••a91f',
    limitRp: 200_000,
    usageRp: 84_200,
    allowedModels: ['kukerouter-free', 'qwen3.8-flash', 'gpt-5.4-mini'],
    lastUsed: '2 menit lalu',
    ipRestricted: true,
  },
  {
    id: 'k2',
    name: 'staging-agent',
    keyPrefix: 'sk-rk-••••7c3d',
    limitRp: 50_000,
    usageRp: 49_100,
    allowedModels: ['kukerouter-free'],
    lastUsed: '1 jam lalu',
    redactSecrets: true,
  },
  {
    id: 'k3',
    name: 'laptop-claude',
    keyPrefix: 'sk-rk-••••e04b',
    limitRp: null,
    usageRp: 11_300,
    allowedModels: [],
    lastUsed: null,
    expiresOn: '11 Jan 2027',
  },
]

export interface SampleUsageLog {
  id: string
  time: string
  model: string
  /** Key name, or null for a request sent from the playground. */
  key: string | null
  status: 200 | 429
  promptTokens: number
  cachedTokens: number
  completionTokens: number
  costUsd: number
  latencyMs: number
  streamed: boolean
}

export const SAMPLE_USAGE_LOGS: SampleUsageLog[] = [
  { id: 'l1', time: '12 Des 19:42', model: 'kukerouter-free', key: 'production', status: 200, promptTokens: 1_240, cachedTokens: 512, completionTokens: 386, costUsd: 0, latencyMs: 940, streamed: true },
  { id: 'l2', time: '12 Des 19:38', model: 'gpt-5.4-mini', key: 'production', status: 200, promptTokens: 3_870, cachedTokens: 0, completionTokens: 904, costUsd: 0.0084, latencyMs: 2_310, streamed: true },
  { id: 'l3', time: '12 Des 19:31', model: 'qwen3.8-flash', key: 'production', status: 429, promptTokens: 0, cachedTokens: 0, completionTokens: 0, costUsd: 0, latencyMs: 85, streamed: false },
  { id: 'l4', time: '12 Des 19:12', model: 'claude-haiku-5-5', key: 'laptop-claude', status: 200, promptTokens: 8_915, cachedTokens: 7_200, completionTokens: 1_460, costUsd: 0.0019, latencyMs: 3_120, streamed: true },
  { id: 'l5', time: '12 Des 18:57', model: 'kukerouter-free', key: null, status: 200, promptTokens: 220, cachedTokens: 0, completionTokens: 512, costUsd: 0, latencyMs: 1_480, streamed: true },
  { id: 'l6', time: '12 Des 18:40', model: 'glm-5.3-flash', key: 'staging-agent', status: 200, promptTokens: 2_050, cachedTokens: 0, completionTokens: 618, costUsd: 0.0002, latencyMs: 760, streamed: false },
  { id: 'l7', time: '12 Des 18:22', model: 'gpt-5.4-mini', key: 'production', status: 200, promptTokens: 1_102, cachedTokens: 0, completionTokens: 277, costUsd: 0.0025, latencyMs: 1_050, streamed: false },
  { id: 'l8', time: '12 Des 17:58', model: 'deepseek-v4-flash', key: 'staging-agent', status: 200, promptTokens: 5_430, cachedTokens: 1_024, completionTokens: 1_102, costUsd: 0.0012, latencyMs: 2_740, streamed: true },
]

export type SampleTopupStatus = 'completed' | 'pending' | 'failed' | 'expired'

export interface SampleTopup {
  id: string
  date: string
  amountRp: number
  creditUsd: number
  status: SampleTopupStatus
  method: string
}

export const SAMPLE_TOPUPS: SampleTopup[] = [
  { id: 't1', date: '10 Des 2026', amountRp: 100_000, creditUsd: 5.49, status: 'completed', method: 'QRIS' },
  { id: 't2', date: '02 Des 2026', amountRp: 50_000, creditUsd: 2.75, status: 'completed', method: 'QRIS' },
  { id: 't3', date: '28 Nov 2026', amountRp: 500_000, creditUsd: 27.47, status: 'pending', method: 'QRIS' },
  { id: 't4', date: '15 Nov 2026', amountRp: 10_000, creditUsd: 0.55, status: 'failed', method: 'QRIS' },
]

export interface SampleModel {
  slug: string
  name: string
  provider: string
  /** Context window in tokens. */
  context: number
  /** USD per 1M input tokens. */
  inputUsd: number
  /** USD per 1M output tokens. */
  outputUsd: number
  free: boolean
}

/** Slugs, providers, prices and context sizes mirror GET /v1/models (context 0 = not published). */
export const SAMPLE_MODELS: SampleModel[] = [
  { slug: 'kukerouter-free', name: 'KukerRouter Free', provider: 'OpenRouter', context: 0, inputUsd: 0, outputUsd: 0, free: true },
  { slug: 'gpt-5.4-mini', name: 'GPT-5.4 mini', provider: 'OpenAI', context: 272_000, inputUsd: 0.9, outputUsd: 5.4, free: false },
  { slug: 'claude-haiku-5-5', name: 'Claude Haiku 5.5', provider: 'Anthropic', context: 1_000_000, inputUsd: 0.12, outputUsd: 0.6, free: false },
  { slug: 'gemini/gemini-3.5-flash', name: 'Gemini 3.5 Flash', provider: 'Google', context: 1_048_576, inputUsd: 1.8, outputUsd: 10.8, free: false },
  { slug: 'deepseek-v4-flash', name: 'DeepSeek V4 Flash', provider: 'DeepSeek', context: 1_000_000, inputUsd: 0.126, outputUsd: 0.504, free: false },
  { slug: 'qwen3.8-flash', name: 'Qwen 3.8 Flash', provider: 'Alibaba', context: 991_808, inputUsd: 0.18, outputUsd: 0.564, free: false },
  { slug: 'glm-5.3-flash', name: 'GLM 5.3 Flash', provider: 'Z.AI', context: 1_000_000, inputUsd: 0.0156, outputUsd: 0.2376, free: false },
  { slug: 'gpt-oss-120b:free', name: 'GPT-OSS 120B', provider: 'OpenAI', context: 0, inputUsd: 0, outputUsd: 0, free: true },
]

export interface SamplePaymentMethod {
  id: string
  label: string
  /** Processing fee as a fraction of the amount. */
  feeRate: number
  /** Flat processing fee in rupiah. */
  feeFlatRp: number
}

/** QRIS is the only top-up method. */
export const SAMPLE_PAYMENT_METHODS: SamplePaymentMethod[] = [
  { id: 'qris', label: 'QRIS', feeRate: 0.007, feeFlatRp: 0 },
]
