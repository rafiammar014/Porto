import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Image, Sparkles } from 'lucide-react'
import NightSkyCanvas from './NightSkyCanvas'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * ============================================================================
 *  BackgroundLayers — "Obsidian Silk & Architectural Glass"
 * ============================================================================
 *
 *  Tema editorial gelap ala Linear/Vercel: dasar obsidian, cahaya ambient
 *  halus berbaur, hairline grid, dan butiran film — tanpa ilustrasi kartun.
 *
 *  Layer 1 — Base gradient obsidian (Deep Obsidian Sapphire)
 *  Layer 2 — Silky Ambient Light Orbs (3 gumpalan, blur-[140px])
 *  Layer 3 — Architectural Hairline Grid (mask radial elegan)
 *  Layer 4 — Micro-dust ambient canvas
 *  Layer 5 — Film grain + vignette
 *
 *  Mode switcher: "Obsidian Silk" ⇄ "Midnight Wallpaper"
 * ============================================================================
 */

/** <-- GANTI PATH GAMBAR DI SINI. Kosongkan string '' untuk gambar nebula bawaan. */
const CUSTOM_WALLPAPER = ''

/** <-- Kekuatan overlay gelap di atas wallpaper (0–1). Default 0.72 */
const OVERLAY_OPACITY = 0.72

/** Gambar bawaan bila CUSTOM_WALLPAPER kosong (foto nebula, high-contrast). */
const FALLBACK_WALLPAPER =
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1920&q=80'

/** Kunci localStorage untuk menyimpan mode latar pilihan pengguna. */
const MODE_STORAGE_KEY = 'porto-bg-mode'

