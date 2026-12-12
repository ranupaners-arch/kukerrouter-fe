# Kukerjain API — Landing Page

Landing page untuk [Kukerjain API](https://api.kukerjain.dev), layanan API gateway
untuk mengakses 100+ model AI (Claude, GPT, Gemini, DeepSeek, dll.) lewat satu
API key dengan top-up saldo via QRIS.

## Stack

- [TanStack Start](https://tanstack.com/start) (React + Vite + Nitro)
- Tailwind CSS 4

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Build & deploy

```bash
npm run build
node .output/server/index.mjs
```

Output build adalah server Node mandiri (Nitro), bisa dijalankan di VPS sendiri
atau host Node mana pun. Untuk preset host tertentu (Vercel, Netlify, Cloudflare,
dll.) lihat https://v3.nitro.build/deploy.

## Struktur

- `src/routes/index.tsx` — halaman landing (hero, fitur, harga, cara kerja, FAQ)
- `src/routes/__root.tsx` — layout root, judul, dan meta
- `src/styles.css` — Tailwind CSS
