# SEO Change Log — Omyweb

Tanggal: 2027-01-01

## Ringkasan
Implementasi batch aman (technical SEO on-page + canonical/sitemap/entity dasar) + batch lanjutan (penguatan halaman jasa/about + landing page lokal Bogor & Depok) selesai. Tidak ada redesign visual besar, tidak ada perubahan URL existing, tidak ada landing page lokal massal, tidak ada klaim bisnis fiktif.

## Perubahan yang Diterapkan

### 1) Canonical / Sitemap / Domain alignment
- **File:** `astro.config.mjs`
- **Perubahan:** Menetapkan default `site` ke `https://www.omyweb.my.id` (override via `SITE_URL` tetap bisa), mengaktifkan sitemap secara konsisten.
- **Alasan SEO:** Mencegah canonical/sitemap mengarah ke domain vercel atau hilang saat build.
- **Risiko:** Medium (canonical/indexing) tapi terkontrol.
- **Validasi:** Build berhasil; sitemap ter-generate.

### 2) Robots sitemap URL
- **File:** `public/robots.txt`
- **Perubahan:** Sitemap diarahkan ke `https://www.omyweb.my.id/sitemap-index.xml`.
- **Alasan SEO:** Discovery sitemap konsisten dengan domain canonical.
- **Risiko:** Low.

### 3) `llms.txt` (AI search/entity clarity)
- **File:** `public/llms.txt`
- **Perubahan:** Mengganti placeholder dengan identitas Omyweb aktual, layanan, area Jabodetabek, kontak, dan halaman utama.
- **Alasan SEO/GEO:** Memperjelas entity dan konsistensi informasi untuk AI crawlers/answer engines.
- **Risiko:** Low.

### 4) Global metadata + schema graph dasar
- **File:** `src/layouts/Layout.astro`
- **Perubahan:**
  - Default title/description disesuaikan ke positioning Jabodetabek.
  - Fallback site URL diubah ke `https://www.omyweb.my.id`.
  - Schema `WebSite` dan `ProfessionalService` diperkaya dengan `@id`.
  - Menambah schema `Person` (Wahyudi) dan relasi `founder`/`publisher`.
  - Menambah `contactPoint`, `logo`, `areaServed` mencakup Tangerang Selatan.
- **Alasan SEO:** Memperkuat entity signals (brand, orang, layanan, kontak, area layanan).
- **Risiko:** Medium (schema).

### 5) Breadcrumb schema fallback domain
- **File:** `src/components/blocks/Breadcrumb.astro`
- **Perubahan:** Fallback URL breadcrumb schema ke `https://www.omyweb.my.id`.
- **Alasan SEO:** Konsistensi URL schema.
- **Risiko:** Low.

### 6) On-page fixes (kualitas teknis/kredibilitas)
- **File:** `src/components/blocks/Testimoni.astro`
  - Ubah `id="services"` menjadi `id="testimoni"` (duplikat ID).
- **File:** `src/components/blocks/Services.astro`
  - Perbaiki typo `IPengelolaan pesanan mudah` -> `Pengelolaan pesanan mudah`.
  - Tambah link internal ke `/jasa-pembuatan-website/`.
- **File:** `src/components/blocks/Navbar.astro`
  - Konsistensi trailing slash pada menu.
  - Alt logo/aria-label brand lebih deskriptif.
- **File:** `src/components/blocks/Footer.astro`
  - Konsistensi trailing slash pada menu.
  - Perbaiki label/alt brand.
  - Tambah link `Jasa Website` ke halaman layanan utama.
- **File:** `src/components/blocks/Hero.astro`
  - CTA link ke `/contact/` (konsisten trailing slash).
- **File:** `src/components/blocks/Projects.astro`
  - Perbaiki karakter pemisah rusak (`A�`) menjadi bullet.
- **Alasan SEO/UX:** Mengurangi isu semantik/kualitas konten, meningkatkan konsistensi internal link.
- **Risiko:** Low.

### 7) Penguatan halaman layanan utama (money page)
- **File:** `src/pages/jasa-pembuatan-website.astro`
- **Perubahan:**
  - Tambah breadcrumb.
  - Perkuat copy intent komersial (company profile, landing page, custom, toko online, web app).
  - Tambah section proses/pendekatan, target klien, area layanan, CTA lokal.
  - Tambah internal link ke `/contact/`, `/project/`, `/jasa-pembuatan-website-bogor/`, `/jasa-pembuatan-website-depok/`.
  - Tambah schema `Service` (JSON-LD) spesifik halaman.
- **Alasan SEO:** Meningkatkan relevansi query jasa pembuatan website + internal linking + kejelasan layanan.
- **Risiko:** Low-Medium (konten baru, masih faktual).

### 8) Penguatan halaman About (trust/E-E-A-T)
- **File:** `src/pages/about.astro`
- **Perubahan:**
  - Memperjelas identitas Omyweb/Wahyudi (web designer & developer), basis Bogor, area layanan.
  - Memperkuat penjelasan pendekatan kerja dan cakupan layanan.
  - Tambah internal link ke halaman layanan utama.
  - Metadata title/description lebih relevan.
