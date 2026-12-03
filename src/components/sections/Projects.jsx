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
 * Thumbnail placeholder — diganti gambar asli bila tersedia (src/data).
 */
function ProjectThumb({ project }) {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[rgba(193,232,255,0.12)] bg-abyss/50">
      {project.thumbnail === 'grid' ? (
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-1.5 p-3 opacity-70">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="rounded-[3px]"
              style={{
                background:
                  i % 7 === 0
                    ? 'rgba(129,140,248,0.55)'
                    : i % 5 === 0
                      ? 'rgba(56,189,248,0.42)'
                      : 'rgba(84,131,179,0.26)',
              }}
            />
          ))}
        </div>
      ) : project.thumbnail === 'wave' ? (
        <svg
          viewBox="0 0 400 176"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            d="M0,120 C60,60 110,150 170,100 C230,50 280,130 340,80 C375,52 390,70 400,60 L400,176 L0,176 Z"
            fill="url(#waveFill)"
          />
          <path
            d="M0,140 C60,90 115,165 175,120 C235,78 285,148 345,102"
            fill="none"
            stroke="rgba(193,232,255,0.5)"
            strokeWidth="1.6"
          />
        </svg>
      ) : project.thumbnail === 'shapes' ? (
        <div className="absolute inset-0 flex items-center justify-center gap-3">
          <span className="h-14 w-14 rotate-12 rounded-2xl border border-amber/45 bg-amber/15" />
          <span className="h-11 w-11 rounded-full border border-violet/45 bg-violet/15" />
          <span className="h-16 w-9 -rotate-6 rounded-lg border border-cyan/45 bg-cyan/15" />
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-28 w-20">
            <div className="absolute inset-0 rounded-[10px] border border-cyan/45 bg-gradient-to-b from-cyan/20 to-transparent" />
            <div className="absolute top-2 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-cyan/50" />
            <div className="absolute top-6 right-2 left-2 h-1.5 rounded-full bg-cyan/25" />
            <div className="absolute top-9 right-2 left-2 h-1.5 rounded-full bg-cyan/18" />
            <div className="absolute right-2 bottom-2 left-2 h-6 rounded-md bg-violet/25" />
          </div>
        </div>
      )}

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

export default function Projects({ onOpenProject }) {
  const [filter, setFilter] = useState('all')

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
