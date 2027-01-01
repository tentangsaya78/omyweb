export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  desc: string; // HTML (dirender dengan set:html)
  tech: string[];
  href: string;
  image: string;
  pagespeed: string; // kosongkan jika belum ada
  caseStudyHref?: string;
}

export const projects: Project[] = [
  {
    id: "7bata",
    title: "7BATA Contractor",
    category: "Company Profile / Architecture",
    year: "2024",
    desc: `<p>Pengembangan platform web modern untuk perusahaan kontraktor & arsitektur profesional. Website ini dirancang untuk menampilkan portofolio proyek visual beresolusi tinggi dengan interaksi pengguna yang sangat mulus tanpa mengorbankan performa.</p>
    <p>Nuxt.js digunakan untuk memanfaatkan Server-Side Rendering (SSR) demi SEO yang optimal, Tailwind CSS untuk styling yang presisi, serta kombinasi Lenis Smooth Scroll dan Motion untuk menghadirkan mikro-interaksi dan pengalaman jelajah yang berkelas.</p>`,
    tech: ["Nuxt.js", "Tailwind CSS", "Lenis", "Motion"],
    href: "https://7bata.co.id/",
    image: "/porto/7bata.jpeg",
    pagespeed: "91",
    caseStudyHref: "/project/7bata-contractor/",
  },
  {
    id: "rihat",
    title: "Rihat Studio",
    category: "Company Profile / Architecture",
    year: "2026",
    desc: `<p>Website layanan untuk perusahaan arsitektur profesional. Dibangun dengan teknologi terbaru seperti Astro, Tailwind CSS, Lenis Smooth Scroll. Dan backend menggunakan WordPress Rest API.</p>`,
    tech: ["Astro", "Tailwind CSS", "Lenis", "Gsap"],
    href: "https://rihat-studio.vercel.app/",
    image: "/porto/rihat.jpeg",
    pagespeed: "95",
  },
  {
    id: "adi-pradana-lestari",
    title: "PT Adi Pradana Lestari",
    category: "Company Profile / Heavy Equipment",
    year: "2023",
    desc: `<p>Pengembangan website korporat penyedia pendukung alat berat, perbaikan lifting equipment, dan telehandler untuk sektor industri, migas, dan pertambangan. Website ini dirancang untuk menampilkan katalog produk dan spesifikasi teknis secara intuitif.</p>
    <p>Dibangun menggunakan arsitektur WordPress Full Site Editing (FSE) terbaru dengan custom Global Styles (theme.json) tanpa page builder berat, menghasilkan performa muat halaman yang cepat, ramah SEO, serta dilengkapi fitur multibahasa.</p>`,
    tech: ["WordPress", "FSE", "Block Editor", "Tailwind CSS"],
    href: "https://adipradanalestari.co.id/",
    image: "/porto/apl.jpeg",
    pagespeed: "96",
  },
  {
    id: "trimble-ssdc",
    title: "SketchUp Students Design Competition 2026",
    category: "Event & Competition Platform",
    year: "2026",
    desc: `<p>Pengembangan platform web kompetisi desain arsitektur internasional yang diselenggarakan oleh Trimble SketchUp. Website ini berfungsi sebagai pusat informasi acara, panduan kompetisi, hingga portal registrasi dan submission karya peserta.</p>
    <p>Didevelop menggunakan Custom Theme WordPress dari awal, dipadukan dengan Tailwind CSS untuk tampilan grid teknikal ala arsitektur, serta Alpine.js untuk menangani interaksi dinamis di sisi klien secara ringan dan cepat.</p>`,
    tech: ["WordPress", "Custom Theme", "Tailwind CSS", "Alpine.js"],
    href: "https://ssdc2026.com/",
    image: "/porto/ssdc.jpeg",
    pagespeed: "97",
    caseStudyHref: "/project/ssdc-2026/",
  },
  {
    id: "kpim",
    title: "PT Karya Prakarsa Insan Mandiri (KPIM)",
    category: "Company Profile / Industrial & Maritime Repair",
    year: "2026",
    desc: `<p>Pengembangan website korporat spesialis re-kondisi mesin industri dan perbaikan kapal (ship repair). Memuat detail layanan teknis berpresisi tinggi seperti mesin kompresor, pompa, chiller, dan galeri pengerjaan proyek.</p>
    <p>Mengusung arsitektur Headless CMS yang menggabungkan Nuxt.js di sisi frontend untuk kecepatan muat maksimum dan SEO, dengan backend WordPress via REST API/GraphQL untuk kemudahan pengelolaan konten oleh tim internal.</p>`,
    tech: ["Nuxt.js", "Tailwind CSS", "WordPress (Headless)", "REST API"],
    href: "https://kpim-malaka.web.id/",
    image: "/porto/kpim.jpeg",
    pagespeed: "99",
  },
  {
    id: "lp3i",
    title: "LP3I",
    category: "Education / Portal",
    year: "2023",
    desc: `<p>Pengembangan website lembaga pendidikan dengan WordPress, Tailwind CSS, dan Vue.js. Website ini dirancang dengan tampilan modern, profesional, dan responsif, dilengkapi navigasi informatif, hero section yang menarik, serta akses ke informasi program pendidikan, beasiswa, karier, alumni, dan berita.</p>
    <p>WordPress digunakan sebagai CMS, Tailwind CSS untuk membangun desain antarmuka, dan Vue.js untuk mendukung interaktivitas sesuai kebutuhan. Proyek ini berfokus pada penyajian informasi yang terstruktur, konsistensi visual, dan pengalaman pengguna yang optimal.</p>`,
    tech: ["WordPress", "Tailwind CSS", "Vue.js"],
    href: "https://www.lp3i.ac.id/",
    image: "/porto/lp31.jpeg",
    pagespeed: "96",
  },
  {
    id: "sanur-elok-residence",
    title: "Sanur Elok Residence",
    category: "Company Profile / Hospitality",
    year: "2021",
    desc: `<p>Pengembangan website profil akomodasi menggunakan WordPress dan Oxygen Builder dengan desain minimalis, modern, dan elegan. Website ini menampilkan informasi properti, pilihan kamar Standard, Deluxe, dan Suite, serta fasilitas yang tersedia melalui navigasi yang terstruktur dan antarmuka yang intuitif.</p>
    <p>WordPress digunakan sebagai CMS untuk pengelolaan konten, sedangkan Oxygen Builder dimanfaatkan untuk membangun layout dan menyesuaikan tampilan website secara fleksibel. Proyek ini berfokus pada konsistensi visual, penyajian informasi properti, dan pengalaman pengguna yang mendukung kebutuhan bisnis hospitality.</p>`,
    tech: ["WordPress", "Oxygen Builder"],
    href: "https://sanurelokresidence.co.id/",
    image: "/porto/ser.jpeg",
    pagespeed: "98",
  },
];