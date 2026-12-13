# PRD routerKu — Docs, Maklumat Inti & Tambahan, Switch Login→Dashboard

> Versi: rev. 2 — 13 Des 2026 (WIB) · Repo: `ranupaners-arch/routerku-fe` (PUBLIC) · Folder: `landing/` · Target: `https://router.kukerjain.dev`
> Ditulis dari clone baru `main` (commit `418406f`) + pengecekan langsung ke `api.kukerjain.dev` pada 13 Des 2026 ±11.30 WIB. Semua angka di bawah adalah snapshot hari itu; di situs semuanya harus diambil live, bukan di-hardcode.

> **Perubahan versi — rev. 2 (13 Des 2026, WIB).** Ditambah atas permintaan Ranupane: docs mengikuti pola **docs.yupi.ai.id**, dan katalog model + halaman konfigurasi per model mengikuti **models.yupi.ai.id**. Hasil studi rinci kedua situs ada di §14 dan folder `ref-yupi/`.
> - **Baru:** §7.3 arsitektur & anatomi docs (+ sidebar final), §7.4 katalog `/models`, §7.5 detail `/models/<id>`, §7.6 pemetaan field yupi → data routerKu (termasuk gap), §7.7 SEO/sitemap model, §7.8 acceptance, §14 catatan studi, Q16–Q25, fase **F1b**.
> - **Direvisi:** §0 (urutan fase), §1 (endpoint & kekhasan data baru), §3 (non-goals), §4 (desain, SEO, performa, tema, URL id model), §5 (label TURUNAN/GAP), §6.2–6.3, §7.1 (baris `/docs`, `/docs/models`, `/docs/api/models`, `/docs/api/embeddings`), §7.2 (komponen), §10 (Q4 + Q16–Q25), §11 (fase), §13 (belum terverifikasi).
> - **Digantikan:** (a) rujukan desain "meniru clerk.com/docs" di §4 → diganti pola yupi (§7.3); (b) isi halaman `/docs/models` (tabel katalog di docs) → pindah ke `/models` (§7.4), `/docs/models` jadi halaman pendek soal Model ID; (c) `LiveModelTable` dan `getDocsModels` (§7.2) → `ModelCatalog` dan `getModelCatalog`.
> - **Tidak berubah:** harga = markup Ranupane, tampil apa adanya dari backend; tidak pernah menyebut biaya/persen QRIS; brand "routerKu"; aturan commit/deploy (§12); hanya endpoint yang benar-benar ada.

---

## 0. Cara pakai PRD ini (untuk coding agent)

1. Beri agent **satu fase per sesi**, bukan seluruh PRD. Prompt pendek yang cukup: *"Baca PRD-routerku-docs.md bagian 1–5 dan 12 (konteks, aturan, legenda, aturan commit), lalu kerjakan HANYA Fase N (untuk F1/F1b tambah bagian 7.3–7.8). Jangan sentuh fase lain. Tunjukkan visual sebelum merge."*
2. Urutan fase (detail di §11): **F0** bersih-bersih & fondasi → **F1** docs P0 → **F1b** katalog model + detail model → **F2** maklumat inti + FAQ + kontak → **F3** legal (setelah isi dari Ranupane ada) → **F4** switch Login→Dashboard → **F5** docs P1/P2, changelog, status.
3. Tiap fase = 1 branch + 1 PR kecil. Agent berhenti dan tanya kalau ketemu sesuatu bertanda `[TBD: …]` atau yang ada di §10 (Open questions). **Dilarang mengarang** kebijakan, angka, nama, atau email.
4. Sebelum merge: `cd landing && npm ci && npm run build` harus lolos, lalu tunjukkan screenshot desktop + mobile (390 px) ke Ranupane. Merge hanya setelah dia bilang oke.
5. Aturan commit & deploy ada di §12 — wajib diikuti agent apa pun yang dipakai.

---

## 1. Konteks (terverifikasi)

| Hal | Fakta | Sumber cek |
|---|---|---|
| Brand | "routerKu" (landing). Backend branding masih `site_name: "RouterKu"` (K besar) | `GET /api/branding` |
| Stack landing | TanStack Start + Nitro (preset `cloudflare_module`) + Tailwind 4, Worker `routerku-landing`, custom domain `router.kukerjain.dev` | `landing/wrangler.jsonc`, `landing/package.json` |
| Deploy | Push ke `main` yang menyentuh `landing/**` → GitHub Actions `deploy-landing.yml` (build di GitHub, `wrangler deploy`) | `.github/workflows/deploy-landing.yml` |
| Halaman live | `/` dan `/pricing` (200). `/docs`, `/faq`, `/privacy`, `/terms`, `/status`, `/sitemap.xml`, `/llms.txt` → **404** | curl ke router.kukerjain.dev |
| Data live di landing | Server function + cache 5 menit + snapshot cadangan: `modelStats.ts` (/v1/models), `pricing/billingInfo.ts` (/api/billing/config), `pricing/modelPrices.ts` (/api/models + /v1/models) | kode repo |
| Docs | "Docs" di header, mobile nav, footer, dan 15 tombol di home semuanya menuju `#docs` yang **tidak punya target** | grep `#docs` |
| Support | `support@kukerjain.dev` sudah tampil di footer | `HomeFooter.tsx` |
| Login/daftar | `https://api.kukerjain.dev/login`, `/register` (200) | curl + kode |
| Pembayaran | Hanya QRIS (provider sumopod), Rp 10.000 – Rp 10.000.000, kurs acuan Rp 18.200/USD | `GET /api/billing/config` |
| Metode login | email+password: true, Google: true, pendaftaran: true, Turnstile: null | `GET /api/auth/methods` |

### Endpoint API yang **benar-benar ada** (dicek tanpa API key: 401 = ada, 404 = tidak ada)

| Endpoint | Hasil cek | Catatan |
|---|---|---|
| `POST /v1/chat/completions` | 401 (ada) | error gaya OpenAI |
| `POST /v1/responses` | 401 (ada) | |
| `POST /v1/messages` | 401 (ada) | error gaya Anthropic (`{"type":"error",…}`) |
| `POST /v1/messages/count_tokens` | 401 (ada) | |
| `POST /v1/embeddings` | 401 (ada) | |
| `POST /v1/decisions`, `POST /v1/systemone` | 401 (ada) | model decision `jev-1.13.0`, `jev-1.14.0` |
| `GET /v1/models` | **200 tanpa key** | publik; header `anthropic-version` → bentuk daftar Anthropic. Alias `/api/v1/models` juga 200 |
| `GET /v1/models/{id}` | 404 | jangan didokumentasikan |
| `GET /v1/key` | **401 tanpa key (ada)**; POST → 405 | rev. 2: belum ada di daftar awal. Bentuk respons tidak diketahui tanpa key → **jangan didokumentasikan** sebelum diuji (Q24) |
| `/v1/credits`, `/v1/usage`, `/v1/generation`, `/v1/rerank`, `/v1/images`, `/v1/videos`, `/v1/audio/speech`, `/v1/audio/transcriptions`, `/v1/audio/models`, `/v1/images/models` | 404 (GET & POST) | rev. 2: endpoint yang didokumentasikan docs.yupi.ai.id tetapi **tidak ada** di routerKu → tidak ada halaman docs-nya, tidak ada jenis model gambar/video/audio/rerank di katalog |
| `/v1/completions`, `/images/generations`, `/audio/*`, `/rerank`, `/moderations`, `/batches`, `/files` | 404 | **tidak ada** — jangan klaim "full OpenAI API" |
| CORS `/v1/*` | `access-control-allow-origin: *`, preflight GET,POST | bisa dipanggil dari browser (tapi jangan taruh key di frontend) |
| CORS `/api/models` | tidak ada header CORS untuk router.kukerjain.dev | tetap lewat server function |
| `/mcp` | GET → 400 "answers POST requests only" | MCP **admin** (menurut docs SumoRouter). **Jangan** didokumentasikan |
| `/admin` | panel admin | **Jangan** disebut di docs/landing |

### Katalog model (snapshot live 13 Des 2026, `/v1/models`)

82 model: 77 chat, 3 embedding, 2 decision · 13 gratis (harga prompt & completion = 0) · 56 ZDR · 56 reasoning · 59 vision · 69 punya harga cache-read · 13 punya harga konteks panjang (ambang 100K–272K token) · 1 punya harga off-peak (`deepseek-v4-pro`) · 4 punya label diskon dari backend (`-30%`, `-20%`) · limit per model: 27 model = 10 RPM / 100.000 TPM / 2 paralel, 55 model = tanpa limit per model (null).
Kekhasan data yang harus ditangani UI: `description` kosong di semua model; `context_length` null/0 di 26 model (tampilkan "—", jangan ditebak); id model bisa mengandung `/` dan `:` (mis. `gemini/gemini-3.5-flash`, `qwen3.8-27b:free`).
Tambahan rev. 2 (dicek 13 Des 2026, relevan untuk katalog/detail model §7.4–7.6): 20 id mengandung `/`, 17 mengandung `:`, 1 diawali `models/` (`models/gemini-flash-latest`); `name` = `id` di 81 dari 82 model (beda: `qwen3.8-flash`); `owned_by` kosong di 14 model dan 21 nilai mentah lain (mis. `moonshoot`, `mimo`, `z.ai`); `created` semua jatuh 10–12 Des 2026 (terlihat sebagai waktu sinkron, bukan tanggal rilis); **tidak ada** field output maks, tool calling, tokenizer, modalitas selain `supports_vision`, skor/benchmark, atau parameter per model; `/api/models` membawa `is_free`, `discount_label`/`discount_on`, `long_*`, `offpeak_*`, `cache_write_price_nano` (hanya 3 model) dan `user_rpm_limit`/`user_tpm_limit`/`user_max_parallel` (27 model); tiga model embedding (`text-embedding-3-small`, `text-embedding-3-large`, `gemini/gemini-embedding-001`) dan dua model decision (`jev-1.13.0`, `jev-1.14.0`) punya harga completion 0.

---

## 2. Temuan yang harus ditangani (risiko)

1. **Sisa clone Clerk masih LIVE di router.kukerjain.dev.** `/legal/privacy` dan `/legal/standard-terms` menayangkan teks hukum **Clerk, Inc.** di bawah domain kita; `/changelog` = "Clerk Changelog"; `/blog`, `/security`, `/contact`, `/billing`, `/mcp`, `/platform`, dst. = konten Clerk (±55 file rute dari `feat/landing-clone-clerk` ikut ter-merge). Membingungkan user, berisiko hukum/SEO, dan **bertabrakan** dengan halaman yang akan dibuat (`/changelog`, `/legal`, `/contact`). → F0, **perlu izin Ranupane** (Q1; aturan "jangan hapus tanpa izin").
2. **Tidak ada `sitemap.xml`**; `robots.txt` hanya berisi komentar content-signals (tanpa baris `Sitemap:`). Belum jelas apakah di-inject Cloudflare (di repo `landing/public/` tidak ada robots.txt) — **belum terverifikasi** (Q12).
3. Copy home "70+ model" vs API live **82**. Boleh (70+ benar), tapi angka di docs harus live.
4. **Semua 13 model gratis `zdr:false`.** Halaman ZDR/privasi wajib menyebut ZDR hanya untuk model bertanda ZDR (56), bukan model gratis. Jangan tulis "semua model ZDR".
5. Contoh di docs upstream SumoRouter memakai model yang **tidak ada** di katalog kita (`gpt-5-mini`, `claude-opus-5`). Jangan disalin. Id yang terverifikasi ada: `gpt-5.4`, `claude-sonnet-5-5`, `claude-haiku-5-5`, `gemini/gemini-3.5-flash`, `deepseek-v4-pro`, `glm-5.3-flash`, `kukerouter-free`, `text-embedding-3-small`. Sebaiknya contoh dipilih dari data live supaya tidak basi.
6. Saldo instance ini berdenominasi **Rupiah** (`currency: "idr"`), sedangkan docs upstream bilang saldo USD. Satuan `usage.cost` di respons chat **belum terverifikasi** (butuh request berbayar) → jangan klaim satuannya.
7. `/api/branding` punya `privacy_url` dan `terms_url` **kosong**. Setelah halaman legal live, Ranupane yang mengisinya di admin (agent tidak menyentuh admin/backend).

---

## 3. Non-goals

- Tidak mengubah backend SumoRouter, admin (`/admin`), Worker dashboard (`deploy/worker/`), atau `src/` dashboard — kecuali F4 (satu file statis di dashboard, dengan izin Ranupane).
- Tidak mendokumentasikan admin, `/mcp`, atau `/api/admin/*`.
- Tidak ada sistem akun/login/checkout di landing (semua di dashboard `api.kukerjain.dev`).
- Tidak ada langganan/paket/unlimited: **pay-as-you-go saja**. Halaman paket token, affiliate, free-token baru dibuat kalau Ranupane mengonfirmasi (Q8).
- Tidak ada docs untuk endpoint yang tidak ada (§1): image, audio, batch, files, rerank, moderation.
- (rev. 2) Katalog model **tidak** punya tab Gambar/Video/Audio/Rerank; **tidak** ada kolom/kartu "tarif efektif", rute/trafik provider, tier akses ("Starter ke atas"), skor benchmark, atau installer "Quick Setup" — semuanya tidak punya sumber data di routerKu (§7.6).
- (rev. 2) Tidak mengubah backend/admin untuk menambah field model; field yang kosong di API tetap kosong di UI kecuali Ranupane mengisi `modelMeta.ts` (Q20).
- Tidak menulis ulang `/` dan `/pricing` (hanya perbaiki link `#docs`, header/footer, dan yang disebut PRD).
- Tidak ada blog, komunitas, atau marketing baru di luar daftar ini.
- Agent tidak membuat akun, top-up, atau request berbayar.