/* ------------------------------------------------------------------ */
/*  Layer 1 — Base: Deep Obsidian Sapphire                              */
/* ------------------------------------------------------------------ */
function ObsidianBase({ mode }) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* Gradasi dasar — Deep Obsidian Sapphire */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #030712 0%, #050B18 35%, #071124 70%, #030712 100%)',
        }}
      />

      {/* Wallpaper (custom atau bawaan) — mode Midnight Wallpaper */}
      {mode === 'wallpaper' && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${CUSTOM_WALLPAPER || FALLBACK_WALLPAPER})`,
            }}
          />
          {/* Overlay gelap kontras tinggi agar glassmorphism tetap terbaca */}
          <div
            className="absolute inset-0 bg-[#030712]"
            style={{ opacity: OVERLAY_OPACITY }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(3,7,18,0.85) 0%, rgba(3,7,18,0.6) 45%, rgba(3,7,18,0.9) 100%)',
            }}
          />
        </>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Layer 2 — Silky Ambient Light Orbs + Architectural Hairline Grid    */
/* ------------------------------------------------------------------ */
function AmbientOrbsLayer({ mode }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Reduced motion: orbs diam di posisi awal.
  const shift = (value) => (reduced ? '0%' : value)

  // Tiga gumpalan cahaya: Sapphire Blue, Indigo, dan aksen Sunset Amber.
  const orb1X = useTransform(scrollYProgress, [0, 1], ['0%', shift('-10%')])
  const orb1Y = useTransform(scrollYProgress, [0, 1], ['0%', shift('42%')])
  const orb1Scale = useTransform(scrollYProgress, [0, 1], [1, 1.16])

  const orb2X = useTransform(scrollYProgress, [0, 1], ['0%', shift('14%')])
  const orb2Y = useTransform(scrollYProgress, [0, 1], ['0%', shift('-30%')])
  const orb2Scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])

  const orb3X = useTransform(scrollYProgress, [0, 1], ['0%', shift('6%')])
  const orb3Y = useTransform(scrollYProgress, [0, 1], ['0%', shift('54%')])
  const orb3Scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])

  // Di mode wallpaper, ambient diredupkan agar foto tetap dominan.
  const orbOpacity = mode === 'wallpaper' ? 0.28 : 1

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      {/* Sapphire Blue — gumpalan utama kiri atas */}
      <motion.div
        style={{ x: orb1X, y: orb1Y, scale: orb1Scale }}
        className="absolute top-[4%] left-[2%] h-[44vw] w-[44vw] rounded-full blur-[140px] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(circle, #0284C7 0%, rgba(2,132,199,0.30) 42%, transparent 70%)',
            opacity: 0.2 * orbOpacity,
          }}
        />
      </motion.div>

      {/* Indigo — gumpalan kanan atas, memberi kedalaman */}
      <motion.div
        style={{ x: orb2X, y: orb2Y, scale: orb2Scale }}
        className="absolute top-[22%] right-[0%] h-[46vw] w-[46vw] rounded-full blur-[140px] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(circle, #6366F1 0%, rgba(99,102,241,0.28) 42%, transparent 70%)',
            opacity: 0.18 * orbOpacity,
          }}
        />
      </motion.div>

      {/* Sunset Amber — aksen hangat tipis di area bawah */}
      <motion.div
        style={{ x: orb3X, y: orb3Y, scale: orb3Scale }}
        className="absolute top-[64%] left-[16%] h-[36vw] w-[36vw] rounded-full blur-[140px] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(circle, #F59E0B 0%, rgba(245,158,11,0.20) 42%, transparent 70%)',
            opacity: 0.12 * orbOpacity,
          }}
        />
      </motion.div>

      {/* Architectural Hairline Grid — 1px line, memudar elegan ke tepi */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          maskImage:
            'radial-gradient(ellipse at 50% 30%, black 25%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at 50% 30%, black 25%, transparent 80%)',
        }}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Tombol pengalih mode latar (pojok kanan bawah)                    */
/* ------------------------------------------------------------------ */
function BackgroundModeSwitcher({ mode, onToggle }) {
  const isWallpaper = mode === 'wallpaper'

  const label = isWallpaper
    ? 'Beralih ke latar Obsidian Silk'
    : 'Beralih ke latar Midnight Wallpaper'

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="pointer-events-auto fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-[rgba(7,17,36,0.72)] px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-[#94B8E0] uppercase shadow-[0_8px_30px_-8px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors duration-300 hover:border-white/20 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:right-6 sm:bottom-6"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mode}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-1.5"
        >
          {isWallpaper ? (
            <Image size={13} aria-hidden="true" />
          ) : (
            <Sparkles size={13} aria-hidden="true" />
          )}
          {isWallpaper ? 'Wallpaper' : 'Silk'}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

/* ------------------------------------------------------------------ */
/*  Root Background                                                     */
/* ------------------------------------------------------------------ */
export default function BackgroundLayers() {
  const reduced = useReducedMotion()

  // Baca preferensi tersimpan saat inisialisasi (lazy state initializer)
  // agar tidak memicu render tambahan setelah mount.
  const [mode, setMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(MODE_STORAGE_KEY)
      if (saved === 'wallpaper' || saved === 'aurora') return saved
    } catch {
      /* localStorage tidak tersedia (mis. mode privat) — pakai default */
    }
    return 'aurora'
  })

  const toggleMode = () => {
    setMode((prev) => {
      const next = prev === 'aurora' ? 'wallpaper' : 'aurora'
      try {
        window.localStorage.setItem(MODE_STORAGE_KEY, next)
      } catch {
        /* abaikan */
      }
      return next
    })
  }

  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030712]">
        {/* Layer 1 — base obsidian */}
        <ObsidianBase mode={mode} />

        {/* Layer 2 — ambient light orbs + architectural hairline grid */}
        <AmbientOrbsLayer mode={mode} />

        {/* Layer 3 — micro-dust ambient canvas */}
        <div className="absolute inset-0">
          <NightSkyCanvas mode={mode} />
        </div>

        {/* Layer 4 — Subtle Film Grain Overlay (0.025) */}
        <div
          className="absolute inset-0 opacity-[0.025] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Vignette tipis agar konten tetap kontras */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, transparent 45%, rgba(3,7,18,0.7) 100%)',
          }}
        />
      </div>

      {/* Tombol pengalih mode latar — di luar container -z-10 agar tetap dapat diklik */}
      {!reduced && <BackgroundModeSwitcher mode={mode} onToggle={toggleMode} />}
    </>
  )
}
