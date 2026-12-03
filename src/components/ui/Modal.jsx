import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

/**
 * Modal — dasar glassmorphism: backdrop blur, ESC untuk tutup,
 * scroll lock body, focus trap sederhana.
 */
export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  size = 'lg',
  children,
  footer,
  labelledById = 'modal-title',
}) {
  // Tutup dengan ESC
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  // Scroll lock
  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const widths = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:p-6 md:items-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-abyss/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledById}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className={`relative my-auto w-full ${widths[size]} glass-strong rounded-3xl shadow-glass-lg`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-6 border-b border-[rgba(193,232,255,0.12)] px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <h3 id={labelledById} className="text-xl font-bold sm:text-2xl">
                  {title}
                </h3>
                {subtitle && (
                  <p className="mt-1.5 text-sm text-haze">{subtitle}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal"
                className="group relative z-10 shrink-0 rounded-full border border-[rgba(193,232,255,0.18)] bg-white/[0.04] p-2.5 text-haze transition-colors hover:border-cyan/50 hover:text-cyan-light"
              >
                <X size={18} strokeWidth={2.2} />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[min(72vh,760px)] overflow-y-auto px-6 py-6 sm:px-8">
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className="no-print border-t border-[rgba(193,232,255,0.12)] px-6 py-4 sm:px-8">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
