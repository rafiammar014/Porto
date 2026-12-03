import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * MountainSilhouette — Layer 3 (menengah)
 * Pegunungan berkabut dengan tepi cahaya (rim light) Cyan tipis.
 */
export default function MountainSilhouette() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '18%'])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.55])

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[58vh] w-full"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          {/* Rim light di puncak */}
          <linearGradient id="rimLight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.05" />
            <stop offset="45%" stopColor="#C1E8FF" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#818CF8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="farMountain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A1B3D" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#052659" stopOpacity="0.7" />
          </linearGradient>

          <linearGradient id="nearMountain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#041634" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#021024" stopOpacity="0.95" />
          </linearGradient>

          <filter id="softBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="9" />
          </filter>

          <filter id="glowSoft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Far range — lebih kabut */}
        <g filter="url(#softBlur)" opacity="0.7">
          <path
            fill="url(#farMountain)"
            d="M0,330 L120,238 L215,296 L330,176 L455,290 L560,222 L690,320 L820,214 L960,308 L1080,236 L1200,318 L1330,244 L1440,300 L1440,520 L0,520 Z"
          />
        </g>

        {/* Rim light far range */}
        <path
          fill="none"
          stroke="url(#rimLight)"
          strokeWidth="1.4"
          opacity="0.55"
          d="M0,330 L120,238 L215,296 L330,176 L455,290 L560,222 L690,320 L820,214 L960,308 L1080,236 L1200,318 L1330,244 L1440,300"
        />

        {/* Kabut di kaki gunung */}
        <ellipse
          cx="300"
          cy="400"
          rx="420"
          ry="72"
          fill="#5483B3"
          opacity="0.13"
          filter="url(#softBlur)"
        />
        <ellipse
          cx="1120"
          cy="430"
          rx="380"
          ry="62"
          fill="#818CF8"
          opacity="0.1"
          filter="url(#softBlur)"
        />

        {/* Near range */}
        <path
          fill="url(#nearMountain)"
          d="M0,412 L96,342 L196,394 L300,300 L420,392 L530,330 L650,404 L780,318 L900,400 L1010,348 L1140,408 L1270,340 L1380,396 L1440,362 L1440,520 L0,520 Z"
        />

        {/* Rim light near range — lebih tegas, sedikit cyan */}
        <path
          fill="none"
          stroke="url(#rimLight)"
          strokeWidth="1.7"
          opacity="0.8"
          filter="url(#glowSoft)"
          d="M0,412 L96,342 L196,394 L300,300 L420,392 L530,330 L650,404 L780,318 L900,400 L1010,348 L1140,408 L1270,340 L1380,396 L1440,362"
        />
      </svg>
    </motion.div>
  )
}
