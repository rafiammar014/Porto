import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Layers } from 'lucide-react'
import { projectCategories, projects } from '../../data/portfolioData'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import GlassCard from '../ui/GlassCard'
import SectionHeading from '../ui/SectionHeading'

const ACCENT_RING = {
  cyan: 'from-cyan/25 to-transparent',
  violet: 'from-violet/25 to-transparent',
  amber: 'from-amber/25 to-transparent',
}

/**
 * Mockup mobile — mini frame smartphone berisi kartu & grafik.
 */
function MobileMockup() {
  return (
    <div className="relative flex h-full items-center justify-center">
      {/* Bayangan halus di bawah perangkat */}
      <div className="absolute bottom-5 h-2 w-20 rounded-full bg-cyan/20 blur-md" />

      {/* Frame smartphone */}
      <div className="relative h-[150px] w-[78px] rounded-[13px] border border-[rgba(193,232,255,0.28)] bg-gradient-to-b from-[rgba(30,48,80,0.9)] to-[rgba(10,20,40,0.95)] p-1.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)]">
        {/* Notch */}
        <div className="absolute top-1 left-1/2 h-1 w-5 -translate-x-1/2 rounded-full bg-[rgba(193,232,255,0.22)]" />

        {/* Layar */}
        <div className="relative h-full w-full overflow-hidden rounded-[9px] bg-[rgba(4,12,28,0.92)] px-1.5 pt-4 pb-1.5">
          {/* Status bar */}
          <div className="mb-1.5 flex items-center justify-between">
            <span className="h-0.5 w-3 rounded-full bg-[rgba(193,232,255,0.4)]" />
            <span className="h-0.5 w-2 rounded-full bg-cyan/60" />
          </div>

          {/* Header kartu */}
          <div className="rounded-[4px] border border-cyan/25 bg-cyan/8 p-1">
            <div className="h-0.5 w-4 rounded-full bg-cyan/50" />
            <div className="mt-1 h-1 w-7 rounded-full bg-[rgba(193,232,255,0.35)]" />
          </div>

          {/* Baris data */}
          <div className="mt-1 space-y-1">
            <div className="flex items-center justify-between rounded-[3px] bg-white/[0.04] px-1 py-0.5">
              <span className="h-0.5 w-3.5 rounded-full bg-[rgba(193,232,255,0.3)]" />
              <span className="h-0.5 w-2 rounded-full bg-[rgba(52,211,153,0.5)]" />
            </div>
            <div className="flex items-center justify-between rounded-[3px] bg-white/[0.04] px-1 py-0.5">
              <span className="h-0.5 w-2.5 rounded-full bg-[rgba(193,232,255,0.3)]" />
              <span className="h-0.5 w-2.5 rounded-full bg-amber/50" />
            </div>
          </div>

          {/* Grafik batang */}
          <div className="mt-1.5 flex h-7 items-end gap-[3px] rounded-[4px] border border-[rgba(193,232,255,0.1)] bg-white/[0.03] px-1 pb-1">
            {[40, 65, 35, 80, 55, 95].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-[1px] bg-gradient-to-t from-cyan/25 to-cyan/75"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Mockup web — mini jendela browser/terminal dengan aksen kode & status 200 OK.
 */
function WebMockup() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <div className="absolute bottom-5 h-2 w-28 rounded-full bg-violet/20 blur-md" />

      {/* Jendela browser */}
      <div className="relative w-[190px] overflow-hidden rounded-[9px] border border-[rgba(193,232,255,0.24)] bg-[rgba(8,16,34,0.92)] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)]">
        {/* Title bar */}
        <div className="flex items-center gap-1 border-b border-[rgba(193,232,255,0.12)] bg-white/[0.04] px-2 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
          {/* URL bar */}
          <span className="ml-1.5 flex h-3 flex-1 items-center rounded-full bg-[rgba(2,16,36,0.7)] px-1.5 font-mono text-[6px] text-haze/80">
            api.dev/v1/products
          </span>
        </div>

        {/* Isi terminal */}
        <div className="px-2.5 py-2 font-mono text-[6.5px] leading-[1.55]">
          <div className="flex items-center gap-1">
            <span className="text-cyan/70">$</span>
            <span className="text-[rgba(193,232,255,0.62)]">curl</span>
            <span className="text-amber/70">-X</span>
            <span className="text-[rgba(193,232,255,0.62)]">GET</span>
            <span className="text-[rgba(193,232,255,0.45)]">/api</span>
          </div>
          <div className="mt-1 text-[rgba(193,232,255,0.38)]">
            <span className="text-violet/80">const</span>{' '}
            <span className="text-cyan/70">res</span>{' '}
            <span className="text-[rgba(193,232,255,0.55)]">=</span>{' '}
            <span className="text-amber/70">await</span>{' '}
            <span className="text-[rgba(193,232,255,0.62)]">fetch()</span>
          </div>

          {/* Status API */}
          <div className="mt-1.5 flex items-center gap-1 rounded-[3px] border border-[rgba(52,211,153,0.25)] bg-[rgba(52,211,153,0.08)] px-1.5 py-1">
            <span className="h-1 w-1 rounded-full bg-mint shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
            <span className="font-mono text-[6.5px] font-semibold tracking-wider text-mint">
              200 OK
            </span>            <span className="ml-auto font-mono text-[5.5px] text-[rgba(193,232,255,0.4)]">
              42ms
            </span>
          </div>

          {/* Baris log */}
          <div className="mt-1 space-y-0.5">
            <div className="h-0.5 w-full rounded-full bg-[rgba(193,232,255,0.14)]" />
            <div className="h-0.5 w-4/5 rounded-full bg-[rgba(193,232,255,0.14)]" />
            <div className="h-0.5 w-2/3 rounded-full bg-cyan/20" />
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Mockup design — mini komponen UI: kartu, color swatches, dan chat preview.
 */
function DesignMockup() {
  return (
    <div className="relative flex h-full items-center justify-center gap-3 px-2">
      {/* Kartu UI */}
      <div className="w-[74px] rounded-[8px] border border-[rgba(193,232,255,0.22)] bg-[rgba(10,20,40,0.9)] p-2 shadow-[0_8px_22px_-10px_rgba(0,0,0,0.8)]">
        {/* Avatar + judul */}
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 shrink-0 rounded-full bg-gradient-to-br from-amber to-amber/40" />
          <span className="h-0.5 w-6 rounded-full bg-[rgba(193,232,255,0.4)]" />
        </div>
        {/* Baris teks */}
        <div className="mt-1.5 space-y-1">
          <div className="h-0.5 w-full rounded-full bg-[rgba(193,232,255,0.22)]" />
          <div className="h-0.5 w-3/4 rounded-full bg-[rgba(193,232,255,0.16)]" />
        </div>
        {/* Tombol */}
        <div className="mt-2 h-2.5 w-full rounded-[4px] bg-gradient-to-r from-amber/70 to-amber/35" />
      </div>

      {/* Panel kanan: swatches + chat */}
      <div className="flex flex-col gap-2">
        {/* Color swatches */}
        <div className="rounded-[8px] border border-[rgba(193,232,255,0.18)] bg-[rgba(10,20,40,0.9)] p-1.5 shadow-[0_8px_22px_-10px_rgba(0,0,0,0.8)]">
          <div className="mb-1 h-0.5 w-6 rounded-full bg-[rgba(193,232,255,0.35)]" />
          <div className="grid grid-cols-4 gap-1">
            {[
              'from-cyan to-cyan/40',
              'from-violet to-violet/40',
              'from-amber to-amber/40',
              'from-[#34D399] to-[#34D399]/40',
            ].map((g, i) => (
              <span
                key={i}
                className={`h-3 w-3 rounded-[3px] bg-gradient-to-br ${g}`}
              />
            ))}
          </div>
        </div>

        {/* Chat preview */}
        <div className="rounded-[8px] border border-[rgba(193,232,255,0.18)] bg-[rgba(10,20,40,0.9)] p-1.5 shadow-[0_8px_22px_-10px_rgba(0,0,0,0.8)]">
          <div className="mb-1 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_5px_rgba(52,211,153,0.9)]" />
            <span className="h-0.5 w-5 rounded-full bg-[rgba(193,232,255,0.35)]" />
          </div>
          {/* Gelembung chat masuk */}
          <div className="h-1.5 w-8 rounded-full rounded-bl-[2px] bg-cyan/22" />
          {/* Gelembung chat keluar */}
          <div className="ml-auto mt-1 h-1.5 w-6 rounded-full rounded-br-[2px] bg-[rgba(193,232,255,0.18)]" />
        </div>
      </div>
    </div>
  )
}

/**
 * Thumbnail proyek — ilustrasi UI mockup yang sesuai kategori,
 * bukan lagi gradasi polos.
 */
function ProjectThumb({ project }) {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[rgba(193,232,255,0.12)] bg-abyss/50">
      {/* Mockup sesuai kategori */}
      {project.category === 'mobile' && <MobileMockup />}
      {project.category === 'web' && <WebMockup />}
      {project.category === 'design' && <DesignMockup />}

      {/* Gradasi aksen penutup */}
      <div
        className={`absolute inset-0 bg-gradient-to-t ${ACCENT_RING[project.accent]} to-transparent`}
        aria-hidden="true"
      />

      {/* Badge kategori */}
      <div className="absolute top-3 left-3">
        <Badge accent={project.accent}>{project.categoryLabel}</Badge>
      </div>
      <div className="absolute top-3 right-3 font-mono text-[11px] text-haze">
        {project.year}
      </div>
    </div>
  )
}

/**
 * Projects — grid proyek yang bisa difilter.
 *
 * Filter bersifat "controlled" bila prop `filter` diberikan (dipakai oleh
 * Command Palette), dan tetap memakai state internal bila tidak.
 */
export default function Projects({ onOpenProject, filter: filterProp, onFilterChange }) {
  const isControlled = filterProp !== undefined
  const [internalFilter, setInternalFilter] = useState('all')

  const filter = isControlled ? filterProp : internalFilter

  const setFilter = (id) => {
    if (!isControlled) setInternalFilter(id)
    onFilterChange?.(id)
  }

  const visible = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  )

  return (
    <section id="projects" className="section-pad relative">
      <div className="container-app">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Proyek Pilihan"
            title="Karya yang saya bangun"
            subtitle="Beberapa proyek terpilih yang mencakup aplikasi mobile, platform web, dan sistem desain."
            accent="cyan"
          />

          {/* Filter tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((cat) => {
              const isActive = filter === cat.id
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(cat.id)}
                  className={[
                    'relative rounded-full border px-4 py-2 font-medium transition-all duration-300',
                    isActive
                      ? 'border-cyan/45 bg-cyan/12 text-cyan-light shadow-[0_0_24px_-8px_rgba(56,189,248,0.7)]'
                      : 'border-[rgba(193,232,255,0.14)] bg-white/[0.03] text-body/70 hover:border-cyan/35 hover:text-ink',
                  ].join(' ')}
                >
                  {cat.label}
                  {cat.id !== 'all' && (
                    <span className="ml-1.5 font-mono text-[10px] opacity-70">
                      {projects.filter((p) => p.category === cat.id).length}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Grid proyek */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 26, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.97 }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.07,
                }}
                className="h-full"
              >
                <GlassCard className="group flex h-full flex-col p-4">
                  <ProjectThumb project={project} />

                  <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                    <h3 className="text-lg leading-snug font-bold transition-colors duration-300 group-hover:text-cyan-light">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] tracking-wide text-haze">
                      {project.role}
                    </p>
                    <p className="mt-3 flex-1 text-[14px] leading-relaxed text-body/80">
                      {project.description}
                    </p>

                    {/* Tech chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[rgba(193,232,255,0.12)] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-haze"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="rounded-lg border border-[rgba(193,232,255,0.12)] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-haze">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      iconRight={ArrowUpRight}
                      onClick={() => onOpenProject(project)}
                      className="mt-4 self-start border border-[rgba(193,232,255,0.18)] px-4 text-body/85 hover:border-cyan/50 hover:bg-cyan/10 hover:text-cyan-light"
                    >
                      Lihat Detail
                    </Button>
                  </div>
                </GlassCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <div className="mt-12 flex flex-col items-center gap-3 py-16 text-center">
            <Layers size={32} className="text-steel" />
            <p className="text-body/70">Belum ada proyek pada kategori ini.</p>
          </div>
        )}
      </div>
    </section>
  )
}
