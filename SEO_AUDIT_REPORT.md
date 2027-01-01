# SEO Audit Report — Omyweb

Tanggal audit: 2027-01-01 (lokal workspace)
Mode: **Audit saja (tanpa perubahan kode)**

## Ringkasan Eksekutif

Website Omyweb adalah situs Astro statis (`output: "static"`) dengan halaman publik utama: Home, About, Project, Blog, Contact, dan 1 landing page layanan (`/jasa-pembuatan-website/`). Fondasi dasar SEO sudah ada (metadata per-halaman, canonical, Open Graph, robots.txt, schema JSON-LD dasar, breadcrumb, FAQ schema, article schema). Namun ada beberapa gap teknis dan strategis yang dapat membatasi visibilitas Google dan pemahaman AI search, terutama terkait **konfigurasi site/sitemap domain canonical, konsistensi identitas bisnis/NAP, cakupan schema service/person, internal linking layanan, dan konten trust/proof yang masih terbatas**.

## Ruang Lingkup Audit (Aktual)

- Struktur repo & konfigurasi: `package.json`, `astro.config.mjs`, `vercel.json`, `tsconfig.json`, `public/robots.txt`, `public/llms.txt`, `dist/` output.
- Halaman publik: `src/pages/index.astro`, `about.astro`, `contact.astro`, `jasa-pembuatan-website.astro`, `project/index.astro`, `blog/index.astro`, `blog/[slug].astro`.
- Komponen SEO/struktur: `src/layouts/Layout.astro`, `src/components/blocks/{Navbar,Footer,Hero,Services,Projects,FAQ,CTA,Process,Testimoni,Breadcrumb,TechMarquee}.astro`.
- Konten/data: `src/content/blog/*.md`, `src/data/project.ts`.
- Validasi teknis yang dijalankan: inspeksi file (`Get-Content`), pencarian pola (`Select-String`), inspeksi `dist/`, `npm run build` (berhasil).

## Temuan Utama (Prioritas)

### Critical

1. **Konfigurasi `site` bergantung env; sitemap hanya aktif saat `site` ada; fallback canonical/robots mengarah ke domain `vercel.app`**
   - Bukti:
     - `astro.config.mjs`: `site` diambil dari `SITE_URL`/`VERCEL_*`; `integrations: site ? [sitemap()] : []`.
     - `src/layouts/Layout.astro`: fallback `new URL("https://omyweb.vercel.app")` untuk canonical/OG/schema.
     - `src/components/blocks/Breadcrumb.astro`: fallback `https://omyweb.vercel.app`.
     - `public/robots.txt` dan `dist/robots.txt`: `Sitemap: https://omyweb.vercel.app/sitemap-index.xml`.
     - `dist/` **tidak berisi** file sitemap (`sitemap-index.xml`/`sitemap-*.xml` tidak ditemukan).
   - Dampak SEO: sinyal canonical/sitemap bisa tidak konsisten dengan domain target `https://www.omyweb.my.id/`; berisiko indexasi domain non-primer, canonical campur, dan discovery URL suboptimal.
   - Rekomendasi: tetapkan strategi domain canonical tunggal (disarankan `https://www.omyweb.my.id`) via config/env yang pasti; aktifkan sitemap untuk domain produksi; selaraskan robots/sitemap/canonical/fallback.
   - Risiko perubahan: Medium (menyangkut canonical/indexing). Perlu validasi redirect/domain sebelum deploy.

2. **Inkonsistensi identitas domain/brand di aset AI-discovery (`llms.txt`)**
   - Bukti: `public/llms.txt` masih placeholder (`domainkamu.com`, "Nama Bisnis", deskripsi generik) dan tidak mencerminkan Omyweb/Jabodetabek/kontak aktual.
   - Dampak SEO/AI: mengurangi kejelasan entity untuk AI crawlers/answer engines; berpotensi mengirim sinyal brand tidak konsisten.
   - Rekomendasi: perbarui `llms.txt` dengan data aktual (brand, layanan, area layanan, kontak, URL halaman utama) yang konsisten dengan website.
   - Risiko perubahan: Low.

### High

3. **Structured data global terlalu umum & belum memaksimalkan entity SEO (Organization/Person/Service detail)**
   - Bukti:
     - `Layout.astro` memakai `ProfessionalService` generik dengan field terbatas (tanpa `@id`, tanpa `address`/`sameAs` lengkap yang tervalidasi, tanpa logo entity yang konsisten, tanpa `founder`/`provider` person linkage jelas).
     - Tidak ada schema `Service` per halaman layanan utama.
     - Tidak ada schema `Person` untuk Wahyudi (profil/about).
     - `WebSite` schema minimal (tanpa `publisher`/`@id` relasi entity yang kuat).
   - Dampak: peluang rich understanding/entity confidence lebih rendah; AI search lebih sulit memetakan siapa Omyweb, layanannya, dan cakupan area.
   - Rekomendasi: bangun graph JSON-LD konsisten (`Organization`/`ProfessionalService` + `WebSite` + `Person` + `Service` + `BreadcrumbList`/`Article` sesuai halaman) dengan `@id` stabil; pastikan data sama dengan konten terlihat.
   - Risiko perubahan: Medium (schema mudah salah/duplikat). Perlu validasi Rich Results/Schema Validator.

