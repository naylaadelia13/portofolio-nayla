/* =========================================================
   CONFIG.JS — PUSAT KONTEN WEBSITE
   ---------------------------------------------------------
   Semua data yang bisa diganti pemilik website ada di file ini.
   Anda TIDAK perlu menyentuh HTML/CSS untuk mengubah konten.

   Cara mengganti GAMBAR: cukup ubah nilainya menjadi
     1) alamat URL, contoh:      "https://situs.com/foto.jpg"
     2) file lokal, contoh:      "assets/images/galeri-1.jpg"
     3) teks prompt (dibuat otomatis oleh layanan gambar), contoh:
                                { prompt: "foto kegiatan seminar", size: "landscape_4_3" }
   ========================================================= */

/* ---------- Helper gambar (jangan perlu diubah) ---------- */
const IMAGE_ENDPOINT = "https://coresg-normal.trae.ai/api/ide/v1/text_to_image";

/**
 * Mengubah nilai gambar dari config menjadi URL yang bisa dipakai <img src>.
 * @param {string|{prompt:string,size:string}} value
 * @returns {string}
 */
function resolveImage(value) {
  if (!value) return "";
  if (typeof value === "string") {
    // URL penuh, file lokal, atau data URI → pakai langsung
    if (/^(https?:|data:|assets\/|\.\/|\.\.\/|\/)/.test(value)) return value;
    // Selain itu anggap sebagai prompt
    return buildImageUrl(value, "landscape_4_3");
  }
  return buildImageUrl(value.prompt, value.size || "landscape_4_3");
}

function buildImageUrl(prompt, size) {
  return `${IMAGE_ENDPOINT}?prompt=${encodeURIComponent(prompt)}&image_size=${size || "landscape_4_3"}`;
}

/* =========================================================
   KONTEN
   ========================================================= */
