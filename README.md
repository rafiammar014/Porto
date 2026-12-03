# Porto — Portofolio & CV · Midnight Parallax Glassmorphism

Website portofolio modern dengan tema **Midnight Parallax Glassmorphism**: latar malam
berlapis (langit → bintang → gunung → hutan), efek kaca frosted dengan *cursor spotlight*,
animasi halus, dan CV siap cetak berlatar putih.

## Stack

| Kebutuhan | Teknologi |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 3 |
| Animasi | Framer Motion + HTML5 Canvas |
| Ikon | Lucide React (+ ikon brand custom di `src/components/ui/BrandIcons.jsx`) |
| Font | Plus Jakarta Sans · Inter · JetBrains Mono |

---

## Menjalankan

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # build produksi
npm run preview      # preview hasil build
```

### Skrip pengujian

```bash
npm run test:smoke   # 22 pemeriksaan fungsional (Playwright)
npm run test:content # validasi teks data bebas karakter rusak
npm run test:a11y    # verifikasi prefers-reduced-motion
npm run test:print   # verifikasi layout cetak CV
npm run capture      # screenshot ke folder screenshots/
```

> Script pengujian memerlukan dev server aktif di `http://127.0.0.1:5173/`.

---

## Mengganti konten

**Semua data ada di satu file: `src/data/portfolioData.js`.**

Ekspor yang tersedia:

| Export | Isi |
|---|---|
| `profile` | Nama, peran, lokasi, email, telepon, ringkasan, statistik, tautan sosial |
| `projects` | Daftar proyek (challenge, solution, tech stack, highlight, link) |
| `projectCategories` | Tab filter + warna badge per kategori |
| `timeline` | Pengalaman kerja & pendidikan |
| `techStack` | Kelompok teknologi + warna badge |
| `navLinks` | Menu navigasi |
| `cvData` | Isi modal CV (ATS-friendly) |

Untuk menambah proyek, salin satu objek di `projects` dan sesuaikan `category`
(`mobile` / `web` / `design`) serta `accent` (`cyan` / `violet` / `amber`).

---

## Mengganti latar dengan wallpaper sendiri

Buka **`src/components/background/BackgroundLayers.jsx`** dan ubah baris:

```js
const CUSTOM_WALLPAPER = ''        // ← kosongkan untuk kembali ke gradian
const OVERLAY_OPACITY = 0.72       // ← makin besar, gambar makin gelap
```

Letakkan gambar Anda di folder `public/`, lalu isi:

```js
const CUSTOM_WALLPAPER = '/wallpaper.jpg'
```

Overlay gelap + vignette otomatis ditambahkan sehingga **teks dan glassmorphism tetap
terbaca jelas**. Halaman `public/` dilayani langsung oleh Vite.

---

## Struktur folder

```
src/
├── App.jsx                     # orkestrasi section + scroll spy
├── main.jsx
├── data/portfolioData.js       # ★ semua konten
├── styles/
│   ├── index.css               # token warna, glass, spotlight, shimmer
│   └── print.css               # @media print untuk CV
├── hooks/
│   ├── useScrollSpy.js          # scroll spy navbar
│   ├── useReducedMotion.js      # prefers-reduced-motion
│   └── useCopyToClipboard.js    # salin email + fallback
└── components/
    ├── background/              # 4 layer parallax
    │   ├── BackgroundLayers.jsx # ← ganti wallpaper di sini
    │   ├── NightSkyCanvas.jsx   # bintang, shooting star, kunang-kunang
    │   ├── MountainSilhouette.jsx
    │   └── PineForest.jsx
    ├── layout/
    │   ├── Navbar.jsx           # floating glass pill + scroll spy
    │   └── Footer.jsx
    ├── sections/
    │   ├── Hero.jsx             # typing effect, parallax, CTA amber
    │   ├── About.jsx            # bento grid + tech stack
    │   ├── Projects.jsx         # filterable grid
    │   ├── Experience.jsx       # vertical timeline
    │   └── Contact.jsx          # copy email + toast mint
    ├── modals/
    │   ├── ProjectModal.jsx     # detail proyek
    │   └── CVModal.jsx          # pratinjau + cetak CV
    └── ui/
        ├── GlassCard.jsx        # frosted glass + cursor spotlight
        ├── Badge.jsx            # badge multi-warna
        ├── Button.jsx           # amber shimmer / glass outline
        ├── BrandIcons.jsx       # ikon GitHub/LinkedIn/Instagram
        ├── SectionHeading.jsx
        ├── Modal.jsx
        └── Toast.jsx
```

---

## Sistem warna (60–30–10)

**60% — Canvas & latar gelap**
`#021024` Midnight Abyss · `#052659` Deep Navy

**30% — Glass surface & struktur**
Kartu `rgba(11,25,48,0.55)` + `backdrop-filter: blur(20px)` · border `rgba(193,232,255,0.16)`
· `#5483B3` Steel · `#7DA0CA` Haze

**Tipografi**
Heading `#F8FAFC` · Body `#CBD5E1` · Metadata `#7DA0CA`

**10% — Aksen variatif**
| Aksen | Warna | Dipakai untuk |
|---|---|---|
| Sunset Amber | `#F59E0B` → `#FB923C` | CTA utama, sorotan, kunang-kunung |
| Electric Cyan | `#38BDF8` / `#C1E8FF` | Hover border, spotlight, link aktif |
| Aurora Violet | `#818CF8` | Gradasi teks hero, nebula, badge kategori |
| Emerald Mint | `#34D399` | Badge "Open to Work", toast sukses |

---

## Fitur

- **Navbar glass melayang** dengan indikator scroll spy (spring animation)
- **Hero parallax 4 lapis** — langit malam, canvas bintang, gunung berkabut, hutan pinus
- **Canvas HTML5** — bintang berkelip, shooting star, kunang-kunang amber
- **Typing effect** pada judul peran (bergantian)
- **Cursor spotlight** pada setiap kartu glass
- **Scroll reveal** bertingkat (staggered) via Framer Motion
- **Filter proyek** interaktif + modal detail
- **Timeline** dengan rel bercahaya
- **CV siap cetak** — `@media print` menghasilkan PDF A4 berlatar putih, ATS-friendly
- **Salin email** satu klik + toast Emerald Mint
- **Responsif** penuh (mobile / tablet / desktop)
- **Aksesibilitas** — hormati `prefers-reduced-motion`, navigasi keyboard, `aria-label`

---

## Catatan teknis

- **Ikon brand**: Lucide React v1.87+ menghapus ikon GitHub/LinkedIn/Instagram. Diganti
  SVG inline ringan di `src/components/ui/BrandIcons.jsx` (tanpa dependensi tambahan).
- **Print**: `print.css` memakai `display: none` pada kerangka aplikasi — teknik
  `visibility: hidden` tidak cukup karena elemen tetap menempati tinggi halaman.
- **Modal CV** memakai `createPortal` agar berada di atas `body` dan mudah di-target
  oleh aturan print.