4. **Halaman layanan utama terbatas (1 halaman) dan belum ada struktur topical/local landing page yang tervalidasi**
   - Bukti: hanya ada `src/pages/jasa-pembuatan-website.astro`; tidak ada halaman layanan spesifik (company profile/custom web app/maintenance/security/performance) atau landing kota Jabodetabek.
   - Dampak: topical authority dan peluang ranking lokal/non-branded query terbatas; internal linking kurang dalam untuk intent spesifik.
   - Rekomendasi: buat peta layanan/cluster konten dulu; prioritaskan halaman layanan inti + 1-2 landing lokal (Bogor/Depok) hanya jika konten unik & bukti lokal tersedia.
   - Risiko perubahan: Medium-High (risiko thin/doorway pages jika dibuat massal).

5. **Sinyal trust/E-E-A-T belum cukup kuat di halaman About/brand**
   - Bukti:
     - `about.astro` berisi pendekatan kerja, tapi tidak menampilkan identitas profesional lengkap (nama Wahyudi ada di figcaption, tapi tidak ada bio ringkas yang eksplisit sebagai pengelola/profil profesional + pengalaman yang bisa dipertanggungjawabkan).
     - Tidak ada halaman/section bukti proses, metodologi kerja detail, atau studi kasus mendalam (portfolio modal hanya ringkas).
     - Testimoni (`Testimoni.astro`) bersifat singkat tanpa bukti pendukung/verifikasi; tetap bisa ditampilkan, tapi perlu kehati-hatian klaim.
   - Dampak: kepercayaan user dan kualitas sinyal E-E-A-T/AI recommendation terbatas.
   - Rekomendasi: perkuat About dengan bio faktual, cakupan layanan, proses, teknologi, area layanan, kontak; ubah portfolio prioritas jadi case study berbasis fakta.
   - Risiko perubahan: Low-Medium (konten sensitif terhadap klaim).

6. **Beberapa isu on-page/UX SEO kecil tapi penting**
   - Bukti:
     - `Testimoni.astro` section punya `id="services"` (duplikat ID dengan section layanan di `Services.astro`) -> anchor/semantik dokumen tidak bersih.
     - `Services.astro` ada typo teks "IPengelolaan pesanan mudah" (kualitas konten/profesionalisme).
     - `Hero.astro` H1 kuat, tapi beberapa section heading memakai H2 berwarna sama tanpa hirarki konten layanan yang lebih eksplisit ke keyword intent (masih umum).
     - `Project` cards menggunakan `<button>` + modal (baik untuk UX) tapi tidak ada URL detail per proyek/case study yang bisa diindex.
     - `Navbar` brand menggunakan `alt="Logo"` (kurang deskriptif), footer pakai `alt=""` (dekoratif, acceptable) tapi brand text sudah ada.
   - Dampak: kualitas sinyal on-page dan aksesibilitas semantik sedikit turun; peluang halaman indexable untuk studi kasus hilang.
   - Rekomendasi: perbaiki ID unik/typo, pertimbangkan halaman detail case study untuk proyek prioritas, optimalkan alt/heading copy.
   - Risiko perubahan: Low.

### Medium

7. **Sitemap/robots dependensi build environment berpotensi menghasilkan deploy tanpa sitemap**
   - Bukti: build lokal berhasil (`npm run build`) tetapi sitemap tidak ter-generate di `dist/` karena `site` undefined saat build lokal (`astro.config.mjs` hanya aktifkan sitemap jika `site` ada). 
   - Dampak: di environment yang env-nya tidak lengkap, sitemap bisa hilang.
   - Rekomendasi: fail-safe config untuk production domain atau minimal warning/build check; dokumentasikan env wajib (`SITE_URL`).
   - Risiko: Low.

8. **Konten blog berpotensi kuat secara edukasi, tapi belum terhubung kuat ke konversi layanan/lokal**
   - Bukti: 6 artikel ada (Astro, WordPress, Next vs Nuxt, AI slop, istilah AI, vibecoding). Topik relevan ke web dev tapi belum ada artikel intent komersial/lokal (biaya website, company profile, keamanan, maintenance, cara memilih jasa web).
   - Dampak: organic traffic bisa informasional tapi kurang qualified leads.
   - Rekomendasi: buat content plan cluster bisnis + internal link ke halaman layanan/kontak/studi kasus.
   - Risiko: Low.