---

## 4. Batasan teknis & aturan konten

- **Format docs (opsi; tambah dependency = tanya Ranupane dulu):**
  - **A (default, tanpa dependency baru):** rute TSX biasa `landing/src/routes/docs.*.tsx` + satu `DocsLayout` (sidebar, TOC kanan, breadcrumb, prev/next) + satu file data `docsNav.ts` sebagai satu-satunya sumber sidebar, sitemap, dan prev/next. Blok kode pakai komponen `CodeTabs` sendiri (tab curl/JS/Python + tombol copy), tanpa highlighter.
  - **B (butuh OK):** MDX (`@mdx-js/rollup`) dan/atau syntax highlighter (mis. shiki) supaya penulisan konten lebih enak. Jangan jalankan `npm install <paket>` sendiri.
- **Desain:** pakai bahasa visual home dan `/pricing` (komponen `landing/src/components/routerku/*`, `HomeHeader`, `HomeFooter`, token dari `/clerk/css/*` yang sudah dimuat). **(rev. 2 — menggantikan rujukan clerk.com/docs)** Docs dan katalog model mengikuti pola docs.yupi.ai.id / models.yupi.ai.id (anatomi di §7.3, katalog §7.4, detail §7.5) — ditambah TOC "Di halaman ini", breadcrumb, dan prev/next yang tidak ada di yupi — tapi harus terlihat **satu keluarga dengan home**; bahasa visual tetap milik routerKu, bukan salinan yupi. Jangan restyle home/pricing; jangan hapus aset yang dipakai home.
- **Tema (rev. 2):** yupi dark-only tanpa toggle. Default PRD: ikut tema landing, tanpa toggle baru (Q18). Komponen baru memakai token warna, bukan hex lepas.
- **URL id model (rev. 2):** `/models/<id>` memakai route splat; `/` dan `:` pada id tidak di-encode; satu helper `modelHref(id)`; semua id live harus 200 saat dibuka langsung (di yupi yang ber-`:` 404 — jangan ditiru). Detail di §7.5.
- **State filter di URL (rev. 2):** filter/sort/search katalog disimpan di query string (`validateSearch`); canonical tetap `/models`.
- **Data live, tanpa update manual:** semua angka model/harga/batas top-up/kurs lewat server function (`createServerFn`) dengan cache 5 menit + snapshot cadangan, pola `modelStats.ts`/`billingInfo.ts`/`modelPrices.ts`. Pakai ulang helper itu. Snapshot cadangan dibuat ulang dengan `landing/scripts/snapshot-harga.mjs`, bukan diketik tangan.
- **Harga = markup milik Ranupane:** tampilkan data backend **apa adanya** (jangan dihitung ulang/"dikoreksi"). Rp dari `/api/models` (nano-Rupiah ÷ 1e9), USD dari `/v1/models` (per token × 1e6), persis seperti `priceRows.ts`. Label diskon (`discount_label`) tampil apa adanya.
- **Jangan pernah tampilkan** biaya/fee QRIS, "0,7%", `fee_percent`, `fee_fixed`, atau field fee apa pun dari `/api/billing/config`. Pastikan field itu tidak ikut ter-serialize ke klien (ambil hanya field yang dipakai, seperti `billingInfo.ts`).
- **Hanya QRIS, Rupiah.** Config punya blok mata uang lain (sgd/myr/php/inr, USD) — **jangan ditampilkan**.
- **Repo PUBLIC:** tidak ada secret, API key asli, token, nomor telepon/WhatsApp pribadi, atau data customer di kode, contoh, snapshot, atau commit. Contoh key selalu placeholder: `$ROUTERKU_API_KEY` (shell), `process.env.ROUTERKU_API_KEY` (JS), `os.environ["ROUTERKU_API_KEY"]` (Python). Tidak ada request ber-key dari kode build/CI.
- **SEO:** tiap rute punya `head()`: `<title>` unik "… | routerKu", `description`, `canonical` absolut `https://router.kukerjain.dev/…` (di tiap route, pola `pricing.tsx`), `og:*`, `twitter:*`, `og:image` `/og.png`. Tambah `sitemap.xml` (dari `docsNav.ts` + rute statis), `robots.txt` dengan baris `Sitemap:`, JSON-LD `FAQPage` di `/faq` dan `BreadcrumbList` di docs, `<html lang="id">` (sudah), halaman 404 bermerek. Halaman model (`/models`, `/models/<id>`): §7.7.
- **Mobile (390 px):** sidebar docs jadi drawer, TOC disembunyikan/dropdown, tabel lebar scroll horizontal di dalam wadahnya, blok kode scroll horizontal, tap target ≥ 40 px.
- **Aksesibilitas dasar:** heading berurutan, `aria-label` navigasi, kontras cukup, fokus terlihat, tab kode bisa dipakai keyboard.
- **Performa:** halaman docs di-render server; fetch live hanya di halaman yang butuh (`/models`, `/models/<id>`, `/docs`, `/docs/models`, `/docs/billing`, `/cara-kerja`, `/pricing`); katalog dan detail memakai satu server function `getModelCatalog` (§7.6) agar tidak ada fetch ganda. Jangan fetch `api.kukerjain.dev/api/*` dari klien (tidak ada CORS).
- **Bahasa:** Indonesia default. EN → Q6.
- **Tidak ada klaim tak teruji:** konten berlabel UPSTREAM diberi catatan kecil "belum diuji di routerKu" sampai Ranupane menguji dengan key-nya.

---

## 5. Legenda sumber data & prioritas

- **LIVE** = dari API `api.kukerjain.dev` lewat server function (cache 5 mnt + snapshot).
- **STATIS** = teks di repo, diverifikasi dari kode dashboard / cek live (sumber disebut).
- **UPSTREAM** = dari docs publik SumoRouter (`docs.sumorouter.com`) atau halaman docs/integrasi di kode dashboard (`src/pages/ApiDocs.tsx`, `src/pages/Integrations.tsx`); **belum diuji dengan key routerKu** → beri label "belum diuji".
- **INPUT** = hanya Ranupane yang tahu → `[TBD: …]`, jangan diisi agent.
- **TURUNAN** (rev. 2) = dihitung/ditulis otomatis dari field LIVE dengan aturan di PRD (kalimat ringkasan model, "Model lain", jenis endpoint); tidak boleh menambah klaim yang tidak bisa ditelusuri ke satu field. **GAP** = field ada di referensi yupi tapi **tidak ada** di data routerKu → tidak ditampilkan atau menunggu keputusan (§7.6, Q20).
- **P0** wajib untuk launch publik · **P1** segera setelah launch · **P2** nanti/opsional.

---

## 6. Fase 0 — Fondasi (P0)

### 6.1 Bersihkan rute sisa clone Clerk
- **Tujuan:** tidak ada konten/teks hukum Clerk di domain routerKu.
- **Route:** semua rute di `landing/src/routes/` selain `index`, `pricing`, dan yang dibuat PRD ini (±55 file: `legal.*`, `changelog`, `blog`, `security`, `contact.*`, `billing`, `mcp`, `platform`, `components.*`, `*-authentication`, dst.).
- **Outline:** (a) inventaris: komponen `clerk/ui`, `ClerkShell`, `/clerk/*` aset yang dipakai home **tetap**; (b) setelah Q1: hapus / redirect 301 ke `/` / noindex sesuai keputusan; (c) rute yang namanya sama dengan halaman baru (`/changelog`, `/legal`, `/legal/privacy`, `/contact`) **diganti isinya**; (d) `routeTree.gen.ts` diregenerasi lewat build.
- **Sumber data:** STATIS.
- **Acceptance:** `curl https://router.kukerjain.dev/legal/privacy` tidak lagi memuat "Clerk"; tidak ada link keluar ke clerk.com di halaman yang tayang; `/` dan `/pricing` identik sebelum/sesudah (bandingkan screenshot); build hijau.
- **Prioritas:** P0 (memblokir F3).

### 6.2 Kerangka docs (`DocsLayout`) + navigasi
- **Tujuan:** satu layout untuk semua halaman docs; link "Docs" dan semua `#docs` di home menuju tujuan nyata.
- **Route:** layout `docs.tsx` + anak-anaknya di bawah `/docs`.
- **Outline:** sidebar kiri bergrup (struktur final di §7.3.1; anatomi halaman di §7.3.2), TOC kanan dari h2/h3, breadcrumb, prev/next dari `docsNav.ts`, callout "belum diuji", search (P2). Ganti `/#docs` di `HomeHeader`, `HomeMobileNav`, `HomeFooter` → `/docs`; 15 tombol di `index.tsx` → halaman spesifik (mis. kartu "Kontrol API key" → `/docs/api-keys`, "Lihat panduan" Claude Code → `/docs/integrations/claude-code`, "Lihat dokumentasi" → `/docs/quickstart`). Anchor `/#integrasi` dan `/#model` tetap.
- **Sumber data:** STATIS.
- **Acceptance:** tidak ada `href="#docs"` tersisa (`grep`); layout benar di 1440 dan 390 px; satu sumber navigasi dipakai sidebar + prev/next + sitemap; build hijau.
- **Prioritas:** P0.

### 6.3 SEO dasar situs
- **Tujuan:** halaman baru bisa ditemukan mesin pencari.
- **Route:** `/sitemap.xml`, `/robots.txt`, halaman 404.
- **Outline:** server route sitemap dari `docsNav.ts` + rute statis (tanpa rute noindex) + `/models` dan semua `/models/<id>` dari data live (§7.7); `robots.txt` dengan `Sitemap:` (cek dulu bahwa Cloudflare tidak menimpa, Q12); 404 bermerek dengan link ke Docs/Harga.
- **Sumber data:** STATIS.
- **Acceptance:** `/sitemap.xml` 200 `application/xml`, hanya URL yang 200; `/robots.txt` memuat baris Sitemap; URL ngawur → 404 bermerek dengan status 404.
- **Prioritas:** P0.

---

## 7. Docs (developer documentation)

**Lokasi:** `/docs` di dalam `landing/` (domain lain: Q4). Base URL di semua contoh: `https://api.kukerjain.dev/v1` (OpenAI) dan `https://api.kukerjain.dev` tanpa `/v1` (Anthropic) — keduanya sudah dipakai di home.

**Acceptance umum semua halaman docs:** meta SEO lengkap (§4); semua blok kode memakai `$ROUTERKU_API_KEY` (tanpa `sk-…` asli); hanya endpoint yang ada di §1; tidak menyebut fee QRIS, `/admin`, `/mcp`; rapi di 390 px; ada prev/next; tidak ada angka hardcode yang seharusnya live; konten UPSTREAM berlabel.

### 7.1 Sitemap & ringkasan per halaman