- **Alasan SEO:** Memperkuat trust dan kejelasan entity orang/brand.
- **Risiko:** Low.

### 9) Landing page lokal Bogor
- **File baru:** `src/pages/jasa-pembuatan-website-bogor.astro`
- **Perubahan:** Halaman lokal baru dengan konten unik (Bogor), breadcrumb, CTA, internal link, schema `Service`, tanpa klaim alamat kantor fiktif.
- **Alasan SEO:** Menangkap intent lokal Bogor dengan risiko doorway rendah.
- **Risiko:** Medium.

### 10) Landing page lokal Depok
- **File baru:** `src/pages/jasa-pembuatan-website-depok.astro`
- **Perubahan:** Halaman lokal baru dengan konten unik (Depok), breadcrumb, CTA, internal link, schema `Service`, tanpa klaim alamat kantor fiktif.
- **Alasan SEO:** Menangkap intent lokal Depok dengan konten berbeda dari Bogor.
- **Risiko:** Medium.

## Tidak Dilakukan (Sengaja)
- Tidak membuat landing page kota lain (Jakarta/Tangerang/Bekasi) sekaligus.
- Tidak membuat halaman case study detail baru / perubahan struktur URL project.
- Tidak menambah klaim pengalaman "sejak 2000" (belum dikonfirmasi faktual oleh user).
- Tidak mengubah konfigurasi deployment/Vercel project.
- Tidak menambah script tracking baru.

## Catatan
- Warning build devtools (`/.well-known/appspecific/com.chrome.devtools.json`) tetap muncul sebagai warning non-fatal, tidak terkait halaman publik.
- Sempat ada error build saat pembuatan halaman Depok karena import `Breadcrumb` terlewat; sudah diperbaiki dan build final lulus.
### 11) Case study 7BATA Contractor (halaman indexable)
- **File baru:** `src/pages/project/7bata-contractor.astro`
- **Perubahan:** Membuat halaman studi kasus 7BATA berdasarkan fakta yang diberikan user (klien belum puas dengan desain sebelumnya, redesain mengikuti konsep/ide klien, klien puas dengan hasil, dibangun dengan Nuxt.js).
- **File:** `src/data/project.ts`
  - Tambah field `caseStudyHref` dan tautkan project 7BATA ke halaman studi kasus.
- **File:** `src/components/blocks/Projects.astro`
  - Menampilkan link "Lihat studi kasus" pada modal project jika tersedia.
- **Alasan SEO:** Menambah halaman proof-of-work yang bisa diindex, memperkuat trust/E-E-A-T, dan mendukung internal linking ke halaman layanan.
- **Risiko:** Low (konten faktual, tanpa klaim angka fiktif).
### 12) Case study SSDC 2026 (halaman indexable)
- **File baru:** `src/pages/project/ssdc-2026.astro`
- **Perubahan:** Membuat halaman studi kasus SSDC 2026 berdasarkan fakta yang diberikan user (awal landing page + contact form; setelah analisis kebutuhan menjadi portal pendaftaran & submission karya; dibangun dengan WordPress, Tailwind CSS, Alpine.js).
- **File:** `src/data/project.ts`
  - Tambah `caseStudyHref` untuk project SSDC 2026.
- **Alasan SEO:** Menambah bukti proyek nyata yang bisa diindex, memperkuat trust, dan memperluas topical relevance (event/portal website).
- **Risiko:** Low (konten faktual).
### 13) Artikel komersial prioritas (blog)
- **File baru:** `src/content/blog/biaya-pembuatan-website-perusahaan.md`
- **Perubahan:** Artikel panduan biaya pembuatan website perusahaan (intent komersial-informasional), dengan internal link ke `/jasa-pembuatan-website/` dan `/contact/`.
- **File baru:** `src/content/blog/cara-memilih-jasa-pembuatan-website-profesional.md`
- **Perubahan:** Artikel panduan memilih jasa pembuatan website (intent komersial), dengan internal link ke `/project/`, `/jasa-pembuatan-website/`, `/contact/`, dan halaman lokal Bogor/Depok.
- **Alasan SEO:** Menangkap intent riset sebelum beli dan memperkuat topical authority + internal linking ke money page.
- **Risiko:** Low.

### 14) Landing page lokal Tangerang (selektif, bukan massal)
- **File baru:** `src/pages/jasa-pembuatan-website-tangerang.astro`
- **Perubahan:** Halaman lokal Tangerang dengan konten unik (fokus kebutuhan company profile/katalog/lead gen/perbaikan website lama), breadcrumb, FAQ, schema `Service`, internal link ke layanan utama.
- **File:** `src/pages/jasa-pembuatan-website.astro`
  - Menambah internal link ke halaman Tangerang.
- **Alasan SEO:** Memperluas cakupan lokal Jabodetabek secara bertahap.
- **Risiko:** Medium (tetap perlu dipantau; tidak dibuat massal untuk semua kota).
