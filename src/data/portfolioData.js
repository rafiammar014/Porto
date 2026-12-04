/**
 * =============================================================================
 *  PORTFOLIO DATA — SATU-SATUNYA FILE UNTUK MENGUBAH SELURUH KONTEN
 * =============================================================================
 *  Semua komponen membaca data dari file ini.
 *  Nilai `accent` yang didukung: 'cyan' | 'violet' | 'amber' | 'mint' | 'slate'
 */

export const profile = {
  name: 'Rafi Ammar',
  initials: 'RA',
  roles: [
    'Android & Full-Stack Developer',
    'Kotlin & Jetpack Compose Dev',
    'Backend & REST API Engineer',
  ],
  location: 'Yogyakarta, Indonesia',
  email: 'rafiammar.dev@gmail.com', // TODO: Ganti dengan email aktifmu
  phone: '+62 812-0000-0000', // TODO: Ganti dengan nomor WhatsApp/HP aktifmu
  tagline:
    'Merancang dan membangun aplikasi mobile Android serta layanan backend yang kokoh, terstruktur, dan memiliki antarmuka yang hidup.',
  summary:
    'Mahasiswa Teknologi Informasi di Universitas Muhammadiyah Yogyakarta yang berfokus pada pengembangan aplikasi Android modern (Kotlin & Jetpack Compose) serta arsitektur backend REST API (Node.js & PostgreSQL) dengan integrasi AI.',
  availability: {
    status: 'Terbuka untuk Proyek & Kolaborasi',
    detail: 'Freelance / Magang / Kolaborasi Tim',
  },
  socials: {
    github: 'https://github.com/rafiammar014',
    linkedin: 'https://linkedin.com/in/rafiammar014', // TODO: Sesuaikan URL LinkedIn-mu
    instagram: 'https://instagram.com/rafiammar014', // TODO: Sesuaikan username Instagram-mu
  },
  stats: [
    { label: 'Repositori GitHub', value: '68+' },
    { label: 'Proyek Utama', value: '6+' },
    { label: 'Tech Stack', value: '15+' },
  ],
}

/**
 * Kategori proyek + warna badge
 */
export const projectCategories = [
  { id: 'all', label: 'Semua', accent: 'cyan' },
  { id: 'mobile', label: 'Mobile App', accent: 'cyan' },
  { id: 'web', label: 'Web & API', accent: 'violet' },
  { id: 'design', label: 'UI/UX', accent: 'amber' },
]

