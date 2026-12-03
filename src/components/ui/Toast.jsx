import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

/**
 * Toast — notifikasi sukses berwarna Emerald Mint.
 */
export default function Toast({ show, message, description }) {
  return createPortal(
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 z-[200] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2"
        >
          <div className="glass-strong flex items-start gap-3 rounded-2xl border-mint/35 px-4 py-3.5 shadow-glass-lg">
            <span className="mt-0.5 shrink-0">
              <CheckCircle2
                size={20}
                strokeWidth={2.2}
                className="text-mint"
                aria-hidden="true"
              />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">{message}</p>
              {description && (
                <p className="mt-0.5 font-mono text-[11px] break-all text-mint/80">
                  {description}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
