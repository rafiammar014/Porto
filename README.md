# Porto — Portofolio & CV · Obsidian Silk & Architectural Glass

Website portofolio modern untuk **Rafi Ammar — Android & Full-Stack Developer**
dengan tema **Obsidian Silk & Architectural Glass** (gaya editorial dark glassmorphism):
latar Deep Obsidian Sapphire berlapis cahaya ambient halus, hairline grid arsitektur,
efek kaca frosted dengan *specular top border* & *cursor spotlight*, Command Palette (`Ctrl+K`),
modal Kirim Pesan, serta CV siap cetak 1 halaman A4.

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
npm run test:smoke   # 29 pemeriksaan fungsional (Playwright)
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

## Mode latar (Obsidian Silk ⇄ Midnight Wallpaper)

Tombol kecil di **kanan bawah** layar memungkinkan pengunjung berpindah antara dua
mode latar:

| Mode | Tampilan |
|---|---|
| **Obsidian Silk** (default) | Deep Obsidian Sapphire + 3 ambient light orbs + hairline grid + micro-dust |
| **Midnight Wallpaper** | Foto nebula/arsitektur statis + overlay gelap kontras tinggi, orbs diredupkan |

Preferensi tersimpan otomatis di `localStorage` (key `porto-bg-mode`) sehingga mode
yang dipilih tetap aktif saat halaman dimuat ulang.

> Pada `prefers-reduced-motion: reduce` tombol ini disembunyikan dan seluruh
> animasi latar otomatis dimatikan.

### Menyesuaikan wallpaper sendiri

Buka **`src/components/background/BackgroundLayers.jsx`** dan ubah konstanta:

```js
const CUSTOM_WALLPAPER = ''        // ← kosong = pakai gambar nebula bawaan (Unsplash)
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
│   ├── useCountUp.js            # animasi angka statistik naik (easeOutExpo)
│   └── useCopyToClipboard.js    # salin email + fallback
└── components/
    ├── background/              # latar Obsidian Silk berlapis
    │   ├── BackgroundLayers.jsx # ← ganti wallpaper di sini
    │   └── NightSkyCanvas.jsx   # partikel micro-dust ambient (60fps)
    ├── layout/
    │   ├── Navbar.jsx           # floating glass pill + scroll spy + tombol Ctrl+K
    │   └── Footer.jsx
    ├── sections/
    │   ├── Hero.jsx             # typing effect, parallax, CTA amber
    │   ├── About.jsx            # bento grid + tech stack + count-up
    │   ├── Projects.jsx         # filterable grid + mockup per kategori
    │   ├── Experience.jsx       # vertical timeline
    │   └── Contact.jsx          # modal Kirim Pesan, Gmail Web, salin email
    ├── modals/
    │   ├── ProjectModal.jsx     # detail proyek
    │   ├── ContactMessageModal.jsx # form Kirim Pesan + salin draf
    │   └── CVModal.jsx          # pratinjau + cetak CV 1 halaman A4
    └── ui/
        ├── CommandPalette.jsx   # navigasi cepat Ctrl+K / ⌘K
        ├── GlassCard.jsx        # frosted glass + cursor spotlight + specular top border
        ├── CountUpValue.jsx     # angka statistik yang menghitung naik
        ├── Badge.jsx            # badge multi-warna
        ├── Button.jsx           # amber shimmer / glass outline
        ├── BrandIcons.jsx       # ikon GitHub/LinkedIn/Instagram
        ├── SectionHeading.jsx
        ├── Modal.jsx
        └── Toast.jsx
```

---

## Sistem warna (60–30–10)

**60% — Canvas & latar obsidian**
`#030712` Deep Obsidian · `#071124` Obsidian Sapphire

**30% — Glass surface & struktur**
Kartu `rgba(9,17,34,0.58)` + `backdrop-filter: blur(22px)` · border `rgba(255,255,255,0.08)`
· specular top border `rgba(255,255,255,0.18)` · `#5483B3` Steel · `#7DA0CA` Haze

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

- **Navbar glass melayang** dengan indikator scroll spy (spring animation) & shortcut `Ctrl+K`
- **Command Palette (`Ctrl+K` / `⌘K`)** — navigasi cepat ke setiap section, filter proyek, salin email, buka Gmail Web, dan pratinjau CV
- **Latar Obsidian Silk berlapis** — base obsidian sapphire, 3 ambient light orbs (`blur-[140px]`, reaksi scroll halus), hairline grid bermask radial, film grain 2.5%
- **Partikel Micro-dust Canvas** — partikel ambient halus 60fps yang menghormati `prefers-reduced-motion`
- **Mode switcher latar** — Obsidian Silk ⇄ Midnight Wallpaper, tersimpan di `localStorage`
- **Specular Top Border + Cursor Spotlight** pada setiap kartu glass (`GlassCard`)
- **Typing effect** pada judul peran (bergantian)
- **Count-up statistik** — angka About menghitung naik dengan easing easeOutExpo saat terlihat
- **Mockup kartu proyek** — mini smartphone (mobile), terminal `200 OK` (web), kartu UI + swatches (design)
- **Scroll reveal** bertingkat (staggered) via Framer Motion
- **Filter proyek** interaktif + modal detail
- **Timeline** dengan rel bercahaya
- **Modal Kirim Pesan** — form Nama/Email/Pesan + tombol Buka di Gmail Web & Salin Draf (menggantikan `mailto:` langsung)
- **CV siap cetak 1 halaman A4** — `@media print` menghasilkan PDF A4 berlatar putih, ATS-friendly, muat 1 halaman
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
- **Mode latar**: preferensi dibaca lewat lazy `useState` initializer agar tidak
  memicu render tambahan, dan ditulis di dalam updater fungsi sehingga aman dari
  mode privat browser. Tombol switcher dirender sebagai *sibling* di luar container
  latar `-z-10` supaya tetap dapat diklik (tidak tertimpa section konten).
- **Count-up**: `useCountUp` memakai `requestAnimationFrame` dengan easing
  easeOutExpo, dan baru mulai saat elemen masuk viewport (`useInView`). Pada
  `prefers-reduced-motion` nilai akhir langsung ditampilkan tanpa animasi.
- **Filter proyek**: `AnimatePresence mode="popLayout"` mempertahankan kartu yang
  sedang keluar di DOM selama animasi — pengujian menghitung hanya kartu yang
  terlihat (opacity ≠ 0).
- **Warna `mint`**: token ini berupa hex polos, sehingga modifier opacity
  (`mint/8`) tidak tersedia di Tailwind — gunakan `rgba(52,211,153,…)` eksplisit.
