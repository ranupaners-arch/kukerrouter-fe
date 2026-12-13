import { Tabs } from '@cloudflare/kumo'
import { CheckIcon, CopyIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { SAMPLE_API_BASE } from './sample'

/** Dark code panel with a copy button and a language label. */
export function CodeSample({ code, lang, className }: { code: string; lang?: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }
  return (
    <div className={`group relative overflow-hidden rounded-lg border border-kumo-line bg-neutral-950 ${className ?? ''}`}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-xs text-neutral-400">{lang}</span>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1 rounded px-1.5 py-0.5 text-xs text-neutral-400 hover:bg-white/10 hover:text-white"
          aria-label="Salin kode"
        >
          {copied ? <CheckIcon /> : <CopyIcon />} {copied ? 'Tersalin' : 'Salin'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-neutral-100">
        <code>{code}</code>
      </pre>
    </div>
  )
}

const SNIPPETS: Record<'curl' | 'python' | 'node', { label: string; code: string }> = {
  curl: {
    label: 'curl',
    code: `curl ${SAMPLE_API_BASE}/chat/completions \\
  -H "Authorization: Bearer $ROUTERKU_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "kukerouter-free",
    "messages": [{"role": "user", "content": "Halo"}]
  }'`,
  },
  python: {
    label: 'Python',
    code: `import os
from openai import OpenAI

client = OpenAI(
    base_url="${SAMPLE_API_BASE}",
    api_key=os.environ["ROUTERKU_API_KEY"],
)

resp = client.chat.completions.create(
    model="kukerouter-free",
    messages=[{"role": "user", "content": "Halo"}],
)
print(resp.choices[0].message.content)`,
  },
  node: {
    label: 'Node.js',
    code: `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "${SAMPLE_API_BASE}",
  apiKey: process.env.ROUTERKU_API_KEY,
});

const resp = await client.chat.completions.create({
  model: "kukerouter-free",
  messages: [{ role: "user", content: "Halo" }],
});
console.log(resp.choices[0].message.content);`,
  },
}

type Lang = keyof typeof SNIPPETS

/** Same request in three languages, with the base URL and the API key read from the ROUTERKU_API_KEY env var. */
export function CodeSamplePreview({ className, defaultLang = 'curl' }: { className?: string; defaultLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(defaultLang)
  const snippet = SNIPPETS[lang]
  return (
    <div className={`space-y-3 ${className ?? ''}`}>
      <Tabs
        size="sm"
        value={lang}
        onValueChange={(v) => {
          if (v === 'curl' || v === 'python' || v === 'node') setLang(v)
        }}
        tabs={[
          { value: 'curl', label: 'curl' },
          { value: 'python', label: 'Python' },
          { value: 'node', label: 'Node.js' },
        ]}
      />
      <CodeSample code={snippet.code} lang={snippet.label} />
    </div>
  )
}