| Route | Prio | Tujuan | Outline isi | Sumber | AC khusus |
|---|---|---|---|---|---|
| `/docs` | P0 | Pintu masuk | Apa itu routerKu (2 kalimat), base URL, tabel endpoint yang didukung (§1, hanya yang ada), kartu ke Quickstart/API/Model/Integrasi/Billing; **(rev. 2)** blok "Dasar API" ala yupi (`KeyValueCopy`: base URL OpenAI, base URL Anthropic tanpa `/v1`, autentikasi `Bearer $ROUTERKU_API_KEY`, contoh model live) + "Uji koneksi" (satu curl ke `/v1/chat/completions` dengan model gratis dari data live) | STATIS + LIVE (jumlah model) | Jumlah model = nilai live; semua kartu terhubung |
| `/docs/quickstart` | P0 | Request pertama < 5 menit | 5 langkah: daftar (`api.kukerjain.dev/register`) → top-up QRIS → buat API key → set `ROUTERKU_API_KEY` → kirim request (tab curl/JS/Python); contoh model gratis `kukerouter-free` untuk coba | STATIS (alur dari `QuickStart.tsx` dashboard) + LIVE (cek id model ada) | Model di contoh ada di `/v1/models` live; tombol copy jalan; tautan daftar/masuk benar |
| `/docs/authentication` | P0 | Cara autentikasi | `Authorization: Bearer`; `x-api-key` (Anthropic); `api-key` (UPSTREAM); key hanya tampil sekali; jangan taruh key di browser/mobile; satu key per aplikasi; regenerate/revoke | STATIS (`ApiDocs.tsx`) + UPSTREAM | Peringatan keamanan ada; tidak ada key asli |
| `/docs/api-keys` | P0 | Kontrol per key | Batas kredit + periode reset (harian/mingguan/bulanan), model diizinkan, kedaluwarsa, allow-list IP, RPM, request paralel, sensor secret, regenerate/revoke — hanya yang ada di form dashboard | STATIS (`ApiKey` di `src/lib/api.ts`, `Keys.tsx`) | Daftar = persis field form Keys dashboard; nama menu dashboard pakai bahasa Indonesia |
| `/docs/api` | P0 | Gambaran API | Base URL, format (OpenAI Chat, Responses, Anthropic Messages, Embeddings, Decisions), tabel endpoint, CORS (`/v1` terbuka; key tidak boleh di frontend) | STATIS (§1) | Tabel = §1; tidak ada endpoint yang 404 |
| `/docs/api/chat-completions` | P0 | `POST /v1/chat/completions` | Parameter umum (model, messages, stream, max_tokens, temperature, tools, response_format, reasoning_effort), contoh request/respons, tool calling, vision (`image_url`), JSON mode | UPSTREAM + STATIS (`ApiDocs.tsx`) | Model contoh ada di katalog live; fitur tools/vision/reasoning berlabel "belum diuji" |
| `/docs/api/messages` | P0 | `POST /v1/messages` + `count_tokens` | Untuk Anthropic SDK & Claude Code; base URL tanpa `/v1`; `x-api-key` + `anthropic-version`; jalan untuk semua model chat (diterjemahkan — UPSTREAM); format error Anthropic | UPSTREAM + STATIS + LIVE (format 401) | "Tanpa `/v1`" ditekankan; contoh pakai id model live |
| `/docs/api/models` | P0 | `GET /v1/models` | Publik tanpa key; bentuk respons (id, mode, pricing USD per token, limits, supports_vision/reasoning, zdr, `pricing_long_context`, `pricing_offpeak`); header `anthropic-version` mengubah bentuk; contoh curl; tautan ke `/models` untuk versi yang enak dibaca; daftar field respons = sumber data katalog (§7.6) | LIVE (contoh respons nyata) | Field yang ditulis ada di respons nyata; contoh dipotong dari data live |
| `/docs/api/responses` | P1 | `POST /v1/responses` | Parameter (input, instructions, max_output_tokens, reasoning, stream). **Konflik sumber:** docs dashboard bilang `previous_response_id` tidak didukung, docs upstream bilang diterima hanya untuk id milik akun sendiri → tulis hanya setelah dites | UPSTREAM | Konflik itu tidak muncul di teks tanpa pengujian |
| `/docs/api/embeddings` | P1 | `POST /v1/embeddings` | model/input/dimensions; daftar model embedding **live** (3 saat ini) dengan tautan ke `/models?mode=embedding` | LIVE (mode=embedding) + UPSTREAM | Daftar dari data live |
| `/docs/api/decisions` | P2 | `POST /v1/decisions`, `/v1/systemone` | Model decision (`jev-*`): predicate/choice/score; tanpa streaming | UPSTREAM + STATIS (`ApiDocs.tsx`) | Model yang disebut ada di katalog live (mode=decision) |
| `/docs/guides/streaming` | P0 | Streaming SSE | `"stream": true`, akhir `data: [DONE]`, usage di chunk terakhir, contoh curl/JS/Python, catatan buffering proxy dan koneksi putus (token yang sudah keluar tetap ditagih — UPSTREAM) | UPSTREAM | Contoh jalan dengan `curl -N`; berlabel "belum diuji" |
| `/docs/guides/examples` | P1 | Contoh kode | Chat, streaming, vision, tool calling, JSON mode, reasoning, embeddings (curl/JS/Python) | UPSTREAM + STATIS | Semua pakai placeholder key |
| `/docs/models` | P0 | **(rev. 2) Penjelasan Model & Model ID** — menggantikan tabel katalog di docs (pindah ke `/models`, §7.4) | Cara membaca Model ID (boleh berisi `/` dan `:`, mis. `gemini/gemini-3.5-flash`, `qwen3.8-27b:free`; ditulis **persis seperti di katalog**), contoh id dari data live, jumlah model live, tombol besar ke `/models`; **tidak ada tabel model/harga** di halaman ini | LIVE (jumlah, contoh id) + STATIS | Tidak ada tabel model di halaman; tautan `/models` hidup; id contoh ada di `/v1/models` live |
| `/docs/guides/caching` | P1 | Prompt caching | Arti cache read/write; susun prompt (bagian statis di awal); jumlah model berharga cache dari data live (69 saat ini); harga → `/pricing` | UPSTREAM + LIVE | Angka dari data live; tanpa klaim persen hemat yang tidak ada di data |
| `/docs/guides/long-context-offpeak` | P1 | Harga konteks panjang & off-peak | Ambang token per model, cara baca dua harga; jadwal off-peak (UTC) + konversi WIB; contoh model dari data live | LIVE | Daftar model & jadwal dari data live; konversi WIB benar |
| `/docs/guides/zdr` | P0 | ZDR & retensi data | Arti ZDR (backend: "upstream tidak menyimpan data request"), cara memilih model ZDR di katalog, **model gratis bukan ZDR**; apa yang disimpan routerKu (klaim "hanya metadata" — UPSTREAM + Q9) | LIVE (jumlah/daftar ZDR) + UPSTREAM + INPUT | Menyebut eksplisit ZDR tidak berlaku semua model; klaim retensi disetujui Ranupane |
| `/docs/errors` | P0 | Kode error | Format error OpenAI vs Anthropic; tabel 400/401/402/403/404/413/429/500/502 + saran retry (backoff untuk 429/5xx; jangan retry 400/401/402/403) | LIVE (401) + UPSTREAM/STATIS | Contoh 401 identik respons live; kode lain berlabel "belum diuji" |
| `/docs/rate-limits` | P1 | Batas laju | Limit per model dari data live (27 model = 10 RPM/100K TPM/2 paralel; sisanya tanpa limit per model); limit per key (RPM, paralel) dari dashboard; `Retry-After` saat 429 (UPSTREAM); **limit akun default: [TBD: Q10]** | LIVE + INPUT | Angka dari data live; tidak ada angka limit akun sebelum Ranupane mengisi |
| `/docs/billing` | P0 | Saldo & top-up | Saldo dalam Rupiah, dipotong per token (input/output/cache terpisah); top-up QRIS min **Rp 10.000** – maks **Rp 10.000.000** (LIVE); langkah di menu Tagihan/Billing dashboard; riwayat, batalkan top-up pending, kupon (redeem), notifikasi saldo rendah; saldo habis → 402; kurs acuan dari `idr_per_usd` | LIVE + STATIS (`Credits.tsx`) + UPSTREAM (kedaluwarsa 24 jam) | Min/maks dari `billingInfo`; **tidak ada** kata fee/biaya QRIS/0,7%; nama menu persis seperti dashboard |
| `/docs/integrations` | P0 | Indeks integrasi | Kartu tool + protokol (Chat/Responses/Anthropic) | STATIS (`Integrations.tsx`) | Hanya tool yang halamannya ada |
| `/docs/integrations/claude-code` | P0 | Claude Code | `ANTHROPIC_BASE_URL` (tanpa `/v1`), `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL`, `…_HAIKU_MODEL`; `~/.claude/settings.json`; `/status` untuk cek | STATIS (kode) + UPSTREAM | Model ada di katalog live; "belum diuji" sampai dites |
| `/docs/integrations/openai-sdk` | P0 | OpenAI SDK (Python/JS) | ganti `base_url` + `api_key`; chat, streaming, embeddings | UPSTREAM + STATIS | Pakai `ROUTERKU_API_KEY` |
| `/docs/integrations/codex-cli` | P1 | Codex CLI | `~/.codex/config.toml`, `wire_api = "responses"`, `env_key` | STATIS (kode) | idem |
| `/docs/integrations/opencode` | P1 | OpenCode | config JSON provider OpenAI-compatible | STATIS (kode) | idem |
| `/docs/integrations/cursor` | P1 | Cursor | Override OpenAI Base URL; catatan: Cursor mengirim lewat server Cursor (URL harus publik; Tab/autocomplete tetap model Cursor) | STATIS (kode) | Catatan keterbatasan ada |
| `/docs/integrations/cline` | P1 | Cline / Roo / Kilo | Provider "OpenAI Compatible": Base URL, API key, Model ID | STATIS (kode) | idem |
| `/docs/integrations/anthropic-sdk` | P1 | Anthropic SDK | `base_url` tanpa `/v1`; `messages.create`, `count_tokens` | UPSTREAM | idem |
| `/docs/integrations/langchain`, `vercel-ai-sdk`, `litellm` | P2 | Framework | Contoh `base_url` OpenAI-compatible | UPSTREAM (belum diuji) | Tayang hanya setelah Ranupane menguji satu per satu |

> Tool lain di dashboard (Hermes, Aider, Continue, Zed, T3 Code, OpenClaw, OpenBot, Open WebUI, n8n) **tidak** masuk sebelum diuji — "hanya yang benar-benar kompatibel". Integrasi P0/P1 harus selaras dengan yang dijanjikan home (Claude Code, Cursor, Codex CLI, OpenCode, Cline).

### 7.2 Komponen docs (di `components/routerku/docs/`) — direvisi rev. 2
`DocsLayout`, `DocsSidebar` (grup dari `docsNav.ts`, ikon kecil, scroll-spy, drawer mobile), `DocsToc`, `Breadcrumb`, `PrevNext`, `CodeTabs` (**cURL/Python/TypeScript** + copy; pilihan bahasa diingat), `KeyValueCopy` (baris label · nilai mono · salin), `Callout` (info/peringatan/"belum diuji"), `ParamTable` (baris nama · tipe · "wajib" · deskripsi), `EndpointBadge` (GET/POST + URL + salin), `HeadingAnchor` (id + salin tautan).
Komponen katalog/detail (di `components/routerku/models/`): `ModelCatalog` (tab, search, chip, tabel/kartu), `ModelRow`, `ProviderTile` (logo atau inisial), `ModelHeader`, `PriceBlock` (pakai ulang komponen harga `pricing/`), `SpecGrid`, `ModelConfigTabs` (`CodeTabs` + id model), `RelatedModels`.
**Menggantikan:** `LiveModelTable` (turunan `ModelPriceTable` tanpa kolom harga) dan server function `getDocsModels` pada rev. 1 → diganti `ModelCatalog` dan `getModelCatalog` (§7.6). Pakai ulang `getModelPrices`/`getModelStats`/`buildRows` supaya tidak ada fetch ganda.

### 7.3 Arsitektur & anatomi docs (rev. 2 — referensi: docs.yupi.ai.id)

**Temuan referensi (ringkas; detail + bukti di §14).** docs.yupi.ai.id adalah **satu halaman panjang** (URL tetap `/`, ±86.000 px, 30 `<section id>`, 7 grup sidebar) hasil prerender sebuah SPA Vite + React + Tailwind — **bukan** Mintlify/Fumadocs/Nextra/Starlight/Docusaurus/GitBook (tidak ada jejaknya). Dark saja, sidebar kiri sticky dengan ikon + scroll-spy. **Tidak ada**: search, TOC kanan, breadcrumb, prev/next, edit/feedback, toggle tema, pengalih bahasa, `<table>` (parameter ditulis sebagai baris `div`).

**Keputusan rev. 2 (merevisi §6.2/§7, bukan menambah halaman baru di luar §7.1):**
- **URL tetap multi-halaman `/docs/...`** (rekomendasi): tiap topik punya `<title>`, canonical, dan sitemap sendiri; yupi hanya punya satu URL sehingga tidak bisa ditemukan per topik. **Tampilannya yang meniru yupi.** Kalau Ranupane mau satu halaman persis yupi → Q16.
- Anchor: tiap `<h2>`/`<h3>` wajib punya `id` + tombol salin tautan (di yupi hanya sebagian heading punya id — jangan ditiru).
- Elemen yang **ditambah** karena multi-halaman dan tidak ada di yupi: TOC kanan "Di halaman ini", breadcrumb, prev/next (sudah di §6.2), search (P2).

#### 7.3.1 Sidebar (IA final — satu-satunya sumber: `docsNav.ts`)

| Grup | Item → route | Prio | Padanan di yupi / catatan |
|---|---|---|---|
| **Mulai** | Dasar API → `/docs` · Quickstart → `/docs/quickstart` · Model & Model ID → `/docs/models` · Autentikasi → `/docs/authentication` · API key → `/docs/api-keys` | P0 | yupi: "Dasar API", "Tutorial Quick Setup", "Model & Model ID". **Beda:** "Quick Setup" yupi = skrip installer (`curl … \| bash` + `install.ps1`); routerKu **tidak punya installer** → Quickstart manual, **tidak ada** skrip |
| **Setup per aplikasi** | Claude Code, OpenAI SDK (P0) · Codex CLI, OpenCode, Cursor, Cline/Roo/Kilo, Anthropic SDK (P1) → `/docs/integrations/*` | P0/P1 | yupi "Setup Manual": Codex & Claude Code, Cline/Roo/Kilo, Agent lokal (Continue, OpenClaw, Hermes, Goose, Grok CLI, OpenHands), Aplikasi chat (LibreChat, Chatbox). Tool yang belum diuji **tidak** masuk (aturan §7.1) |
| **Referensi API** | Gambaran API `/docs/api` · Chat Completions · Messages (+ count_tokens) · Models (`GET /v1/models`) · Streaming · Error → P0; Responses · Embeddings → P1; Decisions → P2 | P0–P2 | yupi: "Decisions", "Embeddings", "Error response" (+ Rerank — **tidak ada** di routerKu) |
| **Pemakaian & tagihan** | Saldo & top-up `/docs/billing` · ZDR · Batas laju · Caching · Konteks panjang & off-peak | P0/P1 | yupi "Usage & billing" berisi `/v1/credits`, `/v1/usage`, `/v1/generation` → **404 di routerKu**, tidak dibuat; `/v1/key` ada (401) → Q24 |
| **Model** (tautan keluar layout docs) | Katalog model → `/models` (dengan jumlah live) · Harga → `/pricing` | P0 | yupi menaruh "Buka katalog model" di section "Model dan Model ID" |
| **Catatan** | Catatan Cursor (digabung ke halaman Cursor) · Masa aktif saldo (hanya setelah Q3) | P1/P2 | yupi: "Status Cursor", "Masa aktif saldo" |
| ~~Gambar & video~~, ~~Audio~~ | **tidak dibuat** | — | yupi punya `/v1/images`, `/v1/videos`, `/v1/audio/*`; di routerKu semuanya 404 (§1) |