export const projects = [
  {
    id: 'weariq-pos-android',
    title: 'WearIQ POS — Android Retail App',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    accent: 'cyan',
    year: '2026',
    role: 'Android Developer & UI/UX Designer',
    thumbnail: 'gradient',
    description:
      'Aplikasi kasir (Point of Sale) Android berbasis Kotlin dengan transaksi real-time, manajemen katalog & restok, cetak struk, serta wawasan bisnis berbasis AI.',
    challenge:
      'Operasional toko ritel membutuhkan pencatatan transaksi cepat, kontrol stok yang akurat, serta pemisahan hak akses antara kasir dan pemilik toko dalam satu aplikasi mobile yang tidak kaku.',
    solution:
      'Membangun klien Android native dengan arsitektur MVVM, sistem autentikasi berbasis peran (Owner & Staff), fitur arsip laporan penjualan CSV khusus Owner, serta mendesain ulang antarmuka animatif agar alur kasir lebih responsif.',
    techStack: ['Kotlin', 'Android SDK', 'MVVM', 'REST API', 'Material UI'],
    highlights: [
      'Alur transaksi kasir, struk & restok terintegrasi',
      'Hak akses terpisah Owner & Staff (RBAC)',
      'Ekspor & arsip laporan penjualan CSV',
    ],
    links: {
      github: 'https://github.com/rafiammar014/0027_WearIQPOS',
      demo: 'https://github.com/rafiammar014/0027_WearIQPOS',
    },
  },
  {
    id: 'weariq-pos-api',
    title: 'WearIQ POS API — Multi-Agent AI Backend',
    category: 'web',
    categoryLabel: 'Web & API',
    accent: 'violet',
    year: '2026',
    role: 'Backend & AI Integration Engineer',
    thumbnail: 'grid',
    description:
      'Layanan REST API terpisah berbasis Node.js & PostgreSQL untuk WearIQ POS dengan autentikasi JWT dan analitik penjualan Multi-Agent AI.',
    challenge:
      'Pemrosesan analitik AI dan manajemen data transaksi membutuhkan backend modular yang aman, tahan terhadap gangguan layanan AI eksternal (timeout/rate limit), serta mudah dipelihara.',
    solution:
      'Memisahkan layanan backend ke repositori mandiri dengan arsitektur berlapis, mengamankan endpoint menggunakan JWT & middleware otorisasi, serta merancang orkestrasi Multi-Agent AI (Gemini & OpenAI) untuk menghasilkan insight performa toko.',
    techStack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Gemini & OpenAI API'],
    highlights: [
      'Arsitektur REST API modular & terpisah dari klien',
      'Multi-Agent AI store insights untuk analisis penjualan',
      'Keamanan endpoint dengan JWT & role validation',
    ],
    links: {
      github: 'https://github.com/rafiammar014/0027_API_WearIQPOS',
      demo: 'https://github.com/rafiammar014/0027_API_WearIQPOS',
    },
  },
  {
    id: 'subtrack-compose',
    title: 'SubTrack — Subscription & Bill Tracker',
    category: 'design',
    categoryLabel: 'UI/UX',
    accent: 'amber',
    year: '2026',
    role: 'Mobile UI/UX & Compose Developer',
    thumbnail: 'shapes',
    description:
      'Aplikasi Android berbasis Jetpack Compose bertema Monochrome Indigo untuk melacak langganan digital, pengingat tagihan, dan pembagian biaya bersama.',
    challenge:
      'Pengguna sering lupa jadwal perpanjangan berbagai layanan digital (streaming, musik, cloud) serta kesulitan mencatat bukti bayar dan patungan langganan bersama teman atau keluarga.',
    solution:
      'Merancang identitas visual minimalis bertema Monochrome Indigo lengkap dengan ikon vektor SVG kustom, dashboard pemantauan tagihan mendatang, riwayat pembayaran dengan lampiran foto struk, serta fitur shared subscription.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Room Database', 'Material 3', 'SVG Vector'],
    highlights: [
      'Antarmuka deklaratif penuh dengan Jetpack Compose',
      'Penyimpanan lokal riwayat & bukti pembayaran',
      'Sistem pelacakan patungan (shared subscriptions)',
    ],
    links: {
      github: 'https://github.com/rafiammar014',
      demo: 'https://github.com/rafiammar014',
    },
  },
  {
    id: 'razhcloth-web',
    title: 'RazhCloth — Modern Apparel Storefront',
    category: 'web',
    categoryLabel: 'Web & API',
    accent: 'violet',
    year: '2026',
    role: 'Frontend Developer',
    thumbnail: 'wave',
    description:
      'Platform web etalase brand pakaian berbasis TypeScript dengan tata letak responsif, eksplorasi katalog produk, dan navigasi modern.',
    challenge:
      'Menyajikan katalog produk fesyen secara visual agar tetap cepat diakses di perangkat mobile maupun desktop tanpa membuat tampilan terasa penuh.',
    solution:
      'Mengembangkan antarmuka web berbasis TypeScript dengan komponen UI modular, grid katalog yang bersih, serta tipografi kontras tinggi untuk menonjolkan detail produk.',
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Vite'],
    highlights: [
      'Type-safe codebase dengan TypeScript',
      'Tata letak katalog responsif lintas perangkat',
      'Struktur komponen UI yang bersih dan ringan',
    ],
    links: {
      github: 'https://github.com/rafiammar014/RazhCloth_Beta',
      demo: 'https://github.com/rafiammar014/RazhCloth_Beta',
    },
  },
  {
    id: 'allergy-monitor-app',
    title: 'AllerTrack — Food Allergy & Symptom Monitor',
    category: 'web',
    categoryLabel: 'Web & API',
    accent: 'mint',
    year: '2026',
    role: 'Software Developer',
    thumbnail: 'grid',
    description:
      'Aplikasi pemantauan gejala klinis dan pencatatan riwayat alergi makanan berbasis C# untuk membantu pelacakan pemicu alergi secara terstruktur.',
    challenge:
      'Pencatatan reaksi alergi makanan secara manual sering menyulitkan pelacakan pola bahan makanan pemicu dan tingkat keparahan gejala dari waktu ke waktu.',
    solution:
      'Membangun sistem pencatatan terstruktur berbasis C# dengan manajemen riwayat konsumsi, klasifikasi tingkat gejala, serta pencarian histori alergi yang cepat.',
    techStack: ['C#', '.NET', 'OOP', 'Relational DB'],
    highlights: [
      'Pencatatan riwayat alergi & log gejala terstruktur',
      'Klasifikasi pemicu makanan untuk analisis pola',
      'Arsitektur berorientasi objek yang modular',
    ],
    links: {
      github: 'https://github.com/rafiammar014/A15_Aplikasi-Monitoring-Gejala-dan-Riwayat-Alergi-Makanan_',
      demo: 'https://github.com/rafiammar014/A15_Aplikasi-Monitoring-Gejala-dan-Riwayat-Alergi-Makanan_',
    },
  },
  {
    id: 'ai-web-chatbot',
    title: 'SmartAssist — Interactive AI Chatbot UI',
    category: 'design',
    categoryLabel: 'UI/UX',
    accent: 'amber',
    year: '2026',
    role: 'Frontend & AI Integration Developer',
    thumbnail: 'gradient',
    description:
      'Antarmuka chatbot AI responsif dengan alur percakapan real-time, indikator pengetikan dinamis, dan tata letak modern yang ringan.',
    challenge:
      'Banyak antarmuka chatbot sederhana terasa kaku saat menunggu respons model AI dan kurang nyaman dibaca pada layar perangkat mobile.',
    solution:
      'Merancang UI percakapan dengan animasi transisi pesan yang halus, indikator status respons, serta kontras tipografi tinggi untuk keterbacaan optimal.',
    techStack: ['JavaScript', 'CSS3', 'HTML5', 'AI API'],
    highlights: [
      'Animasi bubble chat & typing indicator responsif',
      'Tata letak adaptif untuk desktop maupun mobile',
      'Struktur frontend ringan tanpa dependensi berat',
    ],
    links: {
      github: 'https://github.com/rafiammar014/027_Chatbot',
      demo: 'https://github.com/rafiammar014/027_Chatbot',
    },
  },
]

