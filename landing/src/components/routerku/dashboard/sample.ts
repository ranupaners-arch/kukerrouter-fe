/**
 * Static sample data for the dashboard previews. Nothing here is fetched and
 * no key is real: prefixes are masked placeholders such as `sk-rk-••••a91f`.
 */

export const SAMPLE_BRAND = 'routerKu'
export const SAMPLE_API_BASE = 'https://api.kukerjain.dev/v1'
export const SAMPLE_BALANCE_RP = 128_500
/** Rupiah per 1 USD, used to turn a top-up into dollar credit. */
export const SAMPLE_RATE_IDR_PER_USD = 16_000

export interface SampleKey {
  id: string
  name: string
  /** Masked prefix, never a secret. */
  keyPrefix: string
  /** Credit limit in USD; null means no limit. */
  limitUsd: number | null
  usageUsd: number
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
    limitUsd: 20,
    usageUsd: 8.42,
    allowedModels: ['kukerouter-free', 'qwen-2.5-coder', 'gpt-4o-mini'],
    lastUsed: '2 menit lalu',
    ipRestricted: true,
  },
  {
    id: 'k2',
    name: 'staging-agent',
    keyPrefix: 'sk-rk-••••7c3d',
    limitUsd: 5,
    usageUsd: 4.91,
    allowedModels: ['kukerouter-free'],
    lastUsed: '1 jam lalu',
    redactSecrets: true,
  },
  {
    id: 'k3',
    name: 'laptop-claude',
    keyPrefix: 'sk-rk-••••e04b',
    limitUsd: null,
    usageUsd: 1.13,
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
  { id: 'l2', time: '12 Des 19:38', model: 'gpt-4o-mini', key: 'production', status: 200, promptTokens: 3_870, cachedTokens: 0, completionTokens: 904, costUsd: 0.0011, latencyMs: 2_310, streamed: true },
  { id: 'l3', time: '12 Des 19:31', model: 'qwen-2.5-coder', key: 'production', status: 429, promptTokens: 0, cachedTokens: 0, completionTokens: 0, costUsd: 0, latencyMs: 85, streamed: false },
  { id: 'l4', time: '12 Des 19:12', model: 'claude-3.5-haiku', key: 'laptop-claude', status: 200, promptTokens: 8_915, cachedTokens: 7_200, completionTokens: 1_460, costUsd: 0.0061, latencyMs: 3_120, streamed: true },
  { id: 'l5', time: '12 Des 18:57', model: 'kukerouter-free', key: null, status: 200, promptTokens: 220, cachedTokens: 0, completionTokens: 512, costUsd: 0, latencyMs: 1_480, streamed: true },
  { id: 'l6', time: '12 Des 18:40', model: 'llama-3.1-8b', key: 'staging-agent', status: 200, promptTokens: 2_050, cachedTokens: 0, completionTokens: 618, costUsd: 0.0003, latencyMs: 760, streamed: false },
  { id: 'l7', time: '12 Des 18:22', model: 'gpt-4o-mini', key: 'production', status: 200, promptTokens: 1_102, cachedTokens: 0, completionTokens: 277, costUsd: 0.0003, latencyMs: 1_050, streamed: false },
  { id: 'l8', time: '12 Des 17:58', model: 'qwen-2.5-coder', key: 'staging-agent', status: 200, promptTokens: 5_430, cachedTokens: 1_024, completionTokens: 1_102, costUsd: 0.0016, latencyMs: 2_740, streamed: true },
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
  { id: 't1', date: '10 Des 2026', amountRp: 100_000, creditUsd: 6.25, status: 'completed', method: 'QRIS' },
  { id: 't2', date: '02 Des 2026', amountRp: 50_000, creditUsd: 3.13, status: 'completed', method: 'QRIS' },
  { id: 't3', date: '28 Nov 2026', amountRp: 500_000, creditUsd: 31.25, status: 'pending', method: 'Virtual Account BCA' },
  { id: 't4', date: '15 Nov 2026', amountRp: 10_000, creditUsd: 0.63, status: 'failed', method: 'GoPay' },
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

export const SAMPLE_MODELS: SampleModel[] = [
  { slug: 'kukerouter-free', name: 'KukerRouter Free', provider: 'KukerJain', context: 32_000, inputUsd: 0, outputUsd: 0, free: true },
  { slug: 'llama-3.1-8b', name: 'Llama 3.1 8B', provider: 'Meta', context: 131_072, inputUsd: 0.05, outputUsd: 0.08, free: false },
  { slug: 'gemma-2-9b', name: 'Gemma 2 9B', provider: 'Google', context: 8_192, inputUsd: 0.07, outputUsd: 0.07, free: false },
  { slug: 'qwen-2.5-coder', name: 'Qwen 2.5 Coder 32B', provider: 'Alibaba', context: 32_768, inputUsd: 0.18, outputUsd: 0.18, free: false },
  { slug: 'deepseek-v3', name: 'DeepSeek V3', provider: 'DeepSeek', context: 65_536, inputUsd: 0.27, outputUsd: 1.1, free: false },
  { slug: 'gpt-4o-mini', name: 'GPT-4o mini', provider: 'OpenAI', context: 128_000, inputUsd: 0.15, outputUsd: 0.6, free: false },
  { slug: 'claude-3.5-haiku', name: 'Claude 3.5 Haiku', provider: 'Anthropic', context: 200_000, inputUsd: 0.8, outputUsd: 4, free: false },
  { slug: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash', provider: 'Google', context: 1_048_576, inputUsd: 0.1, outputUsd: 0.4, free: false },
]

export interface SamplePaymentMethod {
  id: string
  label: string
  /** Processing fee as a fraction of the amount. */
  feeRate: number
  /** Flat processing fee in rupiah. */
  feeFlatRp: number
}

/** QRIS is first and selected by default. */
export const SAMPLE_PAYMENT_METHODS: SamplePaymentMethod[] = [
  { id: 'qris', label: 'QRIS', feeRate: 0.007, feeFlatRp: 0 },
  { id: 'va-bca', label: 'Virtual Account BCA', feeRate: 0, feeFlatRp: 4_000 },
  { id: 'gopay', label: 'E-Wallet GoPay', feeRate: 0.02, feeFlatRp: 0 },
]
