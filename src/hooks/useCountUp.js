import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * useCountUp — animasi angka naik halus (easeOutExpo).
 *
 * Mengembalikan nilai numerik saat ini. Pada mode reduced-motion, nilai akhir
 * langsung dikembalikan tanpa animasi (lihat nilai balik di bawah), sehingga
 * tidak perlu setState sinkron di dalam effect.
 *
 * @param {number} target     nilai akhir
 * @param {number} duration   durasi animasi dalam ms
 * @param {boolean} active    nonaktifkan animasi (mis. saat belum terlihat)
 */
export function useCountUp(target, duration = 1600, active = true) {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)
  const frameRef = useRef(null)

  useEffect(() => {
    // Pada mode reduced-motion, nilai akhir langsung dipakai (lihat return).
    if (reduced || !active) return undefined
    let start = null

    const tick = (timestamp) => {
      if (start === null) start = timestamp

      const elapsed = timestamp - start
      const progress = Math.min(elapsed / duration, 1)

      // easeOutExpo — cepat di awal, melambat halus di akhir
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)

      setValue(target * eased)

      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }

    frameRef.current = window.requestAnimationFrame(tick)

    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
      }
    }
  }, [target, duration, active, reduced])

  // Dalam mode reduced-motion, tampilkan nilai akhir secara langsung.
  // Belum aktif (belum terlihat di layar) juga tampilkan nilai akhir agar
  // konten tidak pernah salah (mis. "0+").
  if (reduced || !active) return target

  return value
}

export default useCountUp
