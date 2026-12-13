# Deploy dashboard ke Cloudflare Worker

Dashboard customer (root repo, Vite SPA) di-deploy sebagai Worker kukerjain-api-dashboard lewat GitHub Actions
(.github/workflows/deploy-worker.yml) setiap push ke main, atau manual lewat Run workflow. Jangan deploy dari VPS.

- Build: npm ci && npm run build di GitHub, lalu dist/_redirects dan dist/404.html dibuang (Worker pakai fallback sendiri).
- Preview: https://kukerjain-api-dashboard.<subdomain>.workers.dev. Di sana /api dan /v1 di-proxy ke BACKEND_URL.
- Production: route Worker api.kukerjain.dev/*, dengan route tanpa Worker untuk api.kukerjain.dev/v1/*,
  api.kukerjain.dev/api/*, dan api.kukerjain.dev/mcp* supaya trafik API langsung ke origin SumoRouter.
- Domain ini khusus customer: /admin dan /admin/* dijawab 404 (tanpa redirect). Panel admin SumoRouter dibuka lewat URL bawaan
  SumoRouter dari Sumopod, bukan lewat api.kukerjain.dev. Jangan tulis URL admin itu di repo ini (repo publik).
- Path yang tetap diteruskan ke origin: /v1, /api (termasuk login Google /api/auth/google/*, webhook pembayaran, branding) dan /mcp.
  Halaman customer (login, verify-email, reset-password, auth/callback, dll.) adalah route SPA yang dilayani Worker.
- /assets/* yang tidak ada di build dijawab 404; tidak ada lagi fallback ke origin karena chunk panel admin tidak dipakai di sini.

Secret repo yang dibutuhkan: CLOUDFLARE_API_TOKEN (Workers Scripts: Edit, akun ini saja) dan CLOUDFLARE_ACCOUNT_ID.

## Rollback

Hapus route Worker untuk api.kukerjain.dev/* (dan route pengecualiannya) di zone kukerjain.dev.
Trafik langsung balik ke dashboard bawaan SumoRouter.