#### 7.3.2 Anatomi halaman (yang ditiru, yang ditambah, yang tidak)

| Elemen | Di yupi (teramati) | Di routerKu |
|---|---|---|
| Header | Sticky, tipis, border bawah; kiri: panah "Beranda" · logo · "/ Dokumentasi"; kanan: "Masuk ↗" | Sama; kanan memakai `AuthSwitch` setelah F4 (§9). Hamburger "Buka navigasi" di mobile |
| Sidebar | Lebar ±14 rem, sticky, judul grup kecil, ikon tiap item, item aktif bergaris aksen (scroll-spy); mobile: drawer kiri | Sama; aktif = halaman saat ini + heading di viewport. Drawer fokus-terkunci, tutup dengan Esc |
| Judul halaman | H1 + paragraf lead; lead memuat tanggal "terakhir diperiksa" per bagian | H1 + lead 1–2 kalimat + baris kecil "Terakhir diperiksa: <tanggal>" diisi **manual** di frontmatter data halaman (bukan tanggal build) |
| Eyebrow section | "NN. Label" dengan ikon di atas H2 | Eyebrow = nama grup sidebar di atas H1 |
| Kartu kunci-nilai | Baris `label · nilai mono · ikon salin` (OpenAI base URL, Anthropic base URL, Autentikasi, Model) | Komponen `KeyValueCopy`: Base URL OpenAI `https://api.kukerjain.dev/v1`, Base URL Anthropic `https://api.kukerjain.dev` (tanpa `/v1`), Autentikasi `Bearer $ROUTERKU_API_KEY`, Model (id dari data live) |
| Pill endpoint | Badge metode (`POST`/`GET`) + URL + salin + 1 kalimat batasan di bawahnya | `EndpointBadge` (sudah di §7.2) |
| Blok kode | Bar judul ("Terminal"), tombol "Salin", tab **cURL / JavaScript / Python** | `CodeTabs` **cURL / Python / TypeScript** (permintaan Ranupane; sama dengan home). Placeholder wajib: `$ROUTERKU_API_KEY`, `process.env.ROUTERKU_API_KEY`, `os.environ["ROUTERKU_API_KEY"]`; base URL `https://api.kukerjain.dev/v1`; model dari data live. Pilihan bahasa diingat di `localStorage` dan berlaku untuk semua blok (**tambahan routerKu**, tidak teramati di yupi). Tombol Salin menyalin tab aktif |
| Parameter | Baris: nama mono · tipe · lencana "wajib" · deskripsi; header khusus ditandai "header" | `ParamTable` (markup `<dl>`/baris, aksesibel); kolom sama |
| Respons | Blok JSON "response · 200" + daftar field bersarang (`data` → `id` string …) | Sama. **Contoh respons harus dipotong dari respons nyata** bila bisa dicek tanpa key (mis. `GET /v1/models`, 401), sisanya berlabel "belum diuji" |
| Error | Daftar "status · kode" + deskripsi + tag lingkup; contoh amplop error | Sama; contoh 401 = respons live |
| Callout | Judul tebal + isi (mis. "Endpoint Anthropic tidak memakai /v1") | `Callout` info / peringatan / "belum diuji" |
| Penutup halaman | "Butuh panduan lain?" + tombol "Kembali ke Beranda" | Prev/next + tautan ke `/kontak` |
| Search | **Tidak ada** | P2 (client-side dari `docsNav.ts` + judul heading) |
| Edit / feedback | **Tidak ada** | Tidak dibuat |
| Tema | Dark saja (`color-scheme: dark`, tidak mengikuti `prefers-color-scheme`); tanpa toggle | Q18 (default: ikut tema landing) |
| Bahasa | Dokumen ID saja; tidak ada pengalih bahasa terlihat | Q6 |

#### 7.3.3 Template halaman referensi API (urutan blok, dari pola section Decisions/Embeddings/Key di yupi)
1. Eyebrow + H1 + lead.
2. Pill endpoint + 1 kalimat batasan jenis model (padanan yupi: "Hanya model embedding yang dilayani di sini"; di routerKu penentunya field `mode` di `GET /v1/models` = `chat`/`embedding`/`decision` — **jangan** meminjam nama field `capabilities.output_modalities` milik yupi, tidak ada di routerKu).
3. Contoh request (`CodeTabs`, model live).
4. Daftar parameter (+ header opsional).
5. Respons: JSON + daftar field.
6. Tagihan: hanya fakta terverifikasi (saldo Rupiah, input/output/cache terpisah). Satuan `usage.cost` **belum terverifikasi** (§13) → jangan ditulis.
7. Error khusus endpoint.
Tiap parameter/klaim membawa label sumber (STATIS/UPSTREAM/LIVE, §5).

### 7.4 Katalog model `/models` (rev. 2 — referensi: models.yupi.ai.id)

**Ringkasan temuan yupi (bukti di §14):** satu halaman daftar (351 model, 61 provider), tab per jenis (Teks 121, Gambar 66, Video 32, Audio 75, Embedding 13, Rerank 5, Decisions 39), kolom tab berbeda-beda, kotak "Cari model", chip kemampuan (toggle), chip penyedia berjumlah + "29 penyedia lain", header kolom bisa diurutkan, tiap baris = tautan ke halaman detail. **Semua state filter hanya di memori** — `?q=`, `?tab=`, `?provider=` tidak berefek, jadi hasil filter tidak bisa dibagikan.

**Spesifikasi routerKu**
- **Route:** `landing/src/routes/models.index.tsx` → `/models` (P0, F1b). Domain: Q17. Menggantikan tabel katalog di docs (`/docs/models` lihat §7.1). `/pricing` **tetap** sebagai tabel harga lengkap dan tidak diubah.
- **SEO:** `<title>Katalog Model | routerKu</title>`; description memuat jumlah model live; canonical `https://router.kukerjain.dev/models` (tanpa query); JSON-LD `BreadcrumbList` (Beranda › Katalog model).
- **Header halaman:** H1 "Katalog model" + penghitung `Model <n>` · `Penyedia <m>` (LIVE; penyedia = jumlah nilai `owned_by` unik yang tidak kosong, sekarang 21; model tanpa `owned_by` — 14 — masuk grup "Lainnya", Q19).
- **Tab jenis** dari `mode`: **Chat 77 · Embedding 3 · Decision 2** (angka snapshot). Tab hanya muncul bila jumlahnya > 0. Tab Gambar/Video/Audio/Rerank **tidak dibuat** (tidak ada modenya di API). Subjudul per tab, ditulis ulang (bukan disalin dari yupi): chat "Chat, kode, dan agent · harga Rp per 1 juta token"; embedding "Vektor untuk pencarian dan pencocokan"; decision "Menjawab pertanyaan bertipe tentang sebuah state".
- **Search "Cari model":** cocok pada `id`, `name`, `owned_by`; abaikan huruf besar/kecil; filter di klien (data sudah dimuat).
- **Chip kemampuan (toggle, kombinasi = AND):** Baca gambar (`supports_vision`, 59) · Reasoning (`supports_reasoning`, 56) · Gratis (`is_free`, 13) · **ZDR** (`zdr`, 56; tambahan routerKu) · Konteks panjang (punya harga konteks panjang, 13) · Off-peak (1). Chip yang jumlahnya 0 di tab aktif disembunyikan. Chip yupi "Baca file / Baca video / Dengar audio / Tool calling" **tidak dibuat** (tidak ada field-nya, §7.6).
- **Chip penyedia:** "Semua", "Model Gratis <n>", lalu per `owned_by` dengan jumlah (urut jumlah turun); tampil 8, sisanya di tombol "<N> penyedia lain" (expander) — pola yupi. Satu definisi "gratis" (`is_free`): di yupi chip "Gratis" (12) dan "Model Gratis" (14) memakai definisi berbeda → jangan ditiru.
- **Kolom (desktop):** Model (logo/tile inisial + `name` + `id` mono kecil) · Kemampuan (ikon gambar/reasoning/ZDR + tooltip) · Konteks (format ringkas "1jt", "200rb"; null/0 → "—") · Input · Output · Cache read (Rp per 1 jt token, USD kecil di bawahnya — pakai ulang komponen harga `ModelPriceTable`/`buildRows`) · chevron. Model gratis: "GRATIS" menggantikan harga. `discount_label` tampil sebagai badge di sel yang kena (`discount_on`). Penanda kecil "konteks panjang"/"off-peak" bila ada (detail di halaman model). **Tidak ada** kolom Skor dan **tidak ada** "Terdaftar vs Efektif" (GAP).
- **Urut:** klik header Model / Konteks / Input / Output (toggle naik/turun, indikator ↑↓). Default (Q25): gratis dulu, lalu harga input naik — pola yang teramati di yupi.
- **State di URL (perbaikan atas yupi):** `?mode=chat|embedding|decision&q=…&fitur=vision,reasoning,gratis,zdr,long,offpeak&penyedia=anthropic&urut=konteks&arah=desc` via `validateSearch`; reload/bagikan tautan mempertahankan hasil. Canonical tetap `/models`.
- **Baris = tautan nyata** `<a href="/models/<id>">` (bisa di-crawl, buka di tab baru).
- **Mobile (390 px):** tab dan chip scroll horizontal; baris jadi kartu dua tingkat (nama + ikon + konteks, lalu harga) seperti yupi; header kolom pengurut jadi satu `<select>` "Urutkan"; halaman tidak boleh overflow horizontal.
- **Empty state:** "Tidak ada model yang cocok" + tombol Reset filter.
- **Data:** `getModelCatalog` (§7.6): satu server function, cache 5 menit + snapshot cadangan; daftar penuh di-SSR tanpa filter (crawlable) lalu dihidrasi.
- **Acceptance:** lihat §7.8.

### 7.5 Halaman detail model `/models/<id>` (rev. 2 — referensi: halaman detail di models.yupi.ai.id)

**Struktur yang teramati di yupi** (contoh `/qwen/qwen3.7-plus`, `/anthropic/claude-sonnet-5.5`): header (logo, nama, "Provider · Akses", kotak **Model ID** + **Base URL** masing-masing ada tombol salin) → 01 Ringkasan (1 kalimat + kartu "Cocok untuk" & "Perlu diperhatikan") → 02 Tarif (tabel kelas token × Terdaftar/Efektif; badge "Input 48% di bawah terdaftar"; baris Input, Tulis cache, Baca cache, Output) → 03 Intelegensi (hanya bila punya skor benchmark) → 03/04 Provider (tabel rute: trafik, cache hit, harga per upstream) → Spesifikasi (dua kolom kunci-nilai) → Konfigurasi (tab **Codex / Claude Code / cURL**, tiap tab ada nama file/judul + Salin) → Model lain (kartu "Lebih murah", "Skor lebih tinggi", "Sesama <provider>", "Sesama model gratis") → footer "Katalog model · Dokumentasi · Harga kredit". Jenis lain memakai kerangka yang sama dengan isi berbeda: gambar/video/audio = tarif per gambar/detik/karakter + spesifikasi (rasio aspek, durasi, resolusi, suara) + satu snippet curl ke endpoint jenisnya; embedding/rerank/decisions = tarif per token (rerank: "tidak punya tarif tetap") + baris Endpoint + satu snippet.

**Routing & ID (penting)**
- File: `landing/src/routes/models.$.tsx` (splat). Contoh URL: `/models/claude-sonnet-5-5`, `/models/gemini/gemini-3.5-flash`, `/models/qwen3.8-27b:free`, `/models/models/gemini-flash-latest`.
- `/` dan `:` **tidak** di-encode (valid di path); karakter lain di-encode per segmen. Decode, lalu cocokkan **persis** (case-sensitive) dengan `id` di `/v1/models`. **Satu helper `modelHref(id)`** dipakai semua tautan internal.
- **Pelajaran dari yupi:** di sana model ber-`:` (13 model = 351 − 338 URL di sitemap) hanya bisa dibuka lewat klik di dalam aplikasi; dibuka langsung (curl, diuji pada `liquid/lfm-3-1.7b:free`) → **HTTP 404**, dan tidak ada di sitemap. Di routerKu **semua id live (82) harus 200 saat dibuka langsung dan masuk sitemap** (§7.8). id tak dikenal → 404 bermerek dengan status 404 (bukan 200) + `noindex`.

