import { ArrowUp, Heart, Mail } from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon } from '../ui/BrandIcons'
import { navLinks, profile } from '../../data/portfolioData'

// Hitung sekali per pemuatan halaman (di luar render) agar hasil render
// tetap deterministik.
const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const socials = [
    { label: 'GitHub', href: profile.socials.github, icon: GithubIcon },
    { label: 'LinkedIn', href: profile.socials.linkedin, icon: LinkedinIcon },
    { label: 'Instagram', href: profile.socials.instagram, icon: InstagramIcon },
    {
      label: 'Email',
      href: `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`,
      icon: Mail,
    },
  ]

  return (
    <footer className="relative border-t border-white/[0.08] pt-12 pb-8">
      <div className="container-app">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-amber-gradient font-display text-sm font-extrabold text-[#1B1003]">
                {profile.initials}
              </span>
              <span className="font-display text-[15px] font-bold tracking-tight text-ink">
                {profile.name}
              </span>
            </div>
            <p className="mt-4 text-[13.5px] leading-relaxed text-body/70">
              {profile.tagline}
            </p>
            <p className="mt-3 font-mono text-[11px] tracking-wide text-haze">
              {profile.location}
            </p>
          </div>

          {/* Navigasi */}
          <nav aria-label="Navigasi footer">
            <h3 className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-cyan-light uppercase">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-[13.5px] text-body/70 transition-colors duration-300 hover:text-cyan-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h3 className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-cyan-light uppercase">
              Terhubung
            </h3>
            <ul className="mt-4 flex gap-2.5">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={s.label}
                      title={s.label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.10] bg-white/[0.03] text-haze transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-cyan-light"
                    >
                      <Icon size={16} strokeWidth={2.1} />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
          <p className="font-mono text-[11px] text-steel">
            © {CURRENT_YEAR} {profile.name}. Seluruh hak cipta dilindungi.
          </p>

          <div className="flex items-center gap-4">
            <p className="flex items-center gap-1.5 font-mono text-[11px] text-steel">
              Dibangun dengan <Heart size={12} className="text-amber" /> di Yogyakarta
            </p>
            <button
              type="button"
              onClick={() => scrollTo('home')}
              aria-label="Kembali ke atas"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.10] bg-white/[0.03] text-haze transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-cyan-light"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
