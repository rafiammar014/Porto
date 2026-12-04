import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, ExternalLink, Mail, Send, X } from 'lucide-react'
import { profile } from '../../data/portfolioData'
import Button from '../ui/Button'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'

/**
 * ContactMessageModal — form ringkas "Kirim Pesan" plus alternatif cepat
 * agar tidak langsung membuka mailto: (yang memicu popup Outlook di desktop).
 */
export default function ContactMessageModal({ open, onClose }) {
  const { copy } = useCopyToClipboard()

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [draftCopied, setDraftCopied] = useState(false)

  // Tutup dengan ESC + kunci scroll body saat terbuka.
  useEffect(() => {
    if (!open) return undefined

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', onKey)

    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const subject = form.name
    ? `Pesan dari ${form.name} — Ingin berdiskusi`
    : 'Halo Rafi Ammar'

  const body = form.message
    ? `Halo Rafi,\n\n${form.message}\n\nDari: ${form.name || '—'} (${form.email || '—'})`
    : `Halo Rafi Ammar,\n\nSaya ingin berdiskusi tentang ...`

  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`

  const handleCopyDraft = async () => {
    const ok = await copy(body)
    if (ok) {
      setDraftCopied(true)
      window.setTimeout(() => setDraftCopied(false), 2200)
    }
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:p-6 md:items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-abyss/85 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative my-auto w-full max-w-lg glass-strong rounded-3xl shadow-glass-lg"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-6 border-b border-white/[0.08] px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <h3 id="contact-modal-title" className="text-xl font-bold sm:text-2xl">
                  Kirim Pesan
                </h3>
                <p className="mt-1.5 text-sm text-haze">
                  Sampaikan ide atau pertanyaan Anda. Draft bisa dibuka di Gmail
                  web atau disalin.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal"
                className="group relative z-10 shrink-0 rounded-full border border-white/[0.12] bg-white/[0.04] p-2.5 text-haze transition-colors hover:border-white/25 hover:text-ink"
              >
                <X size={18} strokeWidth={2.2} />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[min(80vh,720px)] overflow-y-auto px-6 py-6 sm:px-8">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  window.open(gmailUrl, '_blank', 'noopener,noreferrer')
                }}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="msg-name"
                    className="font-mono text-[11px] tracking-[0.14em] text-haze uppercase"
                  >
                    Nama
                  </label>
                  <input
                    id="msg-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Nama Anda"
                    className="mt-1.5 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-ink placeholder:text-[rgba(148,184,224,0.45)] transition-colors focus:border-cyan/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="msg-email"
                    className="font-mono text-[11px] tracking-[0.14em] text-haze uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="msg-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    placeholder="email@anda.com"
                    className="mt-1.5 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-ink placeholder:text-[rgba(148,184,224,0.45)] transition-colors focus:border-cyan/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="msg-body"
                    className="font-mono text-[11px] tracking-[0.14em] text-haze uppercase"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="msg-body"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="Ceritakan ide, proyek, atau pertanyaan Anda..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-[rgba(148,184,224,0.45)] transition-colors focus:border-cyan/40 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    icon={Send}
                    shimmer
                    className="w-full sm:w-auto"
                  >
                    Buka di Gmail Web
                  </Button>

                  <Button
                    type="button"
                    variant="glass"
                    size="md"
                    icon={draftCopied ? Check : Copy}
                    onClick={handleCopyDraft}
                    className={[
                      'w-full sm:w-auto',
                      draftCopied && 'border-mint/45 text-mint',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {draftCopied ? 'Draf Tersalin' : 'Salin Draf'}
                  </Button>
                </div>

                {/* Alternatif cepat */}
                <div className="flex items-center gap-3 pt-3">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
                  <span className="font-mono text-[10px] tracking-[0.2em] text-steel uppercase">
                    Atau
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
                </div>

                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-center gap-2 rounded-full border border-white/[0.10] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-haze transition-colors hover:border-cyan/40 hover:text-cyan-light"
                >
                  <Mail size={16} aria-hidden="true" />
                  {profile.email}
                  <ExternalLink size={13} className="opacity-60" aria-hidden="true" />
                </a>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
