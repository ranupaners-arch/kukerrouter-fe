import type { CSSProperties } from 'react'

/**
 * Logo provider/tools dari @lobehub/icons-static-svg (MIT), disimpan di public/logos.
 * Dirender dengan CSS mask supaya warnanya mengikuti `color` (abu-abu default, warna merek saat hover).
 * Inline style semua, jadi aman dipakai di luar maupun di dalam Shadow DOM dashboard.
 */
export type LogoId =
  | 'openai' | 'anthropic' | 'gemini' | 'deepseek' | 'qwen' | 'zai' | 'mistral' | 'nvidia'
  | 'grok' | 'kimi' | 'minimax' | 'xiaomimimo' | 'bytedance' | 'hunyuan'
  | 'claudecode' | 'codex' | 'opencode' | 'cursor' | 'cline' | 'n8n' | 'openwebui' | 'langchain' | 'vercel'

/** Warna merek untuk hover (merek yang logonya hitam memakai hitam). */
export const LOGO_BRAND: Record<LogoId, string> = {
  openai: '#0b0b0f',
  anthropic: '#d97757',
  gemini: '#3186ff',
  deepseek: '#4d6bfe',
  qwen: '#615ced',
  zai: '#0b0b0f',
  mistral: '#fa520f',
  nvidia: '#74b71b',
  grok: '#0b0b0f',
  kimi: '#1783ff',
  minimax: '#f23f5d',
  xiaomimimo: '#ff6900',
  bytedance: '#325ab4',
  hunyuan: '#0055e9',
  claudecode: '#d97757',
  codex: '#7a9dff',
  opencode: '#0b0b0f',
  cursor: '#0b0b0f',
  cline: '#323b43',
  n8n: '#ea4b71',
  openwebui: '#0b0b0f',
  langchain: '#7fc8ff',
  vercel: '#0b0b0f',
}

/** 14 provider yang benar-benar muncul di GET /v1/models, urutan tampil di marquee. */
export const PROVIDERS: { id: LogoId; name: string }[] = [
  { id: 'openai', name: 'OpenAI' },
  { id: 'anthropic', name: 'Anthropic' },
  { id: 'gemini', name: 'Google Gemini' },
  { id: 'deepseek', name: 'DeepSeek' },
  { id: 'qwen', name: 'Qwen' },
  { id: 'zai', name: 'Z.AI GLM' },
  { id: 'mistral', name: 'Mistral' },
  { id: 'nvidia', name: 'NVIDIA' },
  { id: 'grok', name: 'xAI Grok' },
  { id: 'kimi', name: 'Kimi' },
  { id: 'minimax', name: 'MiniMax' },
  { id: 'xiaomimimo', name: 'Xiaomi MiMo' },
  { id: 'bytedance', name: 'ByteDance Seed' },
  { id: 'hunyuan', name: 'Tencent Hunyuan' },
]

/** Tebak logo dari slug model (mengikuti nama model di /v1/models). */
export function logoForSlug(slug: string): LogoId | null {
  const s = slug.toLowerCase().replace(/^(models|gemini|nvidia|mistralai|thinkingmachines)\//, (m) => (m.startsWith('gemini') ? 'gemini-' : m))
  if (/^(gpt|openai|o\d|text-embedding)/.test(s)) return 'openai'
  if (s.startsWith('claude')) return 'anthropic'
  if (s.startsWith('gemini') || s.startsWith('models/gemini')) return 'gemini'
  if (s.startsWith('deepseek')) return 'deepseek'
  if (s.startsWith('qwen')) return 'qwen'
  if (s.startsWith('glm')) return 'zai'
  if (s.startsWith('mistral')) return 'mistral'
  if (s.startsWith('nemotron') || s.startsWith('nvidia')) return 'nvidia'
  if (s.startsWith('grok')) return 'grok'
  if (s.startsWith('kimi')) return 'kimi'
  if (s.startsWith('minimax')) return 'minimax'
  if (s.startsWith('mimo')) return 'xiaomimimo'
  if (s.startsWith('seed')) return 'bytedance'
  if (s.startsWith('hy')) return 'hunyuan'
  return null
}

export function ProviderLogo({
  id,
  size = 16,
  className,
  style,
}: {
  id: LogoId
  size?: number
  className?: string
  style?: CSSProperties
}) {
  const url = `url(/logos/${id}.svg)`
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        display: 'inline-block',
        flex: 'none',
        width: size,
        height: size,
        backgroundColor: 'currentColor',
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        ...style,
      }}
    />
  )
}

/** Logo model di samping slug; tanpa logo (mis. kukerouter-free) tampil huruf awal. */
export function ModelLogo({ slug, size = 16, className }: { slug: string; size?: number; className?: string }) {
  const id = logoForSlug(slug)
  if (id) return <ProviderLogo id={id} size={size} className={className} />
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        display: 'inline-flex',
        flex: 'none',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: 4,
        border: '1px solid currentColor',
        fontSize: Math.max(8, Math.round(size * 0.6)),
        fontWeight: 600,
        lineHeight: 1,
      }}
    >
      r
    </span>
  )
}