/**
 * Timeline pengalaman + pendidikan
 */
export const timeline = [
  {
    id: 'exp-1',
    type: 'work',
    period: '2026 — Sekarang',
    title: 'Android & Full-Stack Developer (Project-Based)',
    org: 'WearIQ POS & SubTrack · Yogyakarta',
    description:
      'Merancang dan membangun sistem Point of Sale end-to-end (Android Kotlin + Node.js/PostgreSQL) lengkap dengan dokumentasi SRS/PRD, integrasi Multi-Agent AI, serta aplikasi pelacak langganan berbasis Jetpack Compose.',
    tags: ['Kotlin', 'Jetpack Compose', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'exp-2',
    type: 'work',
    period: '2025 — 2026',
    title: 'Backend & Software Engineering Explorer',
    org: '68+ Repositori Open Source · GitHub',
    description:
      'Mengembangkan berbagai implementasi REST API dengan Clean Architecture, ORM, autentikasi JWT, integrasi chatbot AI, aplikasi desktop C#, serta web interaktif berbasis React dan TypeScript.',
    tags: ['REST API', 'Clean Architecture', 'TypeScript', 'C#'],
  },
  {
    id: 'edu-1',
    type: 'education',
    period: '2024 — Sekarang',
    title: 'S1 Teknologi Informasi',
    org: 'Universitas Muhammadiyah Yogyakarta',
    description:
      'Menempuh studi Teknologi Informasi dengan fokus pada Pengembangan Aplikasi Mobile, Pengembangan Web & Service, Basis Data Relasional, Struktur Data, dan Rekayasa Perangkat Lunak.',
    tags: ['Teknologi Informasi', 'Mobile & Web Dev', 'Database Systems'],
  },
]

/**
 * Tech stack — dikelompokkan dengan warna badge berbeda per kategori
 */
export const techStack = [
  {
    group: 'Mobile',
    accent: 'cyan',
    items: ['Kotlin', 'Jetpack Compose', 'Android SDK', 'MVVM', 'Room DB'],
  },
  {
    group: 'Frontend',
    accent: 'violet',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    group: 'Backend & API',
    accent: 'amber',
    items: ['Node.js', 'Express', 'REST API', 'JWT Auth', 'Python & C#'],
  },
  {
    group: 'Database & Tools',
    accent: 'slate',
    items: ['PostgreSQL', 'MySQL', 'Git & GitHub', 'Figma', 'AI API Integration'],
  },
]

/**
 * Navbar
 */
export const navLinks = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'projects', label: 'Proyek' },
  { id: 'experience', label: 'Pengalaman' },
  { id: 'contact', label: 'Kontak' },
]

