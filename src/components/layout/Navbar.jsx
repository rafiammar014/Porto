import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, Search, X } from 'lucide-react'
import { navLinks, profile } from '../../data/portfolioData'
import Button from '../ui/Button'

/**
 * Navbar — Floating glass pill, sticky, dengan scroll-spy indicator.
 */
export default function Navbar({ activeId, onOpenCV }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Tutup menu mobile saat pilih link
  const handleNav = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:pt-5"
    >
      <nav
        className={[
          'mx-auto flex max-w-5xl items-center justify-between gap-4',
          'rounded-full px-3 py-2.5 transition-all duration-500 sm:px-4',
          scrolled
            ? 'glass-strong shadow-glass-lg'
            : 'border border-transparent bg-transparent',
        ].join(' ')}
      >
        {/* Logo / Inisial */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex shrink-0 items-center gap-2.5 pl-1.5"
          aria-label="Kembali ke beranda"
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-amber-gradient font-display text-sm font-extrabold text-[#1B1003] shadow-amber transition-transform duration-300 group-hover:scale-105">
            {profile.initials}
          </span>
          <span className="hidden font-display text-[15px] font-bold tracking-tight text-ink sm:block">
            {profile.name.split(' ')[0]}
            <span className="text-cyan">.</span>
          </span>
        </button>

        {/* Navigasi desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={[
                    'relative rounded-full px-4 py-2 font-medium transition-colors duration-300',
                    isActive ? 'text-cyan-light' : 'text-body/75 hover:text-ink',
                  ].join(' ')}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-cyan/35 bg-cyan/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 text-sm">{link.label}</span>
                </button>
              </li>
            )
          })}
        </ul>

        {/* Aksi kanan */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Shortcut Command Palette */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('porto:command'))}
            aria-label="Buka Command Palette"
            title="Command Palette (Ctrl+K)"
            className="hidden items-center gap-2 rounded-full border border-white/[0.10] bg-white/[0.03] px-3 py-2 text-haze transition-colors duration-300 hover:border-white/20 hover:text-ink md:flex"
          >
            <Search size={14} aria-hidden="true" />
            <span className="font-mono text-[11px]">Cari</span>
            <kbd className="rounded border border-white/[0.12] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[9.5px] tracking-wide">
              ⌘K
            </kbd>
          </button>

          <Button
            variant="glass"
            size="sm"
            icon={FileText}
            onClick={onOpenCV}
            className="hidden sm:inline-flex"
          >
            Pratinjau CV
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.12] bg-white/[0.04] text-haze transition-colors hover:border-cyan/50 hover:text-cyan-light md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-5xl md:hidden"
          >
            <div className="glass-strong overflow-hidden rounded-3xl p-2 shadow-glass-lg">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNav(link.id)}
                      className={[
                        'w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors',
                        activeId === link.id
                          ? 'bg-cyan/10 text-cyan-light'
                          : 'text-body/80 hover:bg-white/[0.05] hover:text-ink',
                      ].join(' ')}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="p-2 pt-1 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    window.dispatchEvent(new Event('porto:command'))
                  }}
                  className="flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-left text-sm font-medium text-body/80 transition-colors hover:bg-white/[0.05] hover:text-ink"
                >
                  <Search size={15} aria-hidden="true" />
                  Cari & navigasi cepat
                  <kbd className="ml-auto rounded border border-white/[0.12] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[9.5px] tracking-wide">
                    ⌘K
                  </kbd>
                </button>
              </div>

              <div className="p-2 pt-1 sm:hidden">
                <Button
                  variant="primary"
                  size="sm"
                  icon={FileText}
                  onClick={() => {
                    setMenuOpen(false)
                    onOpenCV()
                  }}
                  className="w-full"
                >
                  Pratinjau CV
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
