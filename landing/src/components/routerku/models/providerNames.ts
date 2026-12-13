/**
 * Nama tampilan penyedia dari owned_by mentah di API. Nilai yang tidak ada di sini tampil apa adanya.
 * Model tanpa owned_by masuk grup "Lainnya". Nama yang ditandai "perlu dicek" belum dikonfirmasi Ranupane.
 */
const NAMES: Record<string, string> = {
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  gemini: 'Google Gemini',
  deepseek: 'DeepSeek',
  alibaba: 'Alibaba',
  qwen: 'Qwen',
  byteplus: 'BytePlus',
  nvidia: 'NVIDIA',
  'z.ai': 'Z.AI',
  tencent: 'Tencent',
  mimo: 'Xiaomi MiMo',
  typesafe: 'TypeSafe',
  liquid: 'Liquid AI',
  meta: 'Meta',
  minimax: 'MiniMax',
  moonshoot: 'Moonshot AI', // perlu dicek: nilai API "moonshoot"
  openrouter: 'OpenRouter',
  xai: 'xAI',
}

export const OTHER_PROVIDER = 'Lainnya'

/** Kunci grup penyedia (owned_by mentah, atau "" untuk Lainnya). */
export const providerKey = (ownedBy: string) => ownedBy.trim().toLowerCase()

export function providerName(ownedBy: string): string {
  const k = providerKey(ownedBy)
  if (!k) return OTHER_PROVIDER
  return NAMES[k] ?? ownedBy
}
