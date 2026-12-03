import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * NightSkyCanvas — Layer 2 (HTML5 Canvas)
 *  - Bintang berkelip lembut
 *  - Sesekali bintang jatuh (shooting star)
 *  - Partikel kunang-kunang kecil warna Sunset Amber (#F59E0B)
 *
 * Di-render sekali pada elemen canvas fixed; parallax offset via prop.
 */
export default function NightSkyCanvas() {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let dpr = 1
    let animationId = null

    /** @type {{x:number,y:number,r:number,base:number,alpha:number,speed:number,twinkle:number}[]} */
    let stars = []
    /** @type {{x:number,y:number,vx:number,vy:number,life:number,maxLife:number,len:number}[]} */
    let shootingStars = []
    /** @type {{x:number,y:number,r:number,vx:number,vy:number,phase:number,hue:string,alpha:number}[]} */
    let fireflies = []

    const STAR_COUNT = () =>
      Math.min(260, Math.round((width * height) / 9000))

    const makeStars = () => {
      stars = []
      const count = STAR_COUNT()
      for (let i = 0; i < count; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.25 + 0.25,
          base: Math.random() * 0.55 + 0.2,
          alpha: 0,
          speed: Math.random() * 0.0011 + 0.0004,
          twinkle: Math.random() * Math.PI * 2,
        })
      }
    }

    const makeFireflies = () => {
      const count = Math.max(8, Math.round(width / 160))
      fireflies = []
      for (let i = 0; i < count; i += 1) {
        fireflies.push({
          x: Math.random() * width,
          y: height * (0.35 + Math.random() * 0.6),
          r: Math.random() * 1.9 + 1.1,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.12,
          phase: Math.random() * Math.PI * 2,
          hue: Math.random() > 0.35 ? '#F59E0B' : '#FB923C',
          alpha: 0,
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
      makeStars()
      makeFireflies()
    }

    const spawnShootingStar = () => {
      if (shootingStars.length > 2) return
      const fromLeft = Math.random() > 0.4
      shootingStars.push({
        x: fromLeft ? Math.random() * width * 0.5 : width + 30,
        y: Math.random() * height * 0.42,
        vx: fromLeft ? 4.2 + Math.random() * 2 : -(4.2 + Math.random() * 2),
        vy: 1.7 + Math.random() * 1.1,
        life: 0,
        maxLife: 68 + Math.random() * 34,
        len: 120 + Math.random() * 90,
      })
    }

    const drawStars = () => {
      for (const s of stars) {
        s.twinkle += s.speed * 16
        const target = s.base + Math.sin(s.twinkle) * 0.35
        s.alpha += (target - s.alpha) * 0.08

        //sedikit berkilau
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(193, 232, 255, ${Math.max(0, s.alpha)})`
        ctx.fill()

        if (s.r > 1.05) {
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * 3.4, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(56, 189, 248, ${Math.max(0, s.alpha * 0.1)})`
          ctx.fill()
        }
      }
    }

    const drawShootingStars = () => {
      for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
        const m = shootingStars[i]
        m.life += 1
        m.x += m.vx
        m.y += m.vy

        const fade =
          m.life < 12
            ? m.life / 12
            : m.life > m.maxLife - 16
              ? (m.maxLife - m.life) / 16
              : 1

        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * m.len * 0.14, m.y - m.vy * m.len * 0.14)
        grad.addColorStop(0, `rgba(193, 232, 255, ${Math.max(0, fade * 0.9)})`)
        grad.addColorStop(0.4, `rgba(56, 189, 248, ${Math.max(0, fade * 0.35)})`)
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)')

        ctx.strokeStyle = grad
        ctx.lineWidth = 1.6
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(m.x - m.vx * m.len * 0.14, m.y - m.vy * m.len * 0.14)
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(m.x, m.y, 1.6, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, fade)})`
        ctx.fill()

        if (m.life > m.maxLife) shootingStars.splice(i, 1)
      }
    }

    const drawFireflies = () => {
      for (const f of fireflies) {
        f.phase += 0.016
        f.x += f.vx + Math.sin(f.phase) * 0.22
        f.y += f.vy + Math.cos(f.phase * 0.7) * 0.16

        // bungkus di tepi
        if (f.x < -20) f.x = width + 20
        if (f.x > width + 20) f.x = -20
        if (f.y < -20) f.y = height + 20
        if (f.y > height + 20) f.y = -20

        const target = 0.32 + Math.sin(f.phase * 1.6) * 0.3
        f.alpha += (Math.max(0, target) - f.alpha) * 0.05

        // glow
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 7)
        g.addColorStop(0, `rgba(251, 146, 60, ${Math.max(0, f.alpha * 0.5)})`)
        g.addColorStop(0.35, `rgba(245, 158, 11, ${Math.max(0, f.alpha * 0.16)})`)
        g.addColorStop(1, 'rgba(245, 158, 11, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r * 7, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(253, 230, 138, ${Math.max(0, f.alpha)})`
        ctx.fill()
      }
    }

    const frame = () => {
      ctx.clearRect(0, 0, width, height)

      drawStars()
      drawShootingStars()
      drawFireflies()

      animationId = window.requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)

    if (reduced) {
      // Render satu frame statis
      ctx.clearRect(0, 0, width, height)
      drawStars()
      drawFireflies()
    } else {
      animationId = window.requestAnimationFrame(frame)
    }

    // Interval shooting star
    const starTimer = reduced ? null : window.setInterval(spawnShootingStar, 4200)

    return () => {
      window.removeEventListener('resize', resize)
      if (animationId !== null) window.cancelAnimationFrame(animationId)
      if (starTimer !== null) window.clearInterval(starTimer)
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
