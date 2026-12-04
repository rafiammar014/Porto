import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { useCountUp } from '../../hooks/useCountUp'

/**
 * CountUpValue — menampilkan angka statistik yang menghitung naik.
 *
 * Menerima nilai berbentuk string seperti '68+' atau '15+' dan memisahkannya
 * menjadi bagian numerik (yang dianimasikan) serta prefix/suffix statis.
 *
 * Animasi baru mulai ketika elemen terlihat di layar, sehingga angka tidak
 * sudah selesai menghitung sebelum pengunjung sampai ke bagian ini.
 *
 * @param {object} props
 * @param {string} props.value  nilai statis, mis. '68+'
 */
export default function CountUpValue({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  const raw = String(value ?? '')

  // Pisahkan prefix, angka, dan suffix (mis. '~68+' → '~', '68', '+')
  const match = raw.match(/^([^\d]*)([\d.]+)(.*)$/)

  const prefix = match?.[1] ?? ''
  const numeric = match ? Number.parseFloat(match[2]) : 0
  const suffix = match?.[3] ?? ''

  const animated = useCountUp(numeric, 1600, inView)

  return (
    <span ref={ref}>
      {prefix}
      {Math.round(animated)}
      {suffix}
    </span>
  )
}
