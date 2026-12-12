# CLAUDE.md

Semua aturan ada di [AGENTS.md](./AGENTS.md). Baca file itu dulu dan ikuti persis.

Ringkasnya:

- Tugas di repo ini **hanya tampilan** (styling, layout, tipografi, warna, ikon, copy, aset statis). Jangan ubah logic, data fetching, auth, routing, proxy `/api` dan `/v1`, `functions/`, `wrangler.toml`, config Vite, atau script `package.json`.
- Tema lewat token CSS di `src/styles/kukerjain.css`; diff di file upstream sekecil mungkin.
- Jangan tambah/hapus dependency dan jangan hapus fitur tanpa tanya Ranupane.
- `landing/` paket terpisah. Repo public: jangan commit `.env` atau secret.
- Sebelum selesai: `npm run build` (dashboard dan `landing/`) lolos, lalu tunjukkan screenshot before/after sebelum merge.
- Commit: author Ranupane Rimba Argana <ranupaners@gmail.com>, Conventional Commits berbahasa Indonesia, tanpa Co-authored-by. Deploy hanya lewat GitHub Actions.
