import { useEffect, useState } from 'react'

/**
 * Scroll spy — menentukan section yang sedang terlihat di viewport.
 * @param {string[]} sectionIds
 * @param {number} offset offset dalam px sebelum section dianggap aktif
 */
export function useScrollSpy(sectionIds, offset = 140) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    let raf = null

    const compute = () => {
      raf = null
      const scrollY = window.scrollY + offset

      let current = sectionIds[0] ?? ''

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= scrollY) {
          current = id
        }
      }

      // nearing page bottom → aktifkan section terakhir
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      if (atBottom) current = sectionIds[sectionIds.length - 1] ?? current

      setActiveId(current)
    }

    const onScroll = () => {
      if (raf === null) raf = window.requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf !== null) window.cancelAnimationFrame(raf)
    }
  }, [sectionIds, offset])

  return activeId
}

export default useScrollSpy