**Isi halaman (urutan, penomoran gaya yupi)**
1. **Header:** tile logo penyedia (14 logo ada di `public/logos`; selain itu tile inisial), H1 = `name` (override nama tampilan: Q20), subbaris "<Penyedia> · <Jenis>" + badge "Gratis" bila `is_free`, "ZDR" bila `zdr`. Kotak **Model ID** (`id`) dan **Base URL** (`https://api.kukerjain.dev/v1`) dengan tombol salin. Breadcrumb Katalog › nama.
2. **01 Ringkasan:** satu kalimat TURUNAN, mis. "<name> dari <Penyedia> di routerKu: konteks <X> token, menerima teks dan gambar, mendukung reasoning." — bagian yang datanya tidak ada **dibuang**, bukan ditebak. Kartu "Cocok untuk" dan "Perlu diperhatikan": aturan di §7.5.1, maks 3 butir per kartu, kartu yang kosong tidak ditampilkan.
3. **02 Harga:** tabel Kelas token | Rp per 1 jt | USD per 1 jt; baris Input, Output (disembunyikan untuk embedding/decision karena 0), Cache read (bila ada), Tulis cache (hanya bila `cache_write_price_nano` ada — saat ini 3 model). Badge `discount_label` di baris yang tercantum di `discount_on` (Q21). Catatan kaki: "Harga per 1 juta token. Kurs acuan Rp <idr_per_usd>/USD" (LIVE). Sub-blok **Konteks panjang** (bila ada): "Prompt di atas <threshold> token" + harga. Sub-blok **Off-peak** (bila ada): harga + jadwal UTC dan konversi WIB (pakai `scheduleLines`). Model gratis: semua baris "GRATIS". Harga **apa adanya dari backend** (markup Ranupane); tidak ada kolom "Efektif", tidak ada harga coret, tidak ada hitung ulang.
4. **03 Batas laju:** dari `limits` / `user_rpm_limit`, `user_tpm_limit`, `user_max_parallel` (27 model punya; sisanya "Tanpa batas khusus model" + tautan `/docs/rate-limits`; batas akun/key: Q10).
5. **04 Spesifikasi** (dua kolom kunci-nilai): Jenis · Konteks · Modalitas input (Teks; + Gambar bila `supports_vision`) · Reasoning (Ya/Tidak) · ZDR (Ya/Tidak) · Endpoint (turunan `mode`: chat → `POST /v1/chat/completions` (+ `/v1/messages`, `/v1/responses` **hanya bila sudah diuji**, §13); embedding → `POST /v1/embeddings`; decision → `POST /v1/decisions`). **Tidak ditampilkan (GAP, §7.6):** Output maks, Tokenizer, Tool calling, Upstream, Kepadatan karakter/token, Akses/tier.
6. **05 Konfigurasi:** tab **cURL · Python · TypeScript** (semua jenis; isi mengikuti jenis). Chat memakai `/v1/chat/completions`; embedding `/v1/embeddings`; decision `/v1/decisions` (bentuk body dari docs, label "belum diuji"). Tab "Claude Code"/"Codex" untuk chat hanya bila Q22 = ya (label "belum diuji"). Contoh chat (id diganti id halaman; **tidak boleh ada `sk-`**):
```bash
curl https://api.kukerjain.dev/v1/chat/completions \
  -H "Authorization: Bearer $ROUTERKU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "<id>", "messages": [{"role": "user", "content": "halo"}]}'
```
```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://api.kukerjain.dev/v1", api_key=os.environ["ROUTERKU_API_KEY"])
res = client.chat.completions.create(model="<id>", messages=[{"role": "user", "content": "halo"}])
print(res.choices[0].message.content)
```
```ts
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://api.kukerjain.dev/v1", apiKey: process.env.ROUTERKU_API_KEY });
const res = await client.chat.completions.create({ model: "<id>", messages: [{ role: "user", content: "halo" }] });
console.log(res.choices[0].message.content);
```
7. **06 Model lain:** kartu TURUNAN dari daftar live, hanya yang ada hasilnya: **Lebih murah** (mode sama, harga input lebih rendah terdekat), **Sesama penyedia** (`owned_by` sama), **Sesama model gratis** (hanya bila `is_free`), **Konteks lebih besar** (pengganti "Skor lebih tinggi" yang tidak ada datanya).
8. **Footer:** "Katalog model · Dokumentasi · Harga" → `/models`, `/docs`, `/pricing`.

#### 7.5.1 Aturan kalimat TURUNAN (satu-satunya sumber klaim di kartu ringkasan)

| Kartu | Kondisi (field) | Teks |
|---|---|---|
| Cocok untuk | `context_length` ≥ 500.000 (ambang usulan) | "Membaca basis kode atau dokumen panjang sekali jalan, dengan konteks <X> token." |
| Cocok untuk | `supports_vision` | "Membaca gambar sebagai input." |
| Cocok untuk | `supports_reasoning` | "Tugas yang butuh penalaran bertahap (reasoning)." |
| Cocok untuk | `is_free` | "Mencoba gateway tanpa memotong saldo." |
| Cocok untuk | `cache_read_price_nano` ada | "Prompt yang berulang: tersedia harga cache read." |
| Cocok untuk | `mode=embedding` / `decision` | "Membuat vektor untuk pencarian dan pencocokan." / "Memutuskan pilihan atau kondisi dari sebuah state." |
| Perlu diperhatikan | `context_length` null/0 | "Panjang konteks belum tercatat di katalog." |
| Perlu diperhatikan | `zdr=false` | "Bukan model ZDR." (redaksi final: Q9) |
| Perlu diperhatikan | output ≥ 4× input (ambang usulan; angka dari backend apa adanya) | "Harga output jauh di atas input (<out> berbanding <in>); panjang jawaban yang menentukan biaya." |
| Perlu diperhatikan | `limits` terisi | "Dibatasi <rpm> RPM, <tpm> TPM, <n> request paralel per model." |
| Perlu diperhatikan | punya harga konteks panjang | "Harga berbeda untuk prompt di atas <threshold> token." |
| Perlu diperhatikan | `discount_label` ada | "Label diskon dari backend: <label>." (Q21) |
Dilarang: klaim kualitas/kecepatan/peringkat, "cache hit terukur", atau apa pun yang tidak bisa ditelusuri ke satu field di atas.

### 7.6 Pemetaan data: field yupi → routerKu (rev. 2)

Sumber data dicek langsung 13 Des 2026: `GET /v1/models` (82 model, publik, USD per token), `GET /api/models` (82 model, nano-Rupiah per 1 jt token; **tanpa CORS** → server function), `GET /api/billing/config` (hanya `idr_per_usd`, `min_topup_idr`, `max_topup_idr` yang dipakai; blok `methods` dan semua field fee **tidak** diserialisasi). Konversi: Rp per 1 jt = nano ÷ 1e9; USD per 1 jt = harga per token × 1e6 (persis `priceRows.ts`). Contoh cek: `claude-sonnet-5-5` = input Rp 43.680 / USD 2,40; output Rp 218.400 / USD 12,00; cache read Rp 2.184 / USD 0,12.

| Field di yupi (lokasi) | Sumber di routerKu | Status |
|---|---|---|
| Nama model (list, H1) | `/v1/models[].name` = `/api/models[].name` | **ADA tapi mentah:** `name` = `id` di 81 dari 82 model (satu beda: `qwen3.8-flash`) → nama rapi ("Claude Sonnet 5.5") = **GAP**, Q20 |
| Model ID (list, detail) | `id` (= `slug` di `/api/models`) | **ADA** (82; 20 berisi `/`, 17 berisi `:`, 1 diawali `models/`) |
| Provider / penyedia (list, detail, chip) | `owned_by` | **ADA parsial:** terisi 68, kosong 14, 21 nilai mentah (mis. `moonshoot`, `mimo`, `z.ai`, `gemini`, `netra-runtime`, `sumopod`) → butuh `providerNames.ts` (Q19) |
| Logo provider | — (aset statis) | **PARSIAL:** 14 logo di `public/logos` (OpenAI, Anthropic, Gemini, DeepSeek, Qwen, Z.AI, Mistral, NVIDIA, Grok, Kimi, MiniMax, MiMo, ByteDance, Hunyuan); selain itu tile inisial |
| Jumlah model / penyedia (header) | hitung dari daftar | **TURUNAN** (82 / 21) |
| Jenis (tab Teks/Gambar/Video/Audio/Embedding/Rerank/Decisions) | `mode`: chat 77, embedding 3, decision 2 | **ADA 3 dari 7.** Gambar/Video/Audio/Rerank: **GAP total** (endpoint 404) → tidak dibuat |
| Kemampuan: baca gambar | `supports_vision` (59) | **ADA** |
| Kemampuan: reasoning | `supports_reasoning` (56) | **ADA** |
| Kemampuan: tool calling | — | **GAP** (tidak ada field) |
| Kemampuan: baca file / video / dengar audio | — | **GAP** |
| Chip "Gratis" | `/api/models[].is_free` (13); atau harga prompt & completion = 0 di `/v1/models` | **ADA** |
| ZDR (tidak ada di yupi) | `zdr` (56; semua model gratis false) | **ADA** — tambahan routerKu |
| Konteks | `context_length` | **ADA parsial:** null/0 di 26 model → "—" |
| Output maks | — | **GAP** |
| Skor / peringkat / Intelligence Index (+ kartu "Intelegensi") | — | **GAP** (yupi memakai benchmark pihak ketiga; routerKu tidak punya sumber) → Q20 |
| Tarif Input / Output "Terdaftar" | `/api/models[].prompt_price_nano`, `completion_price_nano` (Rp); `/v1/models[].pricing.prompt`, `.completion` (USD) | **ADA** (prompt non-null di 69 model, completion di 64; sisanya gratis atau 0) |
| Tarif Baca cache | `cache_read_price_nano` (64) / `pricing.input_cache_read` | **ADA** |
| Tarif Tulis cache | `cache_write_price_nano` | **ADA hanya 3 model** (`gpt-5`, `glm-5.3-flash`, `deepseek-v4.1-flash-1017:tencent`); sisanya tidak ditampilkan |
| Tarif "Efektif" (+ badge "Input 48% di bawah terdaftar") | — | **GAP** — di yupi dihitung dari rute upstream + cache hit terukur; routerKu tidak punya. Jangan dibuat |
| Harga promo + harga normal dicoret | `discount_label`, `discount_on` (4 model: `-30%`, `-20%`) | **PARSIAL:** label ada, **harga normal tidak ada** → badge saja (Q21) |
| Harga konteks panjang (tidak teramati di sampel yupi) | `long_context_threshold`, `long_prompt_price_nano`, `long_completion_price_nano`, `long_cache_read_price_nano`; USD: `pricing_long_context` | **ADA** (13 model) — tambahan routerKu |
| Harga off-peak | `offpeak_*_price_nano`, `offpeak_schedule`; USD: `pricing_offpeak` | **ADA** (1 model: `deepseek-v4-pro`) |
| Tarif minimum per request | `min_charge_nano`, `pricing_min_per_request` | **null di semua model** → tidak ditampilkan |
| Tabel Provider (trafik, cache hit, harga per upstream) | — | **GAP** — dan **jangan** ditampilkan walau nanti ada (rute upstream tidak untuk publik) |
| Tokenizer, Upstream (nama model asal), Kepadatan karakter/token | — | **GAP** |
| Modalitas (text, image, file…) | turunan `supports_vision` → teks + gambar | **PARSIAL:** file/audio/video tidak diketahui |
| Akses ("Starter ke atas") | — | **GAP** — routerKu pay-as-you-go tanpa tier (§3); jangan menyalin |
| Endpoint (untuk non-chat: "POST /v1/embeddings") | turunan `mode` | **ADA** (turunan) |
| Batas laju (tidak teramati di detail yupi) | `limits` / `user_rpm_limit`, `user_tpm_limit`, `user_max_parallel` | **ADA** (27 model) — tambahan routerKu |
| Cocok untuk / Perlu diperhatikan | — | **TURUNAN** hanya dengan aturan §7.5.1 |
| Konfigurasi: tab Codex / Claude Code / cURL | statis + id model | **ADA** untuk cURL/Python/TypeScript; Codex/Claude Code = Q22 |
| Model lain (Lebih murah / Skor lebih tinggi / Sesama provider / Sesama gratis) | turunan harga, `owned_by`, `is_free`, `context_length` | **TURUNAN**; "Skor lebih tinggi" = **GAP** |
| Parameter yang didukung per model (tampil di detail gambar/video yupi: rasio aspek, durasi, resolusi, suara) | — | **GAP** (untuk chat/embedding tidak ada daftar parameter per model di API) |
| `created` (tidak dipakai yupi di sampel) | `created` | Ada, tapi semua 82 jatuh di 10–12 Des 2026 → terlihat sebagai waktu sinkron, **bukan tanggal rilis**; tidak ditampilkan |

**Server function `getModelCatalog` (F0/F1b):** menggabungkan `/v1/models` + `/api/models` memakai `buildRows`/`getModelPrices`/`getModelStats` (tidak ada fetch ganda), cache 5 menit, fallback snapshot. Tipe `CatalogModel` memuat hanya field yang dipakai UI (whitelist). `scripts/snapshot-harga.mjs` diperluas agar snapshot memuat `owned_by`, `context_length`, `supports_*`, `zdr`, `mode`, `limits`, bukan hanya harga. Daftar utuh dikirim ke klien sekali (filter client-side); harga yang tidak punya nilai ditulis `null` → UI "—".
**File override opsional `modelMeta.ts`** (per id: nama tampilan, output maks, tool calling, …) **hanya diisi Ranupane** (Q20); kosong = field tidak tampil.

### 7.7 SEO, sitemap, dan tautan masuk untuk model (rev. 2)
- **Sitemap (§6.3):** `/models` + satu URL per id live (82 saat ini, termasuk yang berisi `/` dan `:`), `lastmod` = waktu snapshot cache. Jumlah URL model di sitemap = jumlah model di `/v1/models`.
- **Per halaman model:** title `<name> (<id>) · Harga & Spesifikasi | routerKu`; description TURUNAN, mis. "<name> dari <Penyedia> di routerKu: konteks <X> token. Harga Rp <in> input · Rp <out> output per 1 juta token." (pola yupi: ringkasan + tarif di meta description); canonical absolut `https://router.kukerjain.dev/models/<id>`; `og:*`, `twitter:*`, `og:image` `/og.png`; JSON-LD `BreadcrumbList` (Beranda › Katalog model › <name>). Tidak memakai JSON-LD `Product`/`Offer` (yupi juga tidak).
- **Tidak terindeks:** `/models/<id-tak-dikenal>` (404 + `noindex`); URL `/models?…` ber-query memakai canonical `/models`.
- **Tautan masuk:** sidebar docs ("Katalog model"), halaman `/docs/models`, `/docs/api/models`, `/docs/api/embeddings`, footer. Menautkan baris `/pricing` ke detail model atau menambah "Lihat katalog lengkap" di home = **menyentuh halaman yang sudah live** → P1 dan perlu "oke" Ranupane.
- `llms.txt` (P2, §8.2) ikut memuat `/models`.

