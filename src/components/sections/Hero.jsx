import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDown,
  FileText,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import { profile } from '../../data/portfolioData'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

/**
 * Hero — Layer parallax, badge status Mint, typing effect, CTA Amber.
 */
export default function Hero({ onOpenCV }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '30%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '45%'])

  /* --------------------------- Typing effect --------------------------- */
  const [typed, setTyped] = useState('')
  const [deleting, setDeleting] = useState(false)
  const roleIndexRef = useRef(0)

  useEffect(() => {
    // Dalam mode reduced-motion, peran ditampilkan statis (lihat roleText).
    if (reduced) return undefined

    const current = profile.roles[roleIndexRef.current]

    // Tekan tahan setelah selesai mengetik, lalu mulai menghapus.
    if (!deleting && typed === current) {
      const hold = setTimeout(() => setDeleting(true), 1900)
      return () => clearTimeout(hold)
    }

    // Ketik / hapus satu karakter. Perpindahan ke peran berikutnya
    // digabung dalam tick yang sama agar tidak ada render tambahan.
    const tick = setTimeout(() => {
      if (deleting && typed === '') {
        roleIndexRef.current = (roleIndexRef.current + 1) % profile.roles.length
        setDeleting(false)
        setTyped('')
        return
      }

      setTyped((t) =>
        deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1),
      )
    }, deleting ? 42 : 78)

    return () => clearTimeout(tick)
  }, [typed, deleting, reduced])

  /* ------------------------------ Scroll cue ---------------------------- */
  const roleText = reduced ? profile.roles[0] : typed

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-24"
    >
      {/* Glow besar yang parallax */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.13),transparent_62%)] blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-app relative z-10"
      >
        <div className="mx-auto max-w-4xl text-center lg:text-left">
          {/* Badge status */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex justify-center lg:justify-start"
          >
            <Badge
              accent="mint"
              dot
              className="px-4 py-1.5 text-[11.5px] shadow-[0_0_30px_-6px_rgba(52,211,153,0.5)]"
            >
              {profile.availability.status}
            </Badge>
          </motion.div>

          {/* Nama */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[2.6rem] leading-[1.06] font-extrabold tracking-tight sm:text-6xl lg:text-[4.4rem]"
          >
            <span className="text-gradient-aurora">Halo, saya </span>
            <span className="relative inline-block">
              <span className="text-gradient-aurora">{profile.name}</span>
              {/* Garis bawah bercahaya Cyan */}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-cyan-gradient"
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          {/* Peran dengan typing effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 flex items-center justify-center gap-3 lg:justify-start"
          >
            <Sparkles size={18} className="shrink-0 text-amber" aria-hidden="true" />
            <span className="font-mono text-base tracking-tight text-haze sm:text-lg">
              <span className="text-cyan-light">{roleText}</span>
              {!reduced && (
                <span
                  className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] animate-blink bg-cyan"
                  aria-hidden="true"
                />
              )}
            </span>
          </motion.div>

          {/* Ringkasan */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62 }}
            className="mx-auto mt-7 max-w-2xl text-[15px] leading-relaxed text-body/85 sm:text-[16.5px] lg:mx-0"
          >
            {profile.summary}
          </motion.p>

          {/* Lokasi */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#94B8E0] sm:text-xs lg:justify-start"
          >
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="shrink-0 text-cyan" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="hidden text-[#6E93BE] sm:inline" aria-hidden="true">
              ·
            </span>
            <span>{profile.availability.detail}</span>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
          >
            <Button
              variant="primary"
              size="lg"
              shimmer
              icon={MessageCircle}
              onClick={() =>
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Hubungi Saya
            </Button>

            <Button
              variant="glass"
              size="lg"
              icon={FileText}
              onClick={onOpenCV}
            >
              Lihat CV
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.25 }}
        style={{ opacity: contentOpacity }}
        className="group absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-label="Gulir ke bawah"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] text-haze/70 uppercase transition-colors group-hover:text-cyan-light">
          Scroll
        </span>
        <span className="relative grid h-9 w-9 place-items-center rounded-full border border-[rgba(193,232,255,0.2)] bg-white/[0.03] text-haze transition-colors group-hover:border-cyan/50 group-hover:text-cyan-light">
          <motion.span
            animate={reduced ? {} : { y: [0, 4, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </span>
      </motion.button>
    </section>
  )
}
