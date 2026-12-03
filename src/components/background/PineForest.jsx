import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * PineForest — Layer 4 (terdepan)
 * Siluet pepohonan pinus gelap membingkai sisi kiri/kanan bawah,
 * menyatu mulus ke konten di bawahnya.
 */
export default function PineForest() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['10%', reduced ? '10%' : '-4%'])

  const tree = (x, scale, flip = false) => (
    <g
      transform={`translate(${x} 520) scale(${flip ? -scale : scale} ${scale})`}
    >
      <rect x="-4" y="-90" width="8" height="90" fill="#010B1B" />
      <path
        d="M0,-330 L52,-198 L26,-206 L64,-132 L32,-144 L78,-64 L38,-78 L92,-8 L-92,-8 L-38,-78 L-78,-64 L-32,-144 L-64,-132 L-26,-206 L-52,-198 Z"
        fill="#010B1B"
      />
    </g>
  )

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[42vh] w-full"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="forestFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#010B1B" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#010B1B" stopOpacity="1" />
          </linearGradient>

          <linearGradient id="treeRim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#C1E8FF" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Lapisan hutan jauh (lebih kecil, lebih kabut) */}
        <g opacity="0.5" fill="#03112A">
          <path d="M0,520 L0,300 L40,240 L80,300 L110,260 L150,320 L190,270 L240,330 L290,285 L340,340 L400,300 L460,350 L520,305 L580,355 L650,310 L720,360 L800,320 L880,365 L960,330 L1040,370 L1120,335 L1200,375 L1290,340 L1360,370 L1440,345 L1440,520 Z" />
        </g>

        {/* Sisi kiri */}
        {tree(40, 1.5)}
        {tree(128, 1.1)}
        {tree(210, 0.82)}
        {/* Sisi kanan */}
        {tree(1400, 1.55, true)}
        {tree(1318, 1.15, true)}
        {tree(1242, 0.85, true)}

        {/* Rim light tipis pada pohon utama */}
        <g opacity="0.5">
          <path
            d="M40,190 L92,322 L66,314 L104,408 L72,396 L108,512"
            fill="none"
            stroke="url(#treeRim)"
            strokeWidth="1.3"
          />
          <path
            d="M1400,196 L1348,326 L1374,318 L1336,410 L1368,398 L1332,512"
            fill="none"
            stroke="url(#treeRim)"
            strokeWidth="1.3"
          />
        </g>

        {/* Grounds — menyatu ke konten bawah */}
        <path
          d="M0,470 C180,442 320,486 520,462 C720,438 880,492 1080,464 C1240,442 1350,478 1440,462 L1440,520 L0,520 Z"
          fill="url(#forestFade)"
        />
      </svg>
    </motion.div>
  )
}