### 7.8 Acceptance — docs site, katalog, detail model (rev. 2)
Tambahan di atas "Acceptance umum semua halaman docs" (§7) dan §12.
**Docs (layout/anatomi):**
- Sidebar = persis `docsNav.ts` §7.3.1; tidak ada item untuk halaman yang belum ada (tidak ada link mati); tidak ada grup Gambar/Video/Audio.
- Setiap `<h2>`/`<h3>` punya `id` unik; membuka `/docs/...#id` langsung menggulir ke heading; tombol salin tautan jalan.
- Setiap blok kode ber-`CodeTabs` punya tab cURL, Python, TypeScript yang isinya setara; semua memuat `ROUTERKU_API_KEY` dan base URL `https://api.kukerjain.dev/v1` (Anthropic: tanpa `/v1`); `grep "sk-"` pada kode & hasil build kosong; Salin menyalin tab aktif.
- Tidak ada klaim endpoint yang 404 (§1). Tidak ada kata fee/biaya QRIS/persen biaya di halaman mana pun.
- 390 px: drawer sidebar bisa dibuka/ditutup dengan keyboard; blok kode & parameter tidak membuat halaman overflow.
**Katalog `/models`:**
- `curl -s /models` → 200 dan HTML SSR sudah memuat daftar model (bukan cangkang kosong); angka "Model" = jumlah di `/v1/models` saat itu.
- Tab hanya yang jumlahnya > 0 (sekarang Chat/Embedding/Decision) dan jumlah per tab = hitungan `mode` live.
- Tiap filter (vision, reasoning, gratis, ZDR, konteks panjang, off-peak, penyedia) memberi hasil yang cocok dengan field-nya (uji silang 3 filter dengan `/api/models`); kombinasi = AND; Reset mengembalikan daftar penuh; state ada di URL dan bertahan setelah reload.
- Harga di katalog = harga `/pricing` untuk model yang sama (cek 3 model, termasuk satu gratis dan satu berharga konteks panjang); tidak ada harga di-hardcode (`grep`).
- Model dengan `context_length` null/0 menampilkan "—", bukan 0 atau kosong.
- API `api.kukerjain.dev` mati → halaman tetap tampil dari snapshot dengan penanda "data cadangan" (pola `/pricing`).
**Detail `/models/<id>`:**
- **Semua id live** (82; termasuk `gemini/gemini-3.5-flash`, `qwen3.8-27b:free`, `models/gemini-flash-latest`): `curl -I` langsung = **200**, ada di sitemap, H1 + Model ID + tabel harga ada di HTML awal.
- id tidak dikenal → HTTP 404 bermerek (`noindex`).
- Harga di halaman = backend apa adanya (cek 3 model vs `/api/models` dan `/v1/models`); model gratis "GRATIS"; model berharga konteks panjang menampilkan ambang + harganya; `deepseek-v4-pro` menampilkan jadwal off-peak dengan konversi WIB.
- Snippet cURL/Python/TypeScript berisi id model halaman itu (termasuk yang ber-`/` dan `:`, string tidak rusak) dan `ROUTERKU_API_KEY`; Salin menyalin tab aktif; snippet cURL chat pada satu model dicoba Ranupane dengan key-nya (agent tidak punya key).
- Kartu "Cocok untuk / Perlu diperhatikan" hanya memuat kalimat dari §7.5.1; tidak ada kalimat yang tidak bisa ditelusuri ke field.
- Tidak ada bagian untuk field GAP (Output maks, Tokenizer, Tool calling, Akses, Skor, Provider/rute) kecuali setelah Q20 diisi.
- Title/description/canonical/JSON-LD sesuai §7.7; build hijau; `/` dan `/pricing` tidak berubah selain yang disetujui.

---

## 8. Maklumat inti & tambahan untuk user

### 8.1 Maklumat inti

#### `/cara-kerja` — Apa itu routerKu & cara mulai (P0)
- **Tujuan:** user awam paham routerKu, cara daftar, top-up, dan bagaimana saldo terpakai, tanpa membaca docs teknis.
- **Outline:** (1) apa itu routerKu: satu API key untuk banyak model, endpoint standar OpenAI/Anthropic, bayar Rupiah via QRIS tanpa kartu kredit; (2) daftar: email+password atau Google (LIVE dari `/api/auth/methods`, sembunyikan opsi yang `false`) + verifikasi email; (3) top-up QRIS, min/maks LIVE; (4) buat API key + kontrol per key; (5) saldo & tagihan per token: input/output/cache dihitung terpisah, saldo dalam Rupiah, model gratis tidak memotong saldo, saldo habis → 402; (6) link ke `/pricing`, `/docs/quickstart`, `/faq`. Pakai ulang visual alur dari home (`FlowCards`).
- **Sumber data:** LIVE (min/maks, jumlah model, metode login) + STATIS (alur).
- **Acceptance:** angka min/maks sama dengan `/api/billing/config`; tidak ada fee/0,7%; CTA daftar/masuk benar; konsisten dengan home & `/pricing`; tidak menyebut paket/langganan.
- **Prioritas:** P0.

#### Referensi harga
- **Tujuan:** satu sumber kebenaran harga.
- **Route:** `/pricing` (sudah live, **tidak diubah**). Halaman lain hanya **menautkan** ke `/pricing`, tidak menyalin harga.
- **Sumber data:** LIVE (sudah ada).
- **Acceptance:** tidak ada harga model yang di-hardcode di halaman baru (`grep`).
- **Prioritas:** P0.

### 8.2 Maklumat tambahan

| Route | Prio | Tujuan | Outline | Sumber | Acceptance |
|---|---|---|---|---|---|
| `/faq` | P0 | Jawab pertanyaan umum | Grup: Umum, Akun & daftar, Top-up & saldo, Model & harga, Privasi/ZDR, Teknis/integrasi, Dukungan. Pakai accordion `PricingFaq`. Jawaban hanya fakta §1; yang butuh keputusan (refund, kedaluwarsa saldo) → `[TBD]` | STATIS + LIVE + INPUT | JSON-LD `FAQPage` valid; tidak ada jawaban fiktif; angka live; tanpa fee QRIS |
| `/kontak` (ganti `/contact` sisa clone) | P0 | Cara menghubungi | Email `support@kukerjain.dev` (sudah di footer); tiket di dashboard (menu Support, butuh login); channel lain & jam layanan **[TBD: Q5]**; link ke FAQ | STATIS + INPUT | Hanya kanal yang terkonfirmasi; `mailto` benar; rapi di 390 px |
| `/legal` | P0 | Indeks dokumen legal | Tautan ke Syarat, Privasi, Refund | STATIS | Menggantikan indeks sisa Clerk |
| `/legal/terms` — Syarat & Ketentuan | P0 (diblokir Q2) | Ketentuan layanan | Kerangka usulan: ruang lingkup, akun & API key, pembayaran & saldo, penggunaan yang diizinkan/dilarang, ketersediaan layanan, batas tanggung jawab, perubahan, kontak. **Seluruh isi hukum `[TBD: teks resmi dari Ranupane]`** | INPUT | Tidak ada teks karangan agent; tanggal berlaku dari Ranupane; `terms_url` backend diisi Ranupane setelah live |
| `/legal/privacy` — Kebijakan Privasi | P0 (diblokir Q2) | Data yang diproses | Kerangka usulan: data akun, data penggunaan (metadata request), pembayaran (penyedia QRIS), ZDR & model gratis, retensi, hak user, kontak. **Isi `[TBD]`** | INPUT + LIVE (jumlah ZDR) | Pernyataan soal model gratis non-ZDR hanya bila Q9 disetujui; `privacy_url` backend diisi Ranupane |
| `/legal/refund` — Kebijakan Refund | P1 (diblokir Q3) | Aturan pengembalian saldo | **Seluruhnya `[TBD: aturan refund dari Ranupane]`** | INPUT | Tidak ada angka/jangka waktu karangan |
| `/changelog` | P1 | Riwayat perubahan layanan | Entri (tanggal, judul, isi) dari satu file `changelog.ts`; terbaru di atas; feed `/changelog.xml` opsional (P2) | STATIS (diisi dari perubahan nyata) | Hanya perubahan nyata; menggantikan `/changelog` Clerk |
| `/status` | P2 | Status layanan | Cek dari server: `GET /v1/models` (200 = API hidup), `GET /api/branding` (200 = dashboard/API), `GET /api/billing/config` (200 = top-up aktif); tampil hijau/merah + waktu cek. Tidak ada endpoint health khusus (`/api/health` = 404; `/health` hanya mengembalikan halaman SPA) → **dilarang mengarang** uptime %/riwayat insiden. Opsi eksternal: Q7 | LIVE | Merah saat upstream gagal; cache ≤ 60 dtk; timeout 3 dtk; tanpa angka uptime yang tidak diukur |
| `/tentang` | P2 | Tentang routerKu | Siapa di balik routerKu, misi singkat | INPUT | Isi dari Ranupane |
| `/llms.txt`, search docs | P2 | Mudah dibaca agent/AI | `llms.txt` dari `docsNav.ts`; search sisi klien | STATIS | Hanya URL yang 200 |

> `/affiliate`, paket token, dan kuota token gratis **tidak** dibuat sampai Q8 dijawab (tidak bisa dicek tanpa login).

---

## 9. Fitur terpisah — Switch "Masuk/Daftar" → "Dashboard" di header (P1, F4)

- **Tujuan:** pengunjung yang sudah login di dashboard melihat tombol **Dashboard**, bukan Masuk/Daftar, di header landing.
- **Status sekarang (terverifikasi):** belum ada kode `postMessage`/iframe untuk ini di repo. `HomeHeader` selalu menampilkan "Masuk" dan "Daftar" (`https://api.kukerjain.dev/login`, `/register`; markup sudah punya penanda `data-auth data-signed-out`); mobile lewat `HomeMobileNav`.
- **Fakta dashboard:** token sesi (JWT) tersimpan di `localStorage` kunci `sumorouter.token` pada origin `api.kukerjain.dev` (`src/lib/api.ts`); `/` di dashboard mengarahkan ke `/quickstart` bila sudah login. Respons `api.kukerjain.dev` saat ini **tidak** memuat `X-Frame-Options`/CSP `frame-ancestors` (dicek 13 Des 2026), jadi iframe diizinkan — jangan sampai berubah.
- **Desain:**
  1. **Halaman jembatan statis** di dashboard: `public/auth-bridge.html` (terlayani di `https://api.kukerjain.dev/auth-bridge.html` oleh Worker dashboard). Skrip kecil: baca `localStorage.getItem('sumorouter.token')`; `loggedIn = ada token && belum expired` (decode `exp` JWT tanpa verifikasi, hanya untuk UI); `window.parent.postMessage({ type: 'routerku:auth', loggedIn }, 'https://router.kukerjain.dev')` — **targetOrigin persis origin landing, bukan `'*'`**; dengarkan event `storage` untuk kunci itu supaya mengirim ulang saat login/logout di tab lain.
  2. **Di landing:** komponen `AuthSwitch` merender `<iframe src="https://api.kukerjain.dev/auth-bridge.html" hidden tabindex="-1" aria-hidden="true">` sekali (di layout) + listener `message` yang **hanya** menerima bila `event.origin === 'https://api.kukerjain.dev'`, `event.data?.type === 'routerku:auth'`, dan `typeof loggedIn === 'boolean'`. Render server tetap signed-out (SSR/SEO tidak berubah). Setelah pesan valid: "Masuk | Daftar" diganti satu tombol "Dashboard" → `https://api.kukerjain.dev/quickstart` (Q11). Tanpa pesan dalam 1,5 dtk → tetap signed-out. Cek ulang saat `visibilitychange`/fokus tab.
  3. **Token TIDAK PERNAH dikirim ke landing** — hanya boolean. (Nama/email tidak di P1; opsional P2 dan butuh keputusan privasi.)
  4. Slot tombol auth punya lebar tetap/skeleton supaya header tidak bergeser.
- **Sumber data:** STATIS (kode), tanpa API baru.
- **Di luar `landing/`:** satu file statis di `public/` dashboard (diizinkan `AGENTS.md` sebagai aset statis, tapi menyentuh repo dashboard dan memicu `deploy-worker.yml`) → **perlu izin Ranupane (Q11)**. Menambah header `Content-Security-Policy: frame-ancestors https://router.kukerjain.dev` untuk file itu butuh ubah Worker (`deploy/worker/`, area ⛔ di `AGENTS.md`) → P2 dengan izin terpisah.
- **Acceptance:**
  - Belum login: header menampilkan Masuk + Daftar (desktop & mobile), tanpa error konsol.
  - Sudah login di api.kukerjain.dev lalu buka router.kukerjain.dev: "Dashboard" tampil ≤ 2 dtk, link benar; logout di tab lain → kembali ke Masuk/Daftar tanpa reload.
  - `postMessage` palsu dari origin lain **diabaikan** (diuji).
  - Tidak ada token/JWT di `postMessage`, DOM landing, log, atau commit.
  - Diuji di Chrome, Firefox, Safari (macOS & iOS), mode privat. Asumsi bahwa iframe same-site (keduanya di `kukerjain.dev`) bisa membaca `localStorage` **belum terverifikasi**; kalau gagal di satu browser, fallback ke signed-out (tidak boleh rusak) dan dicatat di PR.
  - Build landing & dashboard hijau; tidak ada perubahan logic dashboard selain file statis baru.

