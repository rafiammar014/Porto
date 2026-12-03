import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import NightSkyCanvas from './NightSkyCanvas'
import MountainSilhouette from './MountainSilhouette'
import PineForest from './PineForest'

/**
 * ============================================================================
 *  BackgroundLayers — Latar parallax berlapis (Hero + seluruh halaman)
 * ============================================================================
 *
 *  ►►► CARA GANTI DENGAN WALLPAPER / GAMBAR KUSTOM ◄◄◄
 *
 *  1. Letakkan file gambar Anda di  /public  (mis. /wallpaper.jpg)
 *  2. Pada file ini, ubah konstanta  CUSTOM_WALLPAPER  di bawah menjadi
 *     path gambar Anda, contoh:
 *
 *        const CUSTOM_WALLPAPER = '/wallpaper.jpg'
 *
 *     Isi dengan string kosong '' untuk kembali ke latar gradasi bawaan.
 *
 *  3. Anda juga bisa menyesuaikan  OVERLAY_OPACITY  :
 *     nilai lebih besar = gambar lebih gelap, teks lebih mudah dibaca.
 *
 *  Layer 1 — Gradasi langit malam + aurora + bulan sabit   (paling lambat)
 *  Layer 2 — Canvas: bintang, shooting star, kunang-kunang  (menengah)
 *  Layer 3 — Siluet pegunungan berkabut + rim light          (menengah)
 *  Layer 4 — Siluet hutan pinus membingkai sisi bawah          (terdepan)
 * ============================================================================
 */

/** <-- GANTI PATH GAMBAR DI SINI. Kosongkan string '' untuk gradian bawaan. */
const CUSTOM_WALLPAPER = ''

/** <-- Kekuatan overlay gelap di atas wallpaper (0–1). Default 0.72 */
const OVERLAY_OPACITY = 0.72

/* ------------------------------------------------------------------ */
/*  Layer 1 — Langit malam + aurora + bulan sabit                      */
/* ------------------------------------------------------------------ */
function NightSkyLayer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const auroraY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const moonY = useTransform(scrollYProgress, [0, 1], ['0%', '38%'])
  const skyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.75])

  return (
    <motion.div
      ref={ref}
      style={{ y: skyY, opacity: skyOpacity }}
      className="absolute inset-0"
    >
      {/* Gradien dasar — Midnight Abyss → Deep Navy */}
      <div className="absolute inset-0 bg-night-sky" />

      {/* Wallpaper kustom (opsional) */}
      {CUSTOM_WALLPAPER && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${CUSTOM_WALLPAPER})` }}
            aria-hidden="true"
          />
          {/* Overlay gelap agar glassmorphism tetap terbaca */}
          <div
            className="absolute inset-0 bg-abyss"
            style={{ opacity: OVERLAY_OPACITY }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-abyss/70 via-abyss/55 to-abyss"
            aria-hidden="true"
          />
        </>
      )}

      {/* Nebula Violet — bias cahaya halus */}
      <motion.div
        style={{ y: auroraY }}
        className="nebula-violet absolute inset-0"
        aria-hidden="true"
      />

      {/* Nebula Cyan — bias cahaya halus */}
      <div className="nebula-cyan absolute inset-0" aria-hidden="true" />

      {/* Aurora ribbons tipis */}
      <motion.div
        style={{ y: auroraY }}
        className="absolute inset-x-0 top-[8%] h-[46vh] opacity-60 blur-3xl"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="auroraA" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.28" />
              <stop offset="65%" stopColor="#818CF8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="auroraB" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0" />
              <stop offset="45%" stopColor="#C1E8FF" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,150 C240,60 420,230 700,140 C980,50 1160,190 1440,110 L1440,300 C1180,360 940,240 700,310 C460,380 220,250 0,320 Z"
            fill="url(#auroraA)"
          />
          <path
            d="M0,250 C260,180 480,320 760,240 C1040,160 1200,280 1440,220 L1440,360 C1200,400 960,320 720,380 C480,440 240,340 0,390 Z"
            fill="url(#auroraB)"
          />
        </svg>
      </motion.div>

      {/* Bulan sabit bercahaya */}
      <motion.div
        style={{ y: moonY }}
        className="absolute top-[12%] right-[12%] sm:right-[16%]"
        aria-hidden="true"
      >
        <div className="relative h-16 w-16 sm:h-24 sm:w-24">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(193,232,255,0.32),transparent_62%)] blur-xl" />
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#E8F4FF,#9CC6E8_55%,#5483B3)]" />
            <div className="absolute -left-[18%] -top-[14%] h-[115%] w-[115%] rounded-full bg-night-sky" />
          </div>
          <div className="absolute inset-0 rounded-full shadow-[0_0_50px_rgba(193,232,255,0.28)]" />
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Root Background                                                     */
/* ------------------------------------------------------------------ */
export default function BackgroundLayers({ showForest = true }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-abyss">
      {/* Layer 1 — langit malam */}
      <NightSkyLayer />

      {/* Layer 2 — canvas bintang & kunang-kunang */}
      <div className="absolute inset-0">
        <NightSkyCanvas />
      </div>

      {/* Layer 3 — pegunungan (fixed, parallax via scroll progress internal) */}
      <div className="absolute inset-0">
        <MountainSilhouette />
      </div>

      {/* Layer 4 — hutan pinus (hanya di section hero/atas) */}
      {showForest && (
        <div className="absolute inset-0">
          <PineForest />
        </div>
      )}

      {/* Grain overlay halus agar gradasi tidak banding */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />

      {/* Vignette penutup agar konten tetap kontras */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,transparent_35%,rgba(2,16,36,0.75)_100%)]"
        aria-hidden="true"
      />
    </div>
  )
}
