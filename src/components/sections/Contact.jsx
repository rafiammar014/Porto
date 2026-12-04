import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Send,
} from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon } from '../ui/BrandIcons'
import { profile } from '../../data/portfolioData'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import GlassCard from '../ui/GlassCard'
import SectionHeading from '../ui/SectionHeading'
import Toast from '../ui/Toast'
import ContactMessageModal from '../modals/ContactMessageModal'

const socials = [
  {
    id: 'github',
    label: 'GitHub',
    href: profile.socials.github,
    icon: GithubIcon,
    accent: 'cyan',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: profile.socials.linkedin,
    icon: LinkedinIcon,
    accent: 'violet',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: profile.socials.instagram,
    icon: InstagramIcon,
    accent: 'amber',
  },
]

const ACCENT_TEXT = {
  cyan: 'text-cyan hover:border-cyan/50 hover:bg-cyan/10',
  violet: 'text-[#B7BCFF] hover:border-violet/50 hover:bg-violet/10',
  amber: 'text-amber-light hover:border-amber/50 hover:bg-amber/10',
}

export default function Contact() {
  const { copied, copy } = useCopyToClipboard()
  const [toast, setToast] = useState(false)
  const [messageOpen, setMessageOpen] = useState(false)

  const handleCopy = async () => {
    const ok = await copy(profile.email)
    if (ok) {
      setToast(true)
      window.setTimeout(() => setToast(false), 2200)
    }
  }

  // Alternatif cepat: buka langsung di Gmail web (tanpa mailto:).
  const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(
    `Halo ${profile.name}`,
  )}`

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-app">
        <SectionHeading
          eyebrow="Kontak"
          title="Mari membangun sesuatu bersama"
          subtitle="Punya ide produk, butuh bantuan teknis, atau sekadar ingin berdiskusi? Silakan hubungi saya."
          align="center"
          accent="amber"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 max-w-3xl"
        >
          <GlassCard className="p-7 sm:p-10" variant="strong">
            {/* Badge status */}
            <div className="flex justify-center">
              <Badge accent="mint" dot>
                {profile.availability.detail}
              </Badge>
            </div>

            {/* Email + copy */}
            <div className="mt-7 text-center">
              <p className="font-mono text-[11px] tracking-[0.16em] text-haze uppercase">
                Email
              </p>

              <a
                href={gmailUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-2.5 inline-block break-all font-display text-xl font-bold text-ink transition-colors duration-300 hover:text-cyan-light sm:text-2xl"
              >
                {profile.email}
              </a>

              <div className="mt-5 flex justify-center">
                <Button
                  variant={copied ? 'glass' : 'primary'}
                  size="sm"
                  icon={copied ? Check : Copy}
                  onClick={handleCopy}
                  shimmer={!copied}
                  className={copied ? 'border-mint/45 text-mint' : ''}
                >
                  {copied ? 'Tersalin!' : 'Salin Email'}
                </Button>
              </div>
            </div>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(193,232,255,0.16)] to-transparent" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-steel uppercase">
                atau
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(193,232,255,0.16)] to-transparent" />
            </div>

            {/* CTA utama — membuka modal form, bukan mailto: langsung */}
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button
                variant="primary"
                size="lg"
                shimmer
                icon={Send}
                onClick={() => setMessageOpen(true)}
              >
                Kirim Pesan
              </Button>

              <Button
                variant="glass"
                size="lg"
                icon={ExternalLink}
                as="a"
                href={gmailUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                Buka di Gmail Web
              </Button>
            </div>

            {/* Lokasi */}
            <p className="mt-6 flex items-center justify-center gap-2 font-mono text-[11.5px] text-haze">
              <MapPin size={13} className="text-cyan" aria-hidden="true" />
              {profile.location}
            </p>

            {/* Social */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={[
                      'group inline-flex items-center gap-2 rounded-full border border-[rgba(193,232,255,0.16)]',
                      'bg-white/[0.03] px-4 py-2.5 text-sm font-medium transition-all duration-300',
                      ACCENT_TEXT[s.accent],
                    ].join(' ')}
                  >
                    <Icon size={16} strokeWidth={2.1} />
                    {s.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </a>
                )
              })}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <Toast
        show={toast}
        message="Email berhasil disalin!"
        description={profile.email}
      />

      <ContactMessageModal
        open={messageOpen}
        onClose={() => setMessageOpen(false)}
      />
    </section>
  )
}