---

## 10. Open questions (hanya Ranupane yang bisa memutuskan)

Urut dari yang paling memblokir:

1. **Q1 — Sisa clone Clerk (±55 rute) yang live:** hapus semua, redirect ke `/`, atau noindex? (`/legal/*`, `/changelog`, `/contact`, `/security`, `/blog`, `/billing`, `/mcp`, `/platform`, …). Agent tidak boleh menghapus tanpa jawabanmu. [TBD: hapus / redirect / noindex]
2. **Q2 — Isi Syarat & Ketentuan dan Kebijakan Privasi:** teks resmi dari siapa/mana? [TBD: teks atau sumber], tanggal berlaku [TBD], nama pemilik/usaha yang tercantum [TBD], hukum yang berlaku [TBD]. Agent tidak boleh membuat teks hukum.
3. **Q3 — Kebijakan refund:** ada atau tidak; syarat, batas waktu, mekanisme (top-up salah, saldo tak terpakai); saldo kedaluwarsa atau tidak. [TBD: aturan refund]
4. **Q4 — Domain docs:** `router.kukerjain.dev/docs` (default PRD) atau subdomain `docs.…`? (katalog model: Q17) [TBD]
5. **Q5 — Kanal support:** hanya `support@kukerjain.dev` atau tambah WhatsApp/tiket/Telegram? Jam layanan & target waktu respons? [TBD] (nomor WhatsApp **tidak** ditaruh di repo public kecuali kamu setuju.)
6. **Q6 — Bahasa:** Indonesia saja, atau ID + EN? [TBD]
7. **Q7 — Status page:** halaman `/status` buatan sendiri (cek live sederhana, §8.2) atau layanan eksternal? [TBD]
8. **Q8 — Fitur akun yang butuh login untuk dicek:** paket token, kuota token gratis, affiliate, kupon — aktif dan boleh dipromosikan? (`/api/packages` = 401 tanpa login.) [TBD]
9. **Q9 — Klaim data/privasi:** boleh menulis "prompt dan jawaban tidak disimpan, hanya metadata (model, token, biaya, waktu)" (klaim docs SumoRouter, belum diuji di instance ini) dan "model gratis (13 saat ini) tidak ZDR"? [TBD: setuju/ubah redaksi]
10. **Q10 — Limit default akun** (selain limit per model dari API) dan batas ukuran body (docs dashboard menyebut 32 MB): [TBD angka resmi]
11. **Q11 — Switch Login→Dashboard:** boleh tambah `public/auth-bridge.html` di repo dashboard? Link "Dashboard" ke `/quickstart` atau halaman lain? [TBD]
12. **Q12 — `robots.txt`:** apakah dikelola Cloudflare (managed robots.txt) dan boleh ditimpa file di `landing/public/robots.txt`? [TBD]
13. **Q13 — Dependency baru:** boleh MDX dan/atau syntax highlighter (opsi B §4)? [TBD: ya/tidak, paket apa]
14. **Q14 — Penulisan merek di backend:** "routerKu" (landing) vs "RouterKu" di `/api/branding` (`site_name`, `site_title` "RouterKu — satu API untuk semua model") — disamakan di admin (urusanmu)? [TBD]
15. **Q15 — Isi awal `/changelog` dan `/tentang`** (tanggal peluncuran, cerita singkat): [TBD]

**Tambahan rev. 2 (docs & katalog model; urut dari yang paling memblokir F1/F1b; tiap pertanyaan punya default supaya agent tidak berhenti total):**

16. **Q16 — Bentuk docs:** yupi = satu halaman panjang dengan anchor (`#decisions`). PRD merekomendasikan multi-halaman `/docs/...` dengan tampilan yang sama (SEO per topik, tautan langsung). Pakai multi-halaman (default) atau satu halaman persis yupi? [TBD]
17. **Q17 — Alamat katalog model:** `router.kukerjain.dev/models` (default PRD) atau subdomain seperti yupi (`models.…`)? Subdomain = DNS/route Cloudflare baru, bukan urusan agent coding. Digabung dengan Q4 (domain docs). [TBD]
18. **Q18 — Tema docs & katalog:** yupi dark-only tanpa toggle. Ikut tema landing (token kukerjain light + dark) atau dark-only? Perlu toggle baru? Default: ikut tema landing, tanpa toggle baru. [TBD]
19. **Q19 — Nama & logo penyedia:** `owned_by` mentah (21 nilai; 14 model kosong; mis. `moonshoot`, `mimo`, `z.ai`, `gemini`, `netra-runtime`, `sumopod`). Boleh dibuat `providerNames.ts` (nama tampilan + logo bila ada di `public/logos`) dan model tanpa `owned_by` masuk grup "Lainnya"? Nama yang ragu ditandai [TBD] untuk kamu cek. Default: ya, pemetaan statis + "Lainnya".
20. **Q20 — Field yang tidak ada di API:** nama tampilan rapi ("Claude Sonnet 5.5" vs `claude-sonnet-5-5`), output maks, tool calling, modalitas file/audio, tokenizer, parameter yang didukung, skor/peringkat benchmark (yupi memakai Artificial Analysis). Pilihan: (a) tidak ditampilkan (default); (b) kamu mengisi `modelMeta.ts` per id; (c) tambah field di backend (di luar agent); (d) benchmark pihak ketiga (cek lisensi & sumber). Agent tidak boleh menebak. [TBD]
21. **Q21 — Arti `discount_label`:** harga di API sudah setelah diskon, atau belum? (yupi menampilkan harga normal dicoret; routerKu hanya punya label `-30%`/`-20%` di 4 model, tanpa harga normal.) Default: harga backend apa adanya + badge label, tanpa harga coret. [TBD]
22. **Q22 — Tab konfigurasi:** selain cURL/Python/TypeScript, tampilkan tab "Claude Code" dan "Codex" di detail model chat seperti yupi? Kompatibilitas tiap model belum diuji (§13). Default: hanya cURL/Python/TypeScript sampai kamu menguji. [TBD]
23. **Q23 — ID model "aneh":** `models/gemini-flash-latest` → URL `/models/models/gemini-flash-latest`; varian `:fast`/`:night`/`:netra`/`:tencent`/`:free` tampil sebagai model terpisah. Oke seperti ini (default) atau digabung/disembunyikan? [TBD]
24. **Q24 — `GET /v1/key`:** ada (401 tanpa key; belum tercatat di PRD awal; POST → 405) tapi bentuk respons tak diketahui tanpa key. Mau kamu uji dengan key-mu lalu kirim contoh respons supaya halaman docs "Informasi API key" (padanan yupi) bisa dibuat? Default: tidak didokumentasikan. [TBD]
25. **Q25 — Urutan & kolom katalog:** default gratis dulu lalu harga input naik (pola yupi), kolom Input/Output/Cache read, tanpa "Efektif" dan tanpa Skor. Setuju, atau urut nama / lainnya? (`created` semua jatuh 10–12 Des 2026 → bukan tanggal rilis, tidak dipakai untuk "terbaru".) [TBD]

---

## 11. Urutan fase (rekomendasi)

| Fase | Isi | Prasyarat | Ditunjukkan sebelum merge |
|---|---|---|---|
| **F0** | §6.1 bersih-bersih clone Clerk (sesuai Q1), §6.2 `DocsLayout` + nav (sidebar §7.3.1), §6.3 sitemap/robots/404, fondasi data `getModelCatalog` + `modelHref` (§7.6; tanpa UI) | Q1, Q12, Q13 | Screenshot `/docs` berlayout (1440 + 390), bukti `curl /legal/privacy` bukan Clerk |
| **F1** | Docs P0: `/docs`, quickstart, authentication, api-keys, api, chat-completions, messages, models (API), streaming, `/docs/models` (penjelasan Model ID, §7.1), zdr, errors, billing, integrations (+claude-code, openai-sdk) | F0, Q4, Q6, Q9 | Screenshot tiap halaman; contoh curl diuji dengan key milik Ranupane (agent tidak punya key) |
| **F1b** *(rev. 2)* | §7.4 katalog `/models`, §7.5 detail `/models/<id>` (semua id live), §7.7 sitemap & SEO model, tautan dari sidebar/docs | F0 (data + layout); Q17, Q18, Q19, Q20, Q21, Q22, Q23, Q25 punya default — agent jalan dengan default, tidak menunggu | Screenshot `/models` (1440 + 390; tab Chat/Embedding/Decision, satu filter aktif), 4 detail (gratis, harga konteks panjang, off-peak `deepseek-v4-pro`, embedding), hasil `curl -I` untuk **semua** id (200), jumlah URL model di sitemap = jumlah model |
| **F2** | `/cara-kerja`, `/faq`, `/kontak`, perbaiki link `#docs` di home | F1, Q5 | Screenshot home sebelum/sesudah (hanya link berubah) |
| **F3** | `/legal`, `/legal/terms`, `/legal/privacy` (+ `refund` P1) | **teks dari Ranupane (Q2, Q3)** | Screenshot + teks final persis darinya |
| **F4** | Switch Login→Dashboard (§9) | Q11 | Gif/rekaman singkat (login → header berubah → logout) + hasil uji browser |
| **F5** | Docs P1/P2 (responses, embeddings, caching, long-context/off-peak, rate-limits, examples, integrasi lain, decisions), `/changelog`, `/status`, `/tentang`, `llms.txt`, search | Q7, Q8, Q10, Q15 | Screenshot |

Jangan menambah fase atau fitur di luar PRD tanpa persetujuan. (F1b ditambahkan di rev. 2 atas permintaan Ranupane; F5 tetap memuat search docs dan konten P1/P2.)

---

## 12. Aturan commit, review, dan deploy (WAJIB untuk agent mana pun)

- **Author/committer:** `Ranupane Rimba Argana <ranupaners@gmail.com>` (`git config user.name "Ranupane Rimba Argana"`, `git config user.email "ranupaners@gmail.com"`).
- **Conventional Commits berbahasa Indonesia:** `tipe(scope): ringkasan imperatif`, ±50 karakter, huruf kecil, tanpa titik. Contoh: `feat(docs): tambah layout dan navigasi docs`, `fix(landing): arahkan tombol docs ke rute nyata`, `feat(legal): tambah halaman syarat dan ketentuan`. Satu perubahan logis per commit; badan commit menjelaskan *kenapa*.
- **Tanpa `Co-authored-by`** dan tanpa atribusi agent/AI di commit, PR, atau file.
- **Deploy hanya lewat GitHub:** branch → PR → merge ke `main` → GitHub Actions (`deploy-landing.yml` untuk `landing/**`). **Jangan pernah build/deploy dari VPS**, jangan `wrangler deploy` manual.
- **Tunjukkan visual sebelum merge:** screenshot hasil jadi desktop + mobile (390 px), bukan screenshot proses. Jangan merge tanpa "oke" Ranupane.
- **Cek sebelum minta review:** `cd landing && npm ci && npm run build` lolos; `grep` tidak menemukan secret, `sk-` asli, nomor telepon, `fee_percent`/"0,7"/"fee"; `/` & `/pricing` tidak berubah selain yang diminta; `git diff` tidak menyentuh area ⛔ di `AGENTS.md` (dashboard/Worker) kecuali F4 yang sudah diizinkan.
- Repo **PUBLIC**: jangan commit `.env`, key, token, data customer, atau aset berlisensi/bayar.

---

## 13. Fakta yang BELUM terverifikasi (jangan ditulis sebagai fakta di situs)

- Satuan `usage.cost` di respons chat (USD vs Rupiah) dan perilaku setelah request berbayar: streaming (usage di chunk terakhir), tool calling, vision, reasoning, `/v1/responses`, `/v1/messages` dengan model non-Claude, `count_tokens`. Yang terverifikasi hanya bahwa endpoint **ada** (401 tanpa key), bukan hasil request ber-key.
- Kode error selain 401 (402, 403, 413 body > 32 MB, 429 + `Retry-After`, 502, 500).
- Limit default per akun; apakah ada limit "per akun" selain per key dan per model.
- Top-up pending kedaluwarsa 24 jam; saldo masuk otomatis; kupon sekali pakai per akun; mode Compare di Playground (semua dari docs upstream).
- Klaim "prompt/jawaban tidak pernah disimpan" (docs upstream) dan kebijakan retensi metadata.
- Status aktif paket token, kuota token gratis, affiliate, kupon (butuh login).
- Kompatibilitas end-to-end tiap tool (Claude Code, Cursor, Codex CLI, OpenCode, Cline, SDK, LangChain, dst.) dengan routerKu; konfigurasinya dari kode dashboard upstream, belum diuji dengan key routerKu.
- Iframe same-site `api.kukerjain.dev` bisa membaca `localStorage` di semua browser (Safari/ITP, mode privat, Firefox).
- Apakah `robots.txt` di-inject Cloudflare.
- Apakah metode login & pendaftaran (Google, email) tetap aktif saat launch (dibaca live dari `/api/auth/methods`).
- (rev. 2) Bentuk respons `GET /v1/key` (ada, 401 tanpa key).
- (rev. 2) Apakah semua model chat benar-benar melayani `/v1/messages` dan `/v1/responses` (menentukan baris "Endpoint" di detail model dan tab Claude Code/Codex, Q22).
- (rev. 2) Arti `discount_label` (harga di API sudah termasuk diskon atau belum, Q21) dan arti `created` (terlihat sebagai waktu sinkron).
- (rev. 2) Apakah `limits` per model (27 model, 14 di antaranya berbayar) adalah batas efektif; batas default akun/key (Q10).
- (rev. 2) Pemetaan `owned_by` → penyedia asli (21 nilai mentah, 14 kosong, Q19).
- (rev. 2) Apakah route splat TanStack Start di Worker (`cloudflare_module`) melayani id ber-`/` dan `:` lewat SSR dengan status 200 — **wajib diuji** di PR F1b dengan `curl -I` untuk semua id.
- (rev. 2) Hasil nyata request ber-key untuk contoh snippet di halaman model (agent tidak punya key; diuji Ranupane).
- Ada/tidaknya model nonaktif di balik 82 model publik (catatan internal lama menyebut 110 total/101 aktif; API publik hanya mengembalikan 82).