/**
 * Data untuk modal CV (ATS-friendly)
 */
export const cvData = {
  summary:
    'Mahasiswa S1 Teknologi Informasi Universitas Muhammadiyah Yogyakarta dengan fokus pada pengembangan aplikasi Android (Kotlin & Jetpack Compose) dan layanan backend REST API (Node.js & PostgreSQL). Berpengalaman merancang arsitektur perangkat lunak end-to-end, autentikasi berbasis peran, serta integrasi AI.',
  skills: [
    { group: 'Mobile', items: 'Kotlin, Jetpack Compose, Android SDK, MVVM Architecture, Room Database' },
    { group: 'Frontend', items: 'React, TypeScript, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3' },
    { group: 'Backend & API', items: 'Node.js, Express, RESTful API, JWT Authentication, Clean Architecture' },
    { group: 'Database', items: 'PostgreSQL, MySQL, SQLite' },
    { group: 'Languages & Tools', items: 'C#, Python, C++, Git, GitHub, Figma, Postman, SRS/PRD Documentation' },
  ],
  experience: [
    {
      period: '2026 — Sekarang',
      title: 'Android & Full-Stack Developer (Project-Based)',
      org: 'WearIQ POS & SubTrack, Yogyakarta',
      points: [
        'Membangun aplikasi kasir Android (WearIQ POS) dengan Kotlin, manajemen inventaris, struk transaksi, dan ekspor laporan penjualan CSV.',
        'Mengembangkan layanan backend terpisah (Node.js & PostgreSQL) dengan autentikasi JWT, pembagian hak akses Owner/Staff, dan fitur Multi-Agent AI store insights.',
        'Merancang aplikasi pelacak langganan digital (SubTrack) menggunakan Jetpack Compose dengan tema Monochrome Indigo dan penyimpanan riwayat pembayaran.',
      ],
    },
    {
      period: '2025 — 2026',
      title: 'Web & Backend Development Projects',
      org: 'Independent & Academic Repositories, Yogyakarta',
      points: [
        'Mengimplementasikan pola Clean Architecture, ORM, middleware layer, dan manajemen file pada layanan backend Node.js.',
        'Membangun antarmuka web responsif berbasis TypeScript dan React (RazhCloth) serta aplikasi monitoring berbasis C#.',
      ],
    },
  ],
  education: [
    {
      period: '2024 — Sekarang',
      title: 'S1 Teknologi Informasi',
      org: 'Universitas Muhammadiyah Yogyakarta',
      points: [
        'Fokus pada Pengembangan Aplikasi Mobile, Pengembangan Web Service, Basis Data, dan Rekayasa Perangkat Lunak.',
        'Aktif mengelola 68+ repositori kode dan dokumentasi teknis perangkat lunak (SRS & PRD).',
      ],
    },
  ],
}