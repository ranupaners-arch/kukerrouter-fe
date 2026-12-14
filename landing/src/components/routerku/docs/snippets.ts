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
  -H "Authorization: Bearer $KUKERKEY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model": ${m}, "messages": [{"role": "user", "content": ${p}}]}'`,
    },
    {
      lang: 'python',
      code: `import os
from openai import OpenAI

client = OpenAI(base_url="${API_BASE}", api_key=os.environ["KUKERKEY_API_KEY"])
res = client.chat.completions.create(model=${m}, messages=[{"role": "user", "content": ${p}}])
print(res.choices[0].message.content)`,
    },
    {
      lang: 'ts',
      code: `import OpenAI from "openai";

const client = new OpenAI({ baseURL: "${API_BASE}", apiKey: process.env.KUKERKEY_API_KEY });
const res = await client.chat.completions.create({ model: ${m}, messages: [{ role: "user", content: ${p} }] });
console.log(res.choices[0].message.content);`,
    },
  ]
}

/** Contoh Anthropic Messages (cURL, Python, TypeScript). Base URL tanpa /v1. */
export function messagesSnippet(model: string): CodeTab[] {
  const m = JSON.stringify(model)
  return [
    {
      lang: 'curl',
      code: `curl ${API_BASE_ANTHROPIC}/v1/messages \\
  -H "x-api-key: $KUKERKEY_API_KEY" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{"model": ${m}, "max_tokens": 512, "messages": [{"role": "user", "content": "Halo"}]}'`,
    },
    {
      lang: 'python',
      code: `import os
from anthropic import Anthropic

client = Anthropic(base_url="${API_BASE_ANTHROPIC}", api_key=os.environ["KUKERKEY_API_KEY"])
msg = client.messages.create(model=${m}, max_tokens=512, messages=[{"role": "user", "content": "Halo"}])
print(msg.content[0].text)`,
    },
    {
      lang: 'ts',
      code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ baseURL: "${API_BASE_ANTHROPIC}", apiKey: process.env.KUKERKEY_API_KEY });
const msg = await client.messages.create({ model: ${m}, max_tokens: 512, messages: [{ role: "user", content: "Halo" }] });
console.log(msg.content[0].type === "text" ? msg.content[0].text : msg.content[0]);`,
    },
  ]
}

/** Contoh streaming chat completions. */
export function streamSnippet(model: string): CodeTab[] {
  const m = JSON.stringify(model)
  return [
    {
      lang: 'curl',
      code: `curl -N ${API_BASE}/chat/completions \\
  -H "Authorization: Bearer $KUKERKEY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model": ${m}, "stream": true, "messages": [{"role": "user", "content": "Ceritakan pantun pendek"}]}'`,
    },
    {
      lang: 'python',
      code: `import os
from openai import OpenAI

client = OpenAI(base_url="${API_BASE}", api_key=os.environ["KUKERKEY_API_KEY"])
stream = client.chat.completions.create(
    model=${m},
    messages=[{"role": "user", "content": "Ceritakan pantun pendek"}],
    stream=True,
)
for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)`,
    },
    {
      lang: 'ts',
      code: `import OpenAI from "openai";

const client = new OpenAI({ baseURL: "${API_BASE}", apiKey: process.env.KUKERKEY_API_KEY });
const stream = await client.chat.completions.create({
  model: ${m},
  messages: [{ role: "user", content: "Ceritakan pantun pendek" }],
  stream: true,
});
for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
}`,
    },
  ]
}

/** GET /v1/models: publik, tanpa key. */
export function modelsSnippet(): CodeTab[] {
  return [
    { lang: 'curl', code: `curl ${API_BASE}/models` },
    {
      lang: 'python',
      code: `import requests

res = requests.get("${API_BASE}/models", timeout=10)
for m in res.json()["data"]:
    print(m["id"], m["mode"])`,
    },
    {
      lang: 'ts',
      code: `const res = await fetch("${API_BASE}/models");
const { data } = await res.json();
for (const m of data) console.log(m.id, m.mode);`,
    },
  ]
}

/** Contoh embeddings. */
export function embeddingSnippet(model: string): CodeTab[] {
  const m = JSON.stringify(model)
  return [
    {
      lang: 'curl',
      code: `curl ${API_BASE}/embeddings \\
  -H "Authorization: Bearer $KUKERKEY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model": ${m}, "input": ["halo", "dunia"]}'`,
    },
    {
      lang: 'python',
      code: `import os
from openai import OpenAI

client = OpenAI(base_url="${API_BASE}", api_key=os.environ["KUKERKEY_API_KEY"])
res = client.embeddings.create(model=${m}, input=["halo", "dunia"])
print(len(res.data[0].embedding))`,
    },
    {
      lang: 'ts',
      code: `import OpenAI from "openai";

const client = new OpenAI({ baseURL: "${API_BASE}", apiKey: process.env.KUKERKEY_API_KEY });
const res = await client.embeddings.create({ model: ${m}, input: ["halo", "dunia"] });
console.log(res.data[0].embedding.length);`,
    },
  ]
}

/** Contoh decisions (bentuk body dari dokumentasi dashboard). */
export function decisionSnippet(model: string): CodeTab[] {
  const body = {
    model,
    input: 'Pelanggan: saya ditagih dua kali untuk pesanan #4411, tolong refund satu hari ini.',
    questions: [{ type: 'predicate', name: 'is_refund', instructions: 'Apakah pelanggan meminta refund?' }],
  }
  const json = JSON.stringify(body, null, 2)
  return [
    {
      lang: 'curl',
      code: `curl ${API_BASE}/decisions \\
  -H "Authorization: Bearer $KUKERKEY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '${json.replace(/'/g, "'\\''")}'`,
    },
    {
      lang: 'python',
      code: `import os, requests

res = requests.post(
    "${API_BASE}/decisions",
    headers={"Authorization": f"Bearer {os.environ['KUKERKEY_API_KEY']}"},
    json=${json.replace(/\n/g, '\n    ')},
    timeout=30,
)
print(res.json()["answers"])`,
    },
    {
      lang: 'ts',
      code: `const res = await fetch("${API_BASE}/decisions", {
  method: "POST",
  headers: { Authorization: \`Bearer \${process.env.KUKERKEY_API_KEY}\`, "Content-Type": "application/json" },
  body: JSON.stringify(${json.replace(/\n/g, '\n  ')}),
});
console.log((await res.json()).answers);`,
    },
  ]
}