---

## 14. Lampiran — catatan studi referensi YupiAI (rev. 2, dicek 13 Des 2026 ±14.00–15.30 WIB)

Semua poin di bawah **teramati langsung** (curl + Chrome headless 1440×900 dan 390×844). Catatan mentah, screenshot, dan skrip: `/workspace/routerku-prd/ref-yupi/` (`NOTES.md`, `shots/`, `detail/`, `sitemap-urls.txt`) dan data routerKu yang diambil hari itu: `/workspace/routerku-prd/ref-routerku/`. Isi YupiAI (nama, harga, jumlah model) adalah snapshot hari itu dan **bukan** acuan data routerKu.

### 14.1 https://docs.yupi.ai.id
- **Framework:** bukan framework docs. HTML sudah berisi seluruh isi (±625 KB, prerender) lalu dihidrasi oleh bundel `/assets/index-*.js` (**bundel yang sama** dengan models.yupi.ai.id → satu aplikasi Vite + React multi-host). Bukti: tag `<script type="module" src="/assets/index-….js">`, komentar di HTML menyebut `vite.config.js` dan `vercel.json`; ikon lucide (`lucide-menu`, `lucide-arrow-left`); kelas Tailwind v4 (`bg-(--dash-ground)`); font Inter + JetBrains Mono; header `x-vercel-id`/`x-vercel-cache` di belakang Cloudflare. Tidak ditemukan jejak Mintlify/Fumadocs/Nextra/Starlight/Docusaurus/GitBook/VitePress di HTML.
- **Satu halaman:** `https://docs.yupi.ai.id/` memuat semua; `/quick-setup`, `/katalog`, `/llms.txt`, `/openapi.json` → 404; `/docs` → 301. 30 `<section id>` (`pengenalan`, `quick-setup`, `katalog`, `codex-claude`, `vscode-agents`, `local-agents`, `chat-apps`, `media-images`, `media-edits`, `media-videos`, `media-models`, `media-errors`, `audio-speech`, `audio-transcriptions`, `audio-chat`, `audio-billing`, `audio-errors`, `decisions`, `embeddings`, `rerank`, `billing-quickstart`, `kredit`, `usage-inference`, `credits`, `key-info`, `usage-stats`, `generation`, `billing-errors`, `cursor`, `kedaluwarsa`); tinggi dokumen 86.432 px.
- **Sidebar ("Daftar Isi"), 7 grup / 30 item:** Mulai (Dasar API · Tutorial Quick Setup · Model & Model ID) · Setup Manual (Codex & Claude Code · Cline, Roo & Kilo · Agent lokal · Aplikasi chat) · Gambar & video (Buat gambar · Edit gambar · Buat video · Model & parameter · Error gambar & video) · Audio (Teks ke suara · Transkripsi · Audio di chat · Tagihan audio · Error audio) · Decisions, embeddings & rerank (Decisions · Embeddings · Rerank) · Usage & billing (Quick start · Token vs kredit · Usage di response · Saldo kredit · Informasi API key · Statistik pemakaian · Detail per request · Error response) · Catatan (Status Cursor · Masa aktif saldo). Sticky, tiap item beraikon, aktif = scroll-spy (diuji: gulir ke `#decisions` → "Decisions" aktif; klik "Embeddings" → URL `#embeddings`). Mobile: tombol "Buka navigasi" → drawer kiri.
- **Tidak ada:** input pencarian (0 `<input>`), toggle tema, pengalih bahasa, TOC kanan, breadcrumb, prev/next, edit/feedback, `<table>` (0). Tema dark saja: dengan `prefers-color-scheme: light` tetap `rgb(8,9,10)`, `color-scheme: dark`. Skrip boot memuat logika locale `id`/`en` (`yupiai:locale`) tetapi isi tetap Indonesia.
- **Anatomi:** H1 "Panduan YupiAI Gateway" + lead dengan tanggal "terakhir diperiksa" per bagian; eyebrow "01. Pengenalan" ber-ikon; kartu kunci-nilai dengan ikon salin per baris (OpenAI `https://gateway.yupi.ai.id/v1`, Anthropic `https://gateway.yupi.ai.id` tanpa `/v1`, Autentikasi `Bearer yupi_ai_xxxxxxxx`, Model); callout ("Endpoint Anthropic tidak memakai /v1"); 72 blok `<pre>` dengan bar judul ("Terminal", "Terminal · OpenAI Chat Completions", "response · field usage") + "Salin"; tab **cURL / JavaScript / Python** pada blok API; 16 badge metode (`POST`/`GET`) + URL + salin; daftar parameter (nama · tipe · "wajib" · deskripsi, header ditandai "header", mis. `Idempotency-Key`); respons JSON + daftar field bersarang; daftar error "status · kode"; penutup "Butuh panduan lain?" + "Kembali ke Beranda".
- **Isi API yang dicakup:** `POST /v1/chat/completions`, Anthropic Messages, Responses, `/v1/images`, `/v1/images/edits`, `/v1/videos`, `/v1/audio/speech`, `/v1/audio/transcriptions`, `/v1/decisions`, `/v1/embeddings`, `/v1/rerank`, `GET /v1/credits`, `/v1/key`, `/v1/usage`, `/v1/generation`, `GET /v1/images/models`, `/v1/videos/models`, `/v1/audio/models`. Section "Token vs kredit" menjelaskan rumus harga (4 multiplier) + contoh hitung; section Error memakai amplop error OpenAI + tabel kode (401 `missing_api_key`, 402 `insufficient_quota`, 429 `rate_limit_exceeded`, 502 `gateway_unavailable`, …).
- **Meta/SEO:** title "Dokumentasi YupiAI | Setup API Key & Base URL"; description; `robots index,follow,max-image-preview:large`; canonical `https://docs.yupi.ai.id/`; OG + Twitter (gambar 1200×630); JSON-LD `Organization` + `WebSite`; `sitemap.xml` di docs.yupi.ai.id berisi 343 URL gabungan (1 docs, 338 model, + yupi.ai.id, status, tutor); `robots.txt`: `Allow: /`, `Disallow` untuk /dash, /reset-password, /auth/callback, /callback, /oauth/, /cf-error + 2 baris `Sitemap:`.

### 14.2 https://models.yupi.ai.id
- **Katalog (`/`):** header "Katalog model" + hitungan (351 model, 61 provider). Tab (`role=tab`): Teks 121 · Gambar 66 · Video 32 · Audio 75 · Embedding 13 · Rerank 5 · Decisions 39 (jumlah = 351). Subjudul berbeda per tab (mis. Teks: "Chat, kode, dan agent · multiplier · kredit per 1 token"; Gambar: "… kredit per unit tertulis · tagihan mengikuti biaya aktual tiap request"; Rerank: "… tanpa tarif tetap …").
- **Filter:** kotak "Cari model" (`type=search`); chip kemampuan per tab — Teks: Baca gambar, Baca file, Baca video, Dengar audio, Tool calling, Reasoning, Gratis; Gambar: Buat gambar, Edit gambar, Juga chat; Video: Dengan audio, Dari gambar; Audio: Teks ke suara, Transkripsi, Kloning suara, Gratis; Embedding/Rerank/Decisions: Baca gambar (+ Gratis). Chip penyedia berjumlah ("Semua", "Model Gratis 14", Google 12, Qwen 11, …, "29 penyedia lain"). Diuji: kombinasi chip menyempit (Teks 121 → Baca gambar 87 → …), "Gratis" 12 sedangkan chip "Model Gratis" 14 (dua definisi); search "claude" → 5.
- **Kolom tab Teks:** Model (logo, nama, id mono) · Kemampuan (ikon) · Konteks (mis. "1jt", "200rb") · Skor (Intelligence Index + peringkat "#53") · Input (Terdaftar, Efektif) · Output (Terdaftar, Efektif) · chevron. "GRATIS" menggantikan harga; promo ditampilkan "harga promo, normal X" dengan coretan. Tab lain: Model · Kemampuan · Tarif (mis. "mulai 7.500 kredit per gambar", "kredit per detik", "kredit per karakter", "Biaya aktual per request" untuk rerank). Header Model/Konteks/Skor/Input/Output bisa diurutkan (default tampak: gratis dulu lalu Efektif naik).
- **State:** tab/filter/search **tidak** mengubah URL (tetap `/`); `?q=`, `?tab=`, `?provider=` tidak berefek.
- **URL detail:** `https://models.yupi.ai.id/<provider>/<model>` (324 URL) dan 14 id datar (mis. `/free-models`, `/free-trial`, `/free-nemotron-3.5-lightning`). Model ber-`:` ditautkan sebagai `/liquid%2Flfm-3-1.7b%3Afree`: klik di aplikasi → halaman tampil; **dibuka langsung (curl) → HTTP 404** (diuji pada satu sampel; `/liquid/lfm-3-1.7b:free` juga 404) dan tidak ada di sitemap (338 URL model vs 351 model). Halaman 404: "DI LUAR PETA — Waduh. Sepertinya kamu melangkah terlalu jauh."
- **Detail (diuji 13 halaman, semua jenis):** qwen/qwen3.7-plus, anthropic/claude-sonnet-5.5, upstage/solar-mini-4-5 (promo 90%), free-models, liquid/lfm-3-1.7b:free (teks); recraft/recraft-v4.1-flash, openai/gpt-image-2 (gambar); x-ai/grok-imagine-video-1.5-lite (video); mistralai/voxtral-mini-tts-3-0, deepgram/nova-3 (audio TTS/STT); cohere/embed-5-fast (embedding); cohere/rerank-5-fast (rerank); baseten/joey-1 (decisions). Bagian: header (Model ID + Base URL `https://gateway.yupi.ai.id/v1` dengan salin) → 01 Ringkasan (+ Cocok untuk / Perlu diperhatikan) → 02 Tarif → [Intelegensi bila ada skor] → [Provider bila ada rute] → Spesifikasi → Konfigurasi → Model lain; footer "Katalog model · Dokumentasi · Harga kredit".
  - **Teks:** tarif 4 baris (Input, Tulis cache, Baca cache, Output) × Terdaftar/Efektif + "cache hit 63%"; tabel Provider (Nama, Trafik, Cache hit, Input, Output); Spesifikasi: Kemampuan, Konteks, Output maks, Tokenizer, Modalitas, Tool calling, Akses, Upstream, Kepadatan; Konfigurasi tab **Codex** (`~/.codex/config.toml`), **Claude Code** (`ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_MODEL`), **cURL** (`/v1/chat/completions`).
  - **Gambar:** tarif per gambar (atau per token untuk gpt-image-2); Spesifikasi: Kemampuan, Modalitas, Rasio aspek (daftar), Gambar masukan maks; snippet `POST /v1/images` (tab "Buat gambar"/"Edit gambar" bila bisa edit).
  - **Video:** tarif per detik per resolusi (480p/720p/1080p) + gambar masukan; Spesifikasi: Durasi, Resolusi, Rasio aspek, Audio; snippet `POST /v1/videos` + polling status.
  - **Audio:** TTS tarif per karakter, Pilihan suara ("66 suara, misalnya …"); STT tarif per menit audio; snippet `/v1/audio/speech` / `/v1/audio/transcriptions`.
  - **Embedding / Rerank / Decisions:** Embedding & Decisions = tarif per token (kolom Terdaftar saja) + Endpoint (`POST /v1/embeddings`, `/v1/decisions`) + 1 snippet; Rerank = "tidak punya tarif tetap" + `POST /v1/rerank`.
  - Model gratis: semua baris "GRATIS", Akses "Starter sampai Business" + catatan "Akses dibatasi".
- **Meta/SEO:** title detail "Qwen3.7 Plus (qwen/qwen3.7-plus) · Tarif & Spesifikasi | YupiAI"; description memuat ringkasan + tarif efektif; canonical per model; JSON-LD `Organization` + `WebSite` + `BreadcrumbList` (Beranda YupiAI › Katalog model › nama); HTML detail sudah berisi konten (SSG).
- **Mobile 390 px:** tab & chip scroll horizontal; baris jadi kartu dua tingkat (nama, ikon + konteks, harga di bawah); detail satu kolom.

### 14.3 Yang sengaja TIDAK ditiru
Skrip installer, hitungan "tarif efektif"/rute upstream/trafik/cache hit, tier "Starter ke atas", benchmark Intelligence Index, jenis gambar/video/audio/rerank, harga dalam "kredit", filter yang tidak bisa dibagikan lewat URL, model ber-`:` yang 404 saat dibuka langsung, heading tanpa id, dark-only tanpa pilihan (Q18), satu halaman panjang tanpa search/TOC/prev-next (Q16).
