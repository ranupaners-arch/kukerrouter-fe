# AGENTS.md — aturan untuk coding agent

Repo ini fork dari [ariaseta/sumorouter-fe](https://github.com/ariaseta/sumorouter-fe), dipakai sebagai dashboard **Kukerjain API**. Tugas utama agent di sini: **mengubah tampilan, bukan logic atau backend.** Baca file ini sebelum menyentuh apa pun. Repo ini **PUBLIC**.

## Peta repo

| Path | Isi | Boleh diubah? |
| --- | --- | --- |
| `src/index.css`, `src/styles/` | Tailwind + token tema (CSS variables) | ✅ tempat utama untuk tema |
| `src/assets/`, `public/` | Font, logo, favicon, gambar statis | ✅ |
| `src/i18n/id.ts`, `src/i18n/en.ts` | Teks UI (copy) | ✅ ubah isi teks saja, jangan ubah key |
| `src/components/ui.tsx`, `Layout.tsx`, `Packages.tsx`, `ModelChips.tsx`, `CodeSample.tsx`, `Capabilities.tsx` | Komponen tampilan | ⚠️ className/markup saja, jangan sentuh hook, props, atau handler |
| `src/pages/*.tsx` | Halaman | ⚠️ className, layout, dan teks saja |
| `src/lib/*`, `src/pages/playground/{stream,history,attachments,types}.ts` | API client, auth, react-query, format, stream, storage | ⛔ jangan |
| `src/App.tsx`, `src/main.tsx` | Routing dan provider | ⛔ jangan |
| `functions/`, `cloudflare/`, `wrangler.toml` | Proxy `/api` dan `/v1`, config Cloudflare Pages | ⛔ jangan |
| `vite.config.ts`, `scripts/hosting.mjs`, `netlify.toml`, `vercel.json`, `nginx.conf`, `real-ip.sh`, `Dockerfile` | Build, proxy, hosting | ⛔ jangan |
| `package.json`, `package-lock.json`, `tsconfig*.json`, `.env*` | Dependency, script, env | ⛔ jangan |
| `.github/` | CI | ⛔ jangan |
| `deploy/worker/`, `.github/workflows/deploy-worker.yml` | Worker + deploy dashboard ke Cloudflare (api.kukerjain.dev) | ⛔ jangan |
| `landing/` | Paket terpisah (TanStack Start) | ⛔ jangan dicampur dengan dashboard |

## Scope: visual only

Boleh: styling, layout, tipografi, warna, radius, spacing, ikon, teks/copy, aset statis (font, logo, favicon).

**Tidak boleh diubah tanpa persetujuan eksplisit dari Ranupane:**

- data fetching, hook react-query dan query key, API client (`src/lib/api.ts`)
- auth, token, session (`src/lib/auth.tsx`), routing (`src/App.tsx`)
- state, validasi dan submit form, penanganan env
- proxy `/api` dan `/v1` (`functions/`, `cloudflare/proxy.js`, proxy di `vite.config.ts`), `wrangler.toml`
- script di `package.json`
- key localStorage (`sumorouter.*`), nama field API, key i18n

Satu-satunya pengecualian copy di file logic: nama brand default di `src/lib/branding.tsx` (fallback sebelum `/api/branding` termuat). Ubah string-nya saja.

Kalau perubahan tampilan ternyata butuh sentuh file yang ⛔, **berhenti dan tanya Ranupane**.

## Cara tema (biar gampang merge dari upstream)

1. Tema lewat **CSS variables / token** di `src/styles/kukerjain.css` (di-import dari `src/index.css`). Kumo (`@cloudflare/kumo`) membaca token `--color-kumo-*`; override di sana, jangan ganti komponen Kumo.
2. Utamakan token, selector CSS, atau wrapper style dibanding edit file upstream. Diff di file upstream harus **sekecil mungkin** (idealnya 1–3 baris per file).
3. Jangan rename atau pindahkan file upstream.
4. Pertahankan komponen Kumo; atur tampilannya, jangan ganti dengan komponen lain.
5. Nama brand di UI: **Kukerjain API**. Nama asli dari `/api/branding` (diatur admin di Settings → General), jangan hardcode di banyak tempat.

## Sync dari upstream

```bash
git remote add upstream https://github.com/ariaseta/sumorouter-fe.git   # sekali saja
git fetch upstream
git checkout -b chore/sync-upstream main
git merge upstream/main          # selesaikan konflik; dahulukan logic upstream, pasang ulang tema kita
npm ci && npm run build
```

Folder `landing/` bukan bagian upstream, jadi tidak ikut konflik. Jangan push langsung ke `main`; buka PR.

## Aturan umum

- **Jangan** tambah atau hapus dependency tanpa tanya dulu.
- **Jangan** hapus fitur yang ada; adaptasi tampilannya.
- `landing/` itu paket terpisah: jangan impor kode landing ke dashboard atau sebaliknya.
- Repo **public**: jangan pernah commit `.env`, key, token, password, atau data customer. Jangan commit aset berlisensi/berbayar atau konten klien privat.
- Font dan aset harus bebas lisensi (mis. OFL) dan dicatat sumbernya.

## Sebelum bilang selesai

1. `npm run build` di root (dashboard) **harus lolos**.
2. `npm run build` di `landing/` **harus lolos** (`cd landing && npm ci && npm run build`).
3. Cek tampilan light dan dark, desktop dan mobile. Tunjukkan screenshot **before/after** ke Ranupane **sebelum merge**.
4. Pastikan `git diff` tidak menyentuh file ⛔ di tabel atas.

## Commit dan deploy

- Author: **Ranupane Rimba Argana <ranupaners@gmail.com>**.
- Conventional Commits **berbahasa Indonesia**: `tipe(scope): ringkasan imperatif`, ±50 karakter, huruf kecil, tanpa titik di akhir. Contoh: `style(tema): pasang token warna kukerjain`.
- Satu perubahan logis per commit; badan commit menjelaskan *kenapa*.
- **Tanpa** `Co-authored-by` dan tanpa atribusi agent.
- Deploy hanya lewat GitHub: push/merge ke `main` → GitHub Actions. **Jangan build atau deploy dari VPS.**
