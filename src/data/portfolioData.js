/**
 * =============================================================================
 *  PORTFOLIO DATA — SATU-SATUNYA FILE UNTUK MENGUBAH SELURUH KONTEN
 * =============================================================================
 *  Ganti nilai di bawah ini. Semua komponen membaca dari file ini.
 * .includes `accent` : 'cyan' | 'violet' | 'amber' | 'mint'  (kategori badge)
 */

export const profile = {
  name: 'Raka Pradana',
  initials: 'RP',
  roles: [
    'Mobile & Full-Stack Developer',
    'UI/UX Engineer',
    'Frontend Architect',
  ],
  location: 'Yogyakarta, Indonesia',
  email: 'raka.pradana@domain.com',
  phone: '+62 812 3456 7890',
  tagline:
    'Merancang dan membangun produk digital yang memadukan arsitektur perangkat lunak yang kokoh dengan antarmuka yang terasa hidup.',
  summary:
    'Saya adalah Mobile & Full-Stack Developer dengan 5+ tahun pengalaman membangun aplikasi produksi dari desain sampai deployment. Fokus saya pada performa, aksesibilitas, dan pengalaman pengguna yang bersih di setiap perangkat.',
  availability: {
    status: 'Tersedia untuk Proyek & Kolaborasi',
    detail: 'Freelance / Kontrak / Full-time',
  },
  socials: {
    github: 'https://github.com/username',
    linkedin: 'https://linkedin.com/in/username',
    instagram: 'https://instagram.com/username',
  },
  stats: [
    { label: 'Proyek Selesai', value: '24+' },
    { label: 'Tahun Eks.', value: '5+' },
    { label: 'Teknologi Digunakan', value: '18' },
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
    id: 'neobank-mobile',
    title: 'Neobank — Mobile Banking',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    accent: 'cyan',
    year: '2025',
    role: 'Mobile Engineer',
    thumbnail: 'gradient',
    description:
      'Aplikasi perbankan digital dengan onboarding biometrik, transfer real-time, dan mutual funds.',
    challenge:
      'Onboarding KYC yang memanjang dan didominasi pengguna baru membuat tingkat retensi 30 hari hanya 42%. Sistem legacy juga tidak modular sehingga setiap fitur baru menambah waktu rilis.',
    solution:
      'Membangun ulang fondasi mobile dengan arsitektur offline-first dan state machine untuk alur KYC. Memoduliskan codebase menjadi 4 feature modules, menambahkan biometric re-verification, dan cache terenkripsi sehingga transaksi tetap dapat dipantau saat koneksi hilang.',
    techStack: ['React Native', 'Expo', 'TypeScript', 'TanStack Query', 'Zustand'],
    highlights: [
      'Retensi 30 hari naik 42% → 71%',
      'Waktu build APK turun 40%',
      'Skor App Store 4.8 / 5',
    ],
    links: { github: 'https://github.com/username', demo: 'https://demo.example.com' },
  },
  {
    id: 'commerce-api',
    title: 'Commerce Microservices',
    category: 'web',
    categoryLabel: 'Web & API',
    accent: 'violet',
    year: '2024',
    role: 'Backend & API Lead',
    thumbnail: 'grid',
    description:
      'Backend e-commerce berskala tinggi dengan layanan katalog, keranjang, dan checkout terpisah.',
    challenge:
      'Katalog dan proses checkout berada pada monolit yang sama. Saat promo besar, sebagian besar trafik menabrak database dan memunculkan error 503.',
    solution:
      'Memecah monolit menjadi microservices katalog, keranjang, dan pembayaran yang berkomunikasi lewat event bus. Menambahkan Redis untuk caching layer dan circuit breaker pada pemanggilan antar layanan.',
    techStack: ['Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'Docker'],
    highlights: [
      'Uptime 99.98% saat flash sale',
      'p95 response turun ke 120ms',
      'Menangani 12k RPS',
    ],
    links: { github: 'https://github.com/username', demo: 'https://demo.example.com' },
  },
  {
    id: 'saas-analytics',
    title: 'Insightly Analytics',
    category: 'web',
    categoryLabel: 'Web & API',
    accent: 'violet',
    year: '2024',
    role: 'Frontend Lead',
    thumbnail: 'wave',
    description:
      'Dashboard analitik real-time dengan visualisasi data interaktif dan laporan otomatis.',
    challenge:
      'Klien struggled Stor analyzing data dari banyak sumber dan membutuhkan laporan yang dapat dikustomisasi sesuai kebutuhan tim.',
    solution:
      'Membangun dashboard berbasis komponen komposable dengan virtualized chart rendering dan query builder visual. Ditambah scheduled reports via service worker agar tetap terkirim meski browser ditutup.',
    techStack: ['Next.js', 'TypeScript', 'D3.js', 'Tailwind CSS', 'PostgreSQL'],
    highlights: [
      'Render chart 10x lebih cepat',
      'Ganti dashboard 4x lebih cepat',
      'Menangani 500+ concurrent user',
    ],
    links: { github: 'https://github.com/username', demo: 'https://demo.example.com' },
  },
  {
    id: 'design-system',
    title: 'Nova Design System',
    category: 'design',
    categoryLabel: 'UI/UX',
    accent: 'amber',
    year: '2023',
    role: 'UI/UX Engineer',
    thumbnail: 'shapes',
    description:
      'Design system terpadu dengan 60+ komponen, token warna tematik, dan dokumentasi interaktif.',
    challenge:
      'Tim produk menggunakan 4 library berbeda sehingga UI tidak konsisten antar halaman dan developerilin membutuhkan waktu lama membuat komponen dasar.',
    solution:
      'Menyusun design token berlapis dengan dukungan mode gelap/terang, membangun 60+ komponen aksesibel berbasis Radix, serta membuat playground dokumentasi interaktif yang terhubung langsung ke package npm.',
    techStack: ['React', 'Tailwind CSS', 'Radix UI', 'Storybook', 'Figma'],
    highlights: [
      'UI consistency meningkat 78%',
      'Waktu buat form turun 60%',
      'Audit WCAG 2.1 AA passed',
    ],
    links: { github: 'https://github.com/username', demo: 'https://demo.example.com' },
  },
]

/**
 * Timeline pengalaman + pendidikan
 */
export const timeline = [
  {
    id: 'exp-1',
    type: 'work',
    period: '2023 — Sekarang',
    title: 'Senior Frontend Engineer',
    org: 'Nimbus Labs · Yogyakarta',
    description:
      'Memimpin tim frontend 5 orang untuk membangun produk fintech dan e-commerce. Menerapkan standar kode, code review, dan pipeline CI/CD.',
    tags: ['React', 'TypeScript', 'Next.js'],
  },
  {
    id: 'exp-2',
    type: 'work',
    period: '2021 — 2023',
    title: 'Mobile Developer',
    org: 'Kreasi Digital · Remote',
    description:
      'Membangun aplikasi Android & iOS lintas platform untuk klien ritel dan F&B, mulai dari riset hingga rilis App Store.',
    tags: ['React Native', 'Firebase', 'Node.js'],
  },
  {
    id: 'exp-3',
    type: 'work',
    period: '2020 — 2021',
    title: 'Frontend Engineer',
    org: 'Studio Tiga Belas · Bandung',
    description:
      'Merancang dan mengimplementasikan landing page serta web interaktif untuk brand lokal dan NutriShop, LIST/HK, dan Eight Hours.',
    tags: ['Vue', 'GSAP', 'WordPress'],
  },
  {
    id: 'edu-1',
    type: 'education',
    period: '2016 — 2020',
    title: 'S1 Teknik Informatika',
    org: 'Universitas Gadjah Mada',
    description:
      'Fokus pada Pemrograman Berorientasi Objek, Struktur Data, Basis Data, dan Human-Computer Interaction. IPK 3.78.',
    tags: ['A+', 'Skripsi: Sistem Rekomendasi'],
  },
]

/**
 * Tech stack — dikelompokkan dengan warna badge berbeda per kategori
 */
export const techStack = [
  {
    group: 'Mobile',
    accent: 'cyan',
    items: ['React Native', 'Expo', 'Flutter', 'Swift', 'Kotlin'],
  },
  {
    group: 'Frontend',
    accent: 'violet',
    items: ['React', 'Next.js', 'TypeScript', 'Vue', 'Tailwind CSS'],
  },
  {
    group: 'Backend & API',
    accent: 'amber',
    items: ['Node.js', 'NestJS', 'Express', 'PostgreSQL', 'Redis'],
  },
  {
    group: 'Tools & Design',
    accent: 'slate',
    items: ['Git', 'Docker', 'Figma', 'Storybook', 'CI/CD'],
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
    'Frontend & Mobile Engineer dengan pengalaman 5+ tahun membangun produk digital dan mobile berskala besar. Terlibat dari tahap desain hingga deployment, dengan fokus pada performa, aksesibilitas, dan arsitektur perangkat lunak yang mudah dirawat.',
  skills: [
    { group: 'Frontend', items: 'React, Next.js, TypeScript, Vue, Tailwind CSS, Framer Motion' },
    { group: 'Mobile', items: 'React Native, Expo, Flutter, Swift, Kotlin' },
    { group: 'Backend', items: 'Node.js, NestJS, Express, REST & GraphQL' },
    { group: 'Database', items: 'PostgreSQL, MySQL, Redis, MongoDB' },
    { group: 'Tools', items: 'Git, Docker, Figma, Storybook, CI/CD, Jest, Playwright' },
  ],
  experience: [
    {
      period: '2023 — Sekarang',
      title: 'Senior Frontend Engineer',
      org: 'Nimbus Labs, Yogyakarta',
      points: [
        'Memimpin tim frontend 5 orang untuk platform fintech dan e-commerce.',
        'Menurunkan waktu build produksi 40% dengan optimasi pipeline dan code splitting.',
        'Menetapkan standar aksesibilitas WCAG 2.1 AA di seluruh produk.',
      ],
    },
    {
      period: '2021 — 2023',
      title: 'Mobile Developer',
      org: 'Kreasi Digital, Remote',
      points: [
        'Mengembangkan aplikasi Android & iOS lintas platform untuk 8+ klien.',
        'Meningkatkan retention 30 hari sebesar 29 poin lewat optimasi UX.',
        'Menyusun pipeline CI/CD otomatis untuk rilis multi-channel.',
      ],
    },
    {
      period: '2020 — 2021',
      title: 'Frontend Engineer',
      org: 'Studio Tiga Belas, Bandung',
      points: [
        'Merancang dan mengimplementasikan web interaktif untuk brand lokal.',
        'Berkonsentrasi pada optimasi Core Web Vitals dan SEO teknis.',
      ],
    },
  ],
  education: [
    {
      period: '2016 — 2020',
      title: 'S1 Teknik Informatika',
      org: 'Universitas Gadjah Mada',
      points: ['IPK 3.78 / 4.00', 'Skripsi: Sistem Rekomendasi Berbasis Collaborative Filtering'],
    },
  ],
}