9. **`llms.txt` dan metadata layanan tidak sinkron dengan positioning aktual**
   - Bukti: `llms.txt` menyebut "Business Email" (tidak muncul jelas di halaman layanan utama) dan URL placeholder. Layanan di UI: landing page, company profile, onlineshop, website kustom.
   - Dampak: ambiguitas entity untuk AI/LLM.
   - Rekomendasi: sinkronkan daftar layanan yang benar-benar ditawarkan.
   - Risiko: Low.

10. **Google Search Console readiness belum bisa diverifikasi penuh dari repo saja**
   - Bukti: ada file verifikasi GSC `public/google785856c690b45f1c.html`, tapi tidak ada akses ke data GSC/analytics di repo.
   - Dampak: status index/crawl/CTR/query tidak bisa dikonfirmasi.
   - Rekomendasi: minta export GSC (Performance, Pages, Queries, Indexing) untuk baseline.
   - Risiko: None.

### Low

11. **Aset/build artifact menunjukkan kemungkinan output lama di `dist/`**
   - Bukti: `dist/` ada tapi tanpa sitemap; sementara repo punya source terbaru. Ini bisa membingungkan audit manual.
   - Dampak: salah baca jika auditor melihat `dist/` bukan source/build terbaru.
   - Rekomendasi: jadikan source sebagai sumber kebenaran; dokumentasikan prosedur build.

12. **Aksesibilitas minor/semantik**
   - Bukti: beberapa label umum ("Logo", "Tampilan website..." sudah ok), carousel testimoni duplikasi konten untuk efek visual (ada 5 item dari 4 testimoni). 
   - Dampak: kecil, tapi bisa memengaruhi kualitas UX.
   - Rekomendasi: rapikan label/struktur saat implementasi.

## Inventaris Halaman Publik (Source)

- `/` (`src/pages/index.astro`) — Home (H1 di Hero; sections Projects, Services, Process, Testimoni, FAQ, CTA)
- `/about/` (`src/pages/about.astro`) — About (H1)
- `/project/` (`src/pages/project/index.astro`) — Listing project (H1)
- `/contact/` (`src/pages/contact.astro`) — Contact form (WhatsApp CTA) (H1)
- `/jasa-pembuatan-website/` (`src/pages/jasa-pembuatan-website.astro`) — Landing layanan umum (H1, H2 sections, FAQ block)
- `/blog/` (`src/pages/blog/index.astro`) — Blog index (H1)
- `/blog/{slug}/` (`src/pages/blog/[slug].astro`) — 6 artikel blog (H1 per artikel)

## Temuan Teknis per Area

### A. Technical SEO / Indexability
- `robots.txt` source mengizinkan crawling umum + allow search/answer bots + block beberapa AI training bots; **ada sitemap**, tapi menunjuk domain vercel.
- Tidak ditemukan `noindex` di source kecuali support prop di `Layout.astro` (default `index,follow`).
- Canonical ada di semua halaman via `Layout.astro`.
- Tidak ada sitemap di `dist/` hasil build lokal saat audit (karena `site` undefined).
- URL style internal relatif konsisten (`/about/`, `/project/`, `/contact/`, `/blog/`), tapi ada campuran trailing slash di beberapa link Navbar/Footer/CTA (`/project` vs `/project/`) — perlu konsistensi.

### B. On-Page SEO
- Title/description ada di semua halaman utama.
- H1 ada di semua halaman utama.
- OG/Twitter/canonical/global schema ada via layout.
- Artikel punya metadata article OG + BlogPosting schema.
- FAQ schema ada (global FAQ component) dan muncul di Home + halaman jasa.
- Breadcrumb UI + BreadcrumbList schema ada di About/Contact/Project/Blog list/detail.

### C. Structured Data (Status)
- Ditemukan: `WebSite`, `ProfessionalService` (global), `BreadcrumbList` (halaman tertentu), `BlogPosting` (artikel), `FAQPage` (FAQ block).
- Belum ditemukan: `Person` (Wahyudi), `Service` per layanan, `Organization` @id graph yang eksplisit, `WebPage`/`ContactPage` spesifik, `ItemList` portfolio (opsional).
- Risiko validasi: duplikasi FAQPage (Home dan /jasa-pembuatan-website sama-sama render FAQ component) tidak salah secara fatal, tapi perlu dipastikan relevansi per halaman.

### D. Performance / CWV (Audit statis)
- Positif: Astro static, image `loading="lazy"`/`decoding="async"` di banyak komponen, hero image punya width/height/fetchpriority, font preconnect, CSS bundling.
- Perlu cek lapangan: LCP/INP/CLS aktual, ukuran image portfolio (`/porto/*.jpeg`), efek JS carousel/project drawer, script GTM (`gtm.js` langsung di head) berdampak pada performa.
- Tidak ada bukti audit Lighthouse/PageSpeed aktual di repo.

### E. Content / Topical Authority
- Konten layanan saat ini umum tapi jelas; belum ada halaman cluster intent komersial prioritas (biaya, keamanan, maintenance, company profile, cara memilih jasa).
- Blog sudah ada 6 artikel; belum ada interlink strategis ke layanan/Jabodetabek/CTA kontekstual kuat.
- Tidak ada case study detail; portfolio hanya modal ringkas.

### F. Local SEO (Jabodetabek)
- NAP dasar konsisten di footer/layout (email/WA) tetapi alamat fisik tidak ada (dan memang tidak boleh dibuat fiktif).
- Area served disebut di schema/copy (Bogor/Depok/Jakarta/Tangerang/Bekasi/Jabodetabek) — ini positif, tapi perlu bukti layanan/proyek/lokal relevan.
- Belum ada landing page lokal.

### G. AI Search / GEO
- Positif: brand jelas, kontak terlihat, layanan utama terlihat, FAQ ada, portfolio nyata ada.
- Gap: `llms.txt` placeholder, tidak ada page "siapa Omyweb / cara kerja / untuk siapa" yang sangat eksplisit untuk answer engines, schema person/service kurang.

### H. Analytics / Measurement
- Ada GTM snippet di `Layout.astro` (`GTM-JVPFTL6Q`) dan gtag init; tidak ada GA4 ID terlihat jelas selain GTM container.
- Tidak ada dokumentasi event tracking konversi (klik WA, submit form contact, klik mailto/tel) di repo.
- GSC verification file ada (`public/google785856c690b45f1c.html`).

## Validasi Teknis yang Sudah Dijalankan (Audit)

- `npm run build` ✅ berhasil (Astro build selesai, 11 halaman static). 
- Catatan build: `[WARN] [router] No API Route handler exists for the method "GET" for the route "/.well-known/appspecific/com.chrome.devtools.json"` (warning devtool request, bukan error produksi utama).
- Inspeksi `dist/` menunjukkan **tidak ada sitemap**.

## Prioritas Perbaikan (Ringkas)

1. (Critical) Canonical domain + sitemap + robots alignment ke `www.omyweb.my.id`.
2. (Critical) Perbaiki `llms.txt` sesuai identitas aktual.
3. (High) Rapikan schema graph (Organization/Person/Service/WebSite) tanpa klaim palsu.
4. (High) Perbaiki on-page issues (duplicate ID, typo, nav consistency, metadata refinement).
5. (High) Bangun content/service cluster + case study berbasis fakta.
6. (Medium) Local landing pages (Bogor/Depok dulu) dengan konten unik.
7. (Medium) Tracking plan & baseline GSC/GA4 (butuh akses data dari user).

## File yang Perlu Diubah (Jika Implementasi Disetujui)

- `astro.config.mjs` (site canonical strategy/sitemap)
- `public/robots.txt` (sitemap URL domain final)
- `public/llms.txt` (entity/AI discovery)
- `src/layouts/Layout.astro` (metadata defaults, schema graph, OG image strategy, GTM placement review)
- `src/components/blocks/Breadcrumb.astro` (URL base fallback)
- `src/components/blocks/Services.astro` (typo + copy/semantic alignment)
- `src/components/blocks/Testimoni.astro` (duplicate section ID)
- `src/components/blocks/Navbar.astro` / `Footer.astro` (URL consistency/brand accessibility)
- `src/pages/*.astro` (metadata intent, internal linking, service/local pages baru)
- `src/data/project.ts` (dukungan case study fields jika disetujui)
- `src/content/blog/*` (internal links editorial updates; bukan mass publish)

## Risiko Umum

- Salah set canonical/domain dapat memengaruhi indexasi.
- Schema yang terlalu agresif/tidak sesuai konten bisa memicu rich result invalid.
- Landing page lokal massal bisa jadi doorway/thin content.
- Klaim pengalaman/hasil bisnis tanpa bukti merusak trust/E-E-A-T.

## Asumsi / Keterbatasan

- Tidak ada akses ke Google Search Console/GA4/GTM dashboard; audit berbasis source code + build output lokal.
- Tidak ada data keyword ranking/CTR/impressions aktual.
- Klaim "sejak 2000" belum divalidasi bukti di repo; tidak boleh diperkuat tanpa konfirmasi user.
