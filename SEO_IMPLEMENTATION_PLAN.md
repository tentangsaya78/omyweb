# SEO Implementation Plan — Omyweb

Tanggal: 2027-01-01
Status: **Tahap 2 (rencana, belum implementasi perubahan besar)**

## Prinsip Implementasi
- Audit dulu, ubah seperlunya, tanpa redesign.
- Prioritaskan perbaikan dengan risiko rendah dan dampak SEO tinggi.
- Jangan ubah domain/deployment/hosting config tanpa persetujuan.
- Jangan buat klaim palsu (alamat kantor cabang, rating, hasil bisnis fiktif).

## Fase 0 — Baseline & Keputusan (Perlu Persetujuan User)

### P0.1 Kunci domain canonical produksi
- **Masalah:** source saat ini fallback ke `https://omyweb.vercel.app` dan sitemap bergantung env.
- **Keputusan dibutuhkan:** domain canonical final = `https://www.omyweb.my.id` (disarankan) atau non-www.
- **Output:** 1 domain canonical tunggal untuk metadata/robots/sitemap/schema.
- **Risiko:** Medium (indexing/canonical).

### P0.2 Ambil baseline GSC (manual oleh user)
- Minta export CSV: Performance (Queries/Pages), Indexing (Pages), Sitemaps.
- Tanpa data ini, jangan klaim performa saat ini.

## Fase 1 — Quick Wins Teknis (Aman, Dampak Tinggi)

### P1.1 Selaraskan canonical/sitemap/robots/llms ke domain target
- File: `astro.config.mjs`, `public/robots.txt`, `public/llms.txt`, `src/layouts/Layout.astro`, `src/components/blocks/Breadcrumb.astro`
- Perubahan:
  - set `site` default aman untuk produksi (atau wajib `SITE_URL` dengan fallback yang disetujui)
  - pastikan sitemap selalu terbit saat build produksi
  - update robots sitemap URL ke domain canonical
  - update `llms.txt` (hapus placeholder domainkamu, isi Omyweb aktual)
- Dampak: memperbaiki discovery/indexing/entity consistency.
- Risiko: Low-Medium.

### P1.2 Perbaiki isu on-page kecil
- File: `src/components/blocks/Testimoni.astro`, `src/components/blocks/Services.astro`, `src/components/blocks/Navbar.astro` (opsional), `src/pages/*` (minor copy)
- Perubahan:
  - ganti `id="services"` duplikat di Testimoni menjadi `id="testimoni"`
  - perbaiki typo "IPengelolaan..."
  - konsistensi trailing slash internal link (pilih satu gaya)
  - perbaiki alt logo brand yang lebih deskriptif jika perlu
- Dampak: kualitas teknis/kredibilitas.
- Risiko: Low.

### P1.3 Metadata refinement berbasis intent (tanpa ubah desain)
- File: halaman page + layout
- Perubahan: title/description lebih spesifik per intent (jasa pembuatan website Jabodetabek, portfolio, kontak, about) dan hindari duplikasi pola.
- Dampak: CTR dan relevansi query.
- Risiko: Low.

## Fase 2 — Schema & Entity SEO (Akurat, Tanpa Klaim Palsu)

### P2.1 Bangun JSON-LD graph konsisten
- File: `src/layouts/Layout.astro` (+ helper schema baru jika perlu)
- Schema:
  - `WebSite` + `Organization`/`ProfessionalService` (satu entity utama dengan `@id`)
  - `Person` (Wahyudi) untuk halaman About/author entity
  - `BreadcrumbList` tetap per halaman
  - `BlogPosting` tetap
  - `Service` untuk halaman `/jasa-pembuatan-website/`
- Aturan: semua data harus tampak di halaman/kontak aktual.
- Risiko: Medium (schema error/duplikasi).

### P2.2 Perkuat halaman About untuk trust/E-E-A-T
- File: `src/pages/about.astro`
- Tambah konten faktual: siapa Wahyudi, peran, pendekatan kerja, cakupan wilayah, teknologi, cara kerja, kontak.
- Hindari klaim "terbaik/nomor 1"; klaim pengalaman "sejak 2000" hanya jika user konfirmasi.
- Risiko: Low.

## Fase 3 — Struktur Konten & Internal Linking (Dampak Menengah-Tinggi)

### P3.1 Perkuat halaman layanan utama (existing)
- File: `src/pages/jasa-pembuatan-website.astro`
- Tambah section: masalah bisnis yang diselesaikan, proses kerja, jenis klien, cakupan area, CTA, FAQ relevan, link ke proyek relevan.
- Tambah internal link kontekstual dari Home/Services/FAQ/Project.

### P3.2 Buat halaman layanan pendukung (bertahap)
- Kandidat prioritas (buat 1-2 dulu, bukan massal):
  - `/jasa-pembuatan-website-company-profile/`
  - `/jasa-pembuatan-website-custom/` atau `/pengembangan-web-aplikasi/`
- Syarat: konten unik, jelas beda intent, ada CTA dan bukti/portfolio relevan.
- Risiko: Medium.

### P3.3 Case study berbasis proyek nyata (prioritas)
- Sumber: `src/data/project.ts` + halaman project
- Prioritas: KPIM, LP3I, 7BATA, Sanur Elok Residence
- Format: konteks klien, kebutuhan, solusi, fitur, teknologi, hasil yang bisa diverifikasi.
- Implementasi bertahap: mulai 1 case study dulu (template reusable).
- Risiko: Medium (butuh fakta tambahan dari user).

## Fase 4 — Local SEO Jabodetabek (Setelah Fase 1-3)

### P4.1 Validasi peluang lokal sebelum buat halaman
- Cek: query target, diferensiasi konten, bukti proyek/klien/layanan di area.
- Jangan buat semua kota sekaligus.

### P4.2 Landing page lokal prioritas (Bogor, Depok)
- URL rencana:
  - `/jasa-pembuatan-website-bogor/`
  - `/jasa-pembuatan-website-depok/`
- Wajib: konten unik, proof lokal (proyek/testimoni/coverage), FAQ lokal, CTA, schema Service/Local relevance yang jujur (tanpa alamat fiktif).
- Risiko: Medium-High jika tipis/duplikat.

## Fase 5 — Measurement & Validation

### P5.1 Tracking plan (tanpa tambah script berlebihan)
- Audit GTM/GA4 events: klik WhatsApp, mailto, submit form kontak, klik CTA utama.
- Pastikan tidak ada double-tagging.

### P5.2 Validasi teknis pasca-implementasi
- `npm run build`
- cek `dist/` untuk canonical, meta, sitemap, robots, schema
- validasi schema (Rich Results Test / Schema Markup Validator)
- cek internal links dan status route

## Urutan Eksekusi yang Disarankan (Praktis)

1. P0.1 Konfirmasi domain canonical (user)
2. P1.1-P1.3 Quick wins teknis + metadata
3. P2.1-P2.2 Schema/entity + About trust
4. P3.1 Perkuat halaman jasa utama + internal link
5. P3.3 1 case study nyata (template)
6. P4.1-P4.2 Bogor/Depok landing pages (setelah konten siap)
7. P5 validasi & laporan

## Perubahan yang Butuh Persetujuan Khusus Sebelum Dikerjakan

- Menetapkan domain canonical final (`www` vs non-`www`) karena memengaruhi indexing.
- Membuat halaman landing lokal baru (Bogor/Depok/Jakarta/Tangerang/Bekasi).
- Membuat halaman case study detail / mengubah struktur URL project.
- Menambah/mengubah schema graph global.
- Menambah konten klaim pengalaman "sejak 2000" pada copy utama.
