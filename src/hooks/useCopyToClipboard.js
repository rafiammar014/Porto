import { useCallback, useRef, useState } from 'react'

/**
 * Menyalin teks ke clipboard dengan fallback untuk browser non-secure context.
 */
export function useCopyToClipboard(resetDelay = 2200) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(null)

  const copy = useCallback(
    async (text) => {
      let ok = false

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text)
          ok = true
        } else {
          const ta = document.createElement('textarea')
          ta.value = text
          ta.setAttribute('readonly', '')
          ta.style.position = 'fixed'
          ta.style.opacity = '0'
          document.body.appendChild(ta)
          ta.select()
          ok = document.execCommand('copy')
          document.body.removeChild(ta)
        }
      } catch {
        ok = false
      }

      if (ok) {
        setCopied(true)
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(() => setCopied(false), resetDelay)
      }

      return ok
    },
    [resetDelay],
  )

  return { copied, copy }
}

export default useCopyToClipboard