const SITE = {

  /* ---------- 1. IDENTITAS & HERO ---------- */
  profile: {
    brandMark: "N",                 // 1 huruf untuk logo bulat
    brandText: "Nayla",             // teks logo navbar
    greeting: "Hello, I'm",
    nameFirst: "Nayla",
    nameAccent: "Adelia Putrie",    // ditampilkan miring (italic)
    fullName: "Nayla Adelia Putrie",
    role: "Student of Information Systems • Web Developer",
    description:
      "Saya membangun website yang bersih, rapi, dan nyaman dipakai — memadukan logika backend dengan desain antarmuka yang lembut dan fungsional.",
    photo: "assets/images/profil.jpeg",
    floatingStats: [
      { icon: "fa-solid fa-code", value: "Web Dev", label: "Frontend & Backend" },
      { icon: "fa-solid fa-graduation-cap", value: "S1", label: "Sistem Informasi" }
    ]
  },

  /* ---------- 2. MEDIA SOSIAL ---------- */
  /* Ganti url dengan akun Anda. Ikon memakai Font Awesome. */
  socials: [
    { name: "Instagram", icon: "fa-brands fa-instagram", url: "https://www.instagram.com/", handle: "@username" },
    { name: "GitHub",    icon: "fa-brands fa-github",    url: "https://github.com/",           handle: "github.com/username" },
    { name: "LinkedIn",  icon: "fa-brands fa-linkedin-in", url: "https://www.linkedin.com/",   handle: "linkedin.com/in/username" },
    { name: "TikTok",    icon: "fa-brands fa-tiktok",    url: "https://www.tiktok.com/",       handle: "@username" },
    { name: "Email",     icon: "fa-regular fa-envelope", url: "mailto:naylaadelia13@gmail.com", handle: "naylaadelia13@gmail.com" }
  ],

  /* ---------- 3. ABOUT ME ---------- */
  about: {
    photo: "assets/images/profil.jpeg",
    accent: { value: "3+", label: "Tahun Belajar<br>Web Development" },
    introHtml:
      "Seorang pembelajar yang percaya bahwa website yang baik adalah website yang <em>sederhana</em> dan mudah dipahami.",
    text:
      "Saya tertarik pada pengembangan web, khususnya bagaimana sebuah sistem bekerja di balik layar sekaligus bagaimana ia terlihat dan terasa bagi penggunanya. Bagi saya, kode yang rapi dan tampilan yang bersih adalah dua hal yang tidak bisa dipisahkan.",

    /* Biodata singkat — ganti nilainya sesuai data Anda */
    bio: [
      { label: "Nama Lengkap", value: "Nayla Adelia Putrie" },
      { label: "Nama Panggilan", value: "Nayla" },
      { label: "Domisili", value: "Indonesia" },
      { label: "Tanggal Lahir", value: "3 September 2005" },
      { label: "Status", value: "Mahasiswa" },
      { label: "Bidang", value: "Sistem Informasi / Web Development" },
      { label: "Bahasa", value: "Bahasa Indonesia, Bahasa Inggris" }
    ],

    education: [
      { title: "S1 Sistem Informasi", meta: "2023 — Sekarang", desc: "[Nama Universitas] — fokus pada pengembangan sistem informasi dan aplikasi berbasis web." },
      { title: "SMK Negeri 56 Jakarta", meta: "2020 — 2023", desc: "Jurusan Multimedia." }
    ],

    experience: [
      { title: "Anggota Divisi [isi divisi]", meta: "Organisasi Kampus", desc: "Terlibat dalam kegiatan organisasi, koordinasi acara, dan pengelolaan dokumentasi kegiatan." },
      { title: "Freelance Web Development", meta: "Proyek Mandiri", desc: "Mengerjakan pembuatan website sederhana untuk keperluan tugas maupun klien perorangan." },
      { title: "Panitia Kegiatan Kampus", meta: "Kepanitiaan", desc: "Membantu pelaksanaan kegiatan kampus sebagai bagian dari tim dokumentasi." }
    ],

    careerGoal:
      "Saya berencana berkembang sebagai web developer yang mampu membangun aplikasi web end-to-end, dengan fokus pada kualitas kode dan pengalaman pengguna.",
    interests: ["Web Development", "UI/UX Design", "Basis Data", "Frontend", "Backend", "Desain Minimalis"]
  },

  /* ---------- 4. PROJECTS ---------- */
  /* demo & code: kosongkan ("") bila belum ada — tombol akan memberi notifikasi.
     Kategori dipakai otomatis untuk tombol filter. */
  projects: [
    {
      title: "Sistem Informasi Perpustakaan",
      category: "Sistem Informasi",
      year: "2025",
      description:
        "Aplikasi pengelolaan data buku, anggota, dan transaksi peminjaman dengan fitur pencarian serta laporan sederhana.",
      tech: ["PHP", "MySQL", "Bootstrap"],
      demo: "",
      code: "",
      image: { prompt: "library management system dashboard on laptop screen, clean minimal ui, cream and pink color scheme, soft studio light", size: "landscape_16_9" }
    },
    {
      title: "Company Profile Website",
      category: "Landing Page",
      year: "2025",
      description:
        "Website profil perusahaan dengan desain responsif, halaman produk, dan formulir kontak yang terhubung ke email.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      demo: "",
      code: "",
      image: { prompt: "minimal elegant company profile website mockup on desktop screen, cream and blush pink palette, clean typography, product photography", size: "landscape_16_9" }
    },
    {
      title: "E-Commerce Sederhana",
      category: "Web App",
      year: "2024",
      description:
        "Toko online sederhana dengan katalog produk, keranjang belanja, serta proses checkout dan pencatatan pesanan.",
      tech: ["PHP", "MySQL", "CSS3"],
      demo: "",
      code: "",
      image: { prompt: "simple e-commerce website mockup with product grid on laptop, pastel pink and cream aesthetic, soft shadows, clean minimal design", size: "landscape_16_9" }
    },
    {
      title: "Dashboard Absensi Mahasiswa",
      category: "Dashboard",
      year: "2024",
      description:
        "Dashboard untuk mencatat kehadiran mahasiswa dengan grafik statistik dan rekap data per mata kuliah.",
      tech: ["PHP", "MySQL", "Chart.js"],
      demo: "",
      code: "",
      image: { prompt: "analytics dashboard interface with charts and statistics, soft pink cream color palette, minimal flat design, screen mockup", size: "landscape_16_9" }
    },
    {
      title: "Aplikasi To-Do List",
      category: "Web App",
      year: "2024",
      description:
        "Aplikasi pencatat tugas harian dengan penyimpanan data ke Supabase, dilengkapi penanda selesai dan penghapusan tugas.",
      tech: ["HTML5", "CSS3", "JavaScript", "Supabase"],
      demo: "",
      code: "",
      image: { prompt: "todo list application interface on tablet, minimal pastel pink and cream ui, clean cards, soft natural light, top view", size: "landscape_16_9" }
    },
    {
      title: "Kalkulator Nilai Akademik",
      category: "Tools",
      year: "2023",
      description:
        "Perangkat sederhana untuk menghitung nilai akhir mahasiswa berdasarkan bobot komponen penilaian.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      demo: "",
      code: "",
      image: { prompt: "minimal calculator web app interface on laptop screen, cream background with soft pink accents, clean modern flat design", size: "landscape_16_9" }
    }
  ],

  /* ---------- 5. SKILLS ---------- */
  /* level: angka 0-100 (estimasi, mudah diubah). icon: kelas Font Awesome. */
  skillGroups: [
    {
      title: "Frontend Development",
      subtitle: "Antarmuka & tampilan website",
      icon: "fa-solid fa-desktop",
      skills: [
        { name: "HTML5",      icon: "fa-brands fa-html5",       level: 85 },
        { name: "CSS3",       icon: "fa-brands fa-css3-alt",    level: 82 },
        { name: "JavaScript", icon: "fa-brands fa-js",          level: 70 },
        { name: "Bootstrap",  icon: "fa-brands fa-bootstrap",   level: 72 }
      ]
    },
    {
      title: "Backend Development",
      subtitle: "Logika & sisi server",
      icon: "fa-solid fa-server",
      skills: [
        { name: "PHP",        icon: "fa-brands fa-php",       level: 78 },
        { name: "Python",     icon: "fa-brands fa-python",    level: 58 },
        { name: "Node.js",    icon: "fa-brands fa-node-js",   level: 50 }
      ]
    },
    {
      title: "Database",
      subtitle: "Penyimpanan & pengelolaan data",
      icon: "fa-solid fa-database",
      skills: [
        { name: "MySQL",           icon: "fa-solid fa-database",     level: 76 },
        { name: "Supabase",        icon: "fa-solid fa-bolt",         level: 68 },
        { name: "Perancangan ERD", icon: "fa-solid fa-diagram-project", level: 70 }
      ]
    },
    {
      title: "Tools & Software",
      subtitle: "Alat pendukung kerja",
      icon: "fa-solid fa-screwdriver-wrench",
      skills: [
        { name: "Git & GitHub",       icon: "fa-brands fa-git-alt",   level: 72 },
        { name: "Visual Studio Code", icon: "fa-solid fa-code",       level: 85 },
        { name: "Figma",              icon: "fa-brands fa-figma",     level: 65 },
        { name: "XAMPP",              icon: "fa-solid fa-server",     level: 80 }
      ]
    },
    {
      title: "Other Skills",
      subtitle: "Kemampuan pendukung",
      icon: "fa-solid fa-lightbulb",
      skills: [
        { name: "UI/UX Dasar",      icon: "fa-solid fa-pen-ruler",   level: 68 },
        { name: "Problem Solving",  icon: "fa-solid fa-puzzle-piece", level: 75 },
        { name: "Kerja Tim",        icon: "fa-solid fa-people-group", level: 80 },
        { name: "Manajemen Waktu",  icon: "fa-solid fa-clock",       level: 74 }
      ]
    }
  ],

  skillsNote:
    "Tingkat kemampuan di atas adalah estimasi pribadi dan bukan hasil pengukuran resmi. Anda dapat menyesuaikannya pada berkas <code>js/config.js</code>.",

  /* ---------- 6. CERTIFICATES ---------- */
  /* image : pratinjau sertifikat (gambar).
     file  : berkas asli (PDF/gambar) yang dibuka saat tombol "Buka Berkas" diklik.
     Kosongkan file ("") bila tidak ada berkas asli. */
  certificates: [
    {
      title: "Webinar AI Financial Chatbot",
      issuer: "IMSISFO — ITB Ahmad Dahlan Jakarta",
      date: "Juli 2026",
      number: "007/SRTF-WEBINAR/6-F/VII/2026",
      description:
        "Sertifikat sebagai peserta webinar AI Financial Chatbot dengan tema \u201cMengenal dan Membangun AI Financial Chatbot: Dari Konsep Hingga Implementasi\u201d.",
      image: "assets/images/certificates/cert-ai-chatbot.jpg",
      file: "assets/images/Nayla Adelia Putrie (1).pdf"
    },
    {
      title: "Webinar: Career in the Age of AI",
      issuer: "ENIGMA CAMP × IMSISFO — ITB Ahmad Dahlan Jakarta",
      date: "28 November 2025",
      number: "022/SRTF-IMSISFO/6-F/XI/2025",
      description:
        "Sertifikat sebagai peserta webinar bertema \u201cCareer in the Age of AI: Adaptasi, Peluang, dan Tantangan di Dunia Industri Modern\u201d.",
      image: "assets/images/certificates/cert-ai-career.jpg",
      file: "assets/images/NAYLA ADELIA.pdf"
    },
    {
      title: "Webinar Data Science: Start Your Data Journey",
      issuer: "Program Studi Sistem Informasi — ITB Ahmad Dahlan Jakarta",
      date: "Juli 2025",
      number: "038/SRTF-WEBINAR/6-F/VII/2025",
      description:
        "Sertifikat sebagai partisipan webinar Data Science dengan tema \u201cStart Your Data Journey: Langkah Awal Menjadi Data Scientist\u201d, didukung oleh Dicoding.",
      image: "assets/images/certificates/cert-data-science.jpg",
      file: "assets/images/Nayla Adelia Putrie.pdf"
    },
    {
      title: "Webinar: Bagaimana Machine Learning Membentuk Masa Depan",
      issuer: "ENIGMA CAMP × IMSISFO — ITB Ahmad Dahlan Jakarta",
      date: "3 Juni 2025",
      number: "291/SRTF-IMSISFO/6-F/VI/2025",
      description:
        "Certificate of participation sebagai peserta webinar yang diselenggarakan secara daring bersama ENIGMA CAMP, ITB Ahmad Dahlan Jakarta, dan Ikatan Mahasiswa Sistem Informasi (IMSISFO).",
      image: "assets/images/certificates/cert-machine-learning.jpg",
      file: "assets/images/Nayla Adelia Putrie.png"
    }
  ],

  /* ---------- 7. CONTACT ---------- */
  contact: {
    email: "naylaadelia13@gmail.com",
    phone: "+62 xxx xxxx xxxx",
    phoneUrl: "https://wa.me/62xxxxxxxxxx",
    location: "Indonesia",
    formNote: "Pesan akan disimpan ke database Supabase dan dibalas melalui email."
  },

  /* ---------- 8. FOOTER ---------- */
  footer: {
    tagline: "Personal portfolio dengan nuansa soft minimalist — cream &amp; pink aesthetic."
  },

  /* ---------- 9. KONFIGURASI SUPABASE ---------- */
  /* Isi dengan kredensial project Supabase Anda.
     Lihat README.md bagian "Menghubungkan Supabase" dan supabase/schema.sql */
  supabase: {
    url: "https://rsczmotdqhalvrhvxvby.supabase.co",
    anonKey: "sb_publishable__5FJ5C1PM1ObUvRECnycGA_dP4d-S9W",
    table: "messages"
  }
};

/* Ekspor ke window agar bisa dipakai main.js & contact.js */
window.SITE = SITE;
window.resolveImage = resolveImage;
