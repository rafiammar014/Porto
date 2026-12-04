import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * NightSkyCanvas — micro-dust ambient particles.
 *
 * Partikel kecil yang bergerak sangat lambat, tersebar merata di seluruh layar.
 * Diganti dari jaring bintang/constellation yang ramai menjadi debu ambient
 * halus agar tampilan tetap elegan dan tenang ala editorial dark.
 *
 * - 60fps (requestAnimationFrame) dengan delta-time aware
 * - Menghormati prefers-reduced-motion (render satu frame statis)
 */
export default function NightSkyCanvas({ mode = 'aurora' }) {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()
  const modeRef = useRef(mode)

  // Simpan mode saat ini di ref agar callback canvas tidak perlu di-rebind.
  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let dpr = 1
    let animationId = null
    let lastTime = 0

    /** @type {{x:number,y:number,r:number,vx:number,vy:number,alpha:number,phase:number}[]} */
    let dust = []

    const DUST_COUNT = () =>
      Math.min(150, Math.max(45, Math.round((width * height) / 16000)))

    const makeDust = () => {
      dust = []
      const count = DUST_COUNT()
      for (let i = 0; i < count; i += 1) {
        // Posisi acak, ukuran sangat kecil (0.4–1.3px).
        dust.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 0.9 + 0.4,
          // Kecepatan sangat lambat: 0.05–0.18 px/frame.
          vx: (Math.random() - 0.5) * 0.14,
          vy: -(Math.random() * 0.1 + 0.05),
          alpha: 0,
          // Alpha dasar acak supaya tidak semua partikel sama terang.
          base: Math.random() * 0.28 + 0.06,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      makeDust()
    }

    const drawDust = (delta) => {
      // Mode wallpaper: debu diredupkan agar foto tetap dominan.
      const modeFactor = modeRef.current === 'wallpaper' ? 0.35 : 1

      for (const d of dust) {
        d.phase += 0.006 * delta
        d.x += d.vx * delta
        d.y += d.vy * delta

        // Bungkus di tepi layar ( seamless, tanpa "pop")
        if (d.x < -10) d.x = width + 10
        if (d.x > width + 10) d.x = -10
        if (d.y < -10) d.y = height + 10
        if (d.y > height + 10) d.y = -10

        // Denyut halus: alpha menyatu ke nilai dasar.
        const target = (d.base + Math.sin(d.phase) * 0.06) * modeFactor
        d.alpha += (target - d.alpha) * 0.04

        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(203, 213, 225, ${Math.max(0, d.alpha)})`
        ctx.fill()
      }
    }

    const frame = (timestamp) => {
      // Delta time dibatasi agar partikel tidak melompat setelah tab tidak aktif.
      const delta = lastTime ? Math.min((timestamp - lastTime) / 16.67, 2) : 1
      lastTime = timestamp

      ctx.clearRect(0, 0, width, height)
      drawDust(delta)

      animationId = window.requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)

    if (reduced) {
      // Render satu frame statis — debu tetap terlihat namun tidak bergerak.
      ctx.clearRect(0, 0, width, height)
      for (const d of dust) d.alpha = d.base
      drawDust(0)
    } else {
      animationId = window.requestAnimationFrame(frame)
    }

    return () => {
      window.removeEventListener('resize', resize)
      if (animationId !== null) window.cancelAnimationFrame(animationId)
    }
  }, [reduced])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
