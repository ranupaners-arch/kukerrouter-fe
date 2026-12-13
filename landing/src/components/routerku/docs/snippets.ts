import type { CodeTab } from './CodeTabs'

export const API_BASE = 'https://api.kukerjain.dev/v1'
export const API_BASE_ANTHROPIC = 'https://api.kukerjain.dev'

/** Contoh chat completions (cURL, Python, TypeScript) untuk satu model. Key selalu placeholder dari env. */
export function chatSnippet(model: string, prompt = 'Halo'): CodeTab[] {
  const m = JSON.stringify(model)
  const p = JSON.stringify(prompt)
  return [
    {
      lang: 'curl',
      code: `curl ${API_BASE}/chat/completions \\
  -H "Authorization: Bearer $ROUTERKU_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model": ${m}, "messages": [{"role": "user", "content": ${p}}]}'`,
    },
    {
      lang: 'python',
      code: `import os
from openai import OpenAI

client = OpenAI(base_url="${API_BASE}", api_key=os.environ["ROUTERKU_API_KEY"])
res = client.chat.completions.create(model=${m}, messages=[{"role": "user", "content": ${p}}])
print(res.choices[0].message.content)`,
    },
    {
      lang: 'ts',
      code: `import OpenAI from "openai";

const client = new OpenAI({ baseURL: "${API_BASE}", apiKey: process.env.ROUTERKU_API_KEY });
const res = await client.chat.completions.create({ model: ${m}, messages: [{ role: "user", content: ${p} }] });
console.log(res.choices[0].message.content);`,
    },
  ]
}
