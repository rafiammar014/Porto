import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Copy,
  FileText,
  Filter,
  Mail,
  Search,
  CornerDownLeft,
} from 'lucide-react'
import { navLinks, profile, projectCategories } from '../../data/portfolioData'

/**
 * CommandPalette — navigasi cepat dengan Ctrl+K / ⌘K.
 *
 * Perintah yang tersedia:
 *  - Lompat ke setiap section halaman
 *  - Filter proyek per kategori
 *  - Salin alamat email
 *  - Buka pratinjau CV
 *
 * Dipakai lewat custom event window: `porto:command` agar bisa dipicu dari
 * Navbar maupun keyboard tanpa perlu lift state ke App.
 */
export default function CommandPalette({ onOpenCV, onFilterProject }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  // --- Buka/tutup ---
  const setOpenState = (next) => {
    setOpen(next)
    if (next) {
      setQuery('')
      setActiveIndex(0)
      // Fokuskan input setelah modal selesai mount.
      window.setTimeout(() => inputRef.current?.focus(), 40)
    }
  }

  // Global listener: Ctrl+K / ⌘K, dan event custom dari Navbar.
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpenState(!open)
      }
    }

    const onCustom = () => setOpenState(true)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('porto:command', onCustom)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('porto:command', onCustom)
    }
  }, [open])

  // Kunci scroll body saat terbuka.
  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  // --- Daftar perintah ---
  const commands = useMemo(() => {
    const list = []

    for (const link of navLinks) {
      list.push({
        id: `nav-${link.id}`,
        group: 'Navigasi',
        label: link.label,
        hint: 'Ke section',
        icon: ArrowUpRight,
        run: () => {
          document
            .getElementById(link.id)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        },
      })
    }

    for (const cat of projectCategories) {
      if (cat.id === 'all') continue
      list.push({
        id: `filter-${cat.id}`,
        group: 'Filter Proyek',
        label: cat.label,
        hint: 'Tampilkan proyek',
        icon: Filter,
        run: () => {
          onFilterProject?.(cat.id)
          document
            .getElementById('projects')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        },
      })
    }

    list.push({
      id: 'copy-email',
      group: 'Aksi',
      label: 'Salin Email',
      hint: profile.email,
      icon: Copy,
      run: () => {
        navigator.clipboard
          ?.writeText(profile.email)
          .catch(() => {
            /* abaikan bila clipboard tidak tersedia */
          })
      },
    })

    list.push({
      id: 'open-cv',
      group: 'Aksi',
      label: 'Buka Pratinjau CV',
      hint: 'Cetak / simpan PDF',
      icon: FileText,
      run: () => onOpenCV?.(),
    })

    list.push({
      id: 'open-mail',
      group: 'Aksi',
      label: 'Buka di Gmail Web',
      hint: profile.email,
      icon: Mail,
      run: () => {
        window.open(
          `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`,
          '_blank',
          'noopener,noreferrer',
        )
      },
    })

    return list
  }, [onFilterProject, onOpenCV])

  // --- Filter berdasarkan query ---
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint ?? '').toLowerCase().includes(q),
    )
  }, [commands, query])

  // Jaga index tetap berada di dalam daftar hasil (aman saat daftar menyempit).
  const safeIndex = filtered.length
    ? Math.min(activeIndex, filtered.length - 1)
    : 0

  // Scroll item aktif ke dalam viewport.
  useEffect(() => {
    if (!open) return
    const items = listRef.current?.querySelectorAll('[role="option"]')
    items?.[safeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [safeIndex, open])

  const execute = (cmd) => {
    if (!cmd) return
    cmd.run()
    setOpenState(false)
  }

  // --- Navigasi keyboard ---
  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      setOpenState(false)
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      return
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
      )
      return
    }

    if (e.key === 'Enter') {
      e.preventDefault()
      execute(filtered[safeIndex])
    }
  }

  // Kelompokkan hasil berdasarkan group.
  const groups = useMemo(() => {
    const map = new Map()
    for (const cmd of filtered) {
      if (!map.has(cmd.group)) map.set(cmd.group, [])
      map.get(cmd.group).push(cmd)
    }
    return [...map.entries()]
  }, [filtered])

  let flatIndex = -1

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[120] flex items-start justify-center p-4 pt-[12vh] sm:p-6 sm:pt-[14vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenState(false)}
            className="fixed inset-0 bg-abyss/85 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl overflow-hidden glass-strong rounded-2xl shadow-glass-lg"
            onKeyDown={onKeyDown}
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-5">
              <Search
                size={17}
                className="shrink-0 text-[#94B8E0]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  // Reset highlight saat query berubah.
                  setActiveIndex(0)
                }}
                placeholder="Cari section, filter proyek, atau aksi…"
                aria-label="Cari perintah"
                className="w-full bg-transparent py-4 text-[15px] text-ink placeholder:text-[rgba(148,184,224,0.5)] focus:outline-none"
              />
              <kbd className="hidden shrink-0 rounded-md border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-haze sm:block">
                ESC
              </kbd>
            </div>

            {/* Hasil */}
            <div
              ref={listRef}
              className="max-h-[min(52vh,420px)] overflow-y-auto p-2"
              role="listbox"
              aria-label="Daftar perintah"
            >
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-haze">
                  Tidak ada perintah yang cocok.
                </p>
              ) : (
                groups.map(([group, items]) => (
                  <div key={group} className="mb-1">
                    <p className="px-3 pt-2 pb-1.5 font-mono text-[10px] tracking-[0.16em] text-steel uppercase">
                      {group}
                    </p>
                    {items.map((cmd) => {
                      flatIndex += 1
                      const index = flatIndex
                      const Icon = cmd.icon
                      const isActive = index === safeIndex

                      return (
                        <button
                          key={cmd.id}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => execute(cmd)}
                          className={[
                            'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150',
                            isActive
                              ? 'bg-white/[0.07] text-ink'
                              : 'text-body/80 hover:bg-white/[0.04]',
                          ].join(' ')}
                        >
                          <span
                            className={[
                              'grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition-colors',
                              isActive
                                ? 'border-white/15 bg-white/[0.06] text-cyan-light'
                                : 'border-white/[0.08] bg-white/[0.02] text-haze',
                            ].join(' ')}
                          >
                            <Icon size={14} aria-hidden="true" />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium">
                              {cmd.label}
                            </span>
                            {cmd.hint && (
                              <span className="block truncate font-mono text-[10.5px] text-haze">
                                {cmd.hint}
                              </span>
                            )}
                          </span>

                          {isActive && (
                            <CornerDownLeft
                              size={13}
                              className="shrink-0 text-steel"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-2.5">
              <span className="font-mono text-[10px] text-steel">
                ↑↓ navigasi · ↵ pilih
              </span>
              <span className="font-mono text-[10px] text-steel">Ctrl K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
