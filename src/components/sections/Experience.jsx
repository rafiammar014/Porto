import { motion } from 'framer-motion'
import { Briefcase, FileText, GraduationCap } from 'lucide-react'
import { timeline } from '../../data/portfolioData'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import GlassCard from '../ui/GlassCard'
import SectionHeading from '../ui/SectionHeading'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
}

const item = {
  hidden: { opacity: 0, x: -22 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Experience({ onOpenCV }) {
  return (
    <section id="experience" className="section-pad relative">
      <div className="container-app">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Perjalanan"
            title="Pengalaman & Pendidikan"
            subtitle="Riwayat profesional dan akademik yang membentuk cara saya membangun perangkat lunak."
            accent="violet"
          />

          <Button
            variant="primary"
            shimmer
            icon={FileText}
            onClick={onOpenCV}
            className="shrink-0 self-start lg:self-auto"
          >
            Pratinjau & Cetak CV
          </Button>
        </div>

        {/* Timeline */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="relative mt-14"
        >
          {/* Rel bercahaya */}
          <div
            className="timeline-rail absolute top-2 bottom-2 left-[19px] w-px sm:left-[23px]"
            aria-hidden="true"
          />

          <ul className="space-y-6">
            {timeline.map((entry) => {
              const isWork = entry.type === 'work'
              return (
                <motion.li
                  key={entry.id}
                  variants={item}
                  className="relative pl-12 sm:pl-16"
                >
                  {/* Node */}
                  <span
                    className={[
                      'absolute top-7 left-0 grid h-10 w-10 place-items-center rounded-full',
                      'border backdrop-blur-md sm:h-12 sm:w-12',
                      isWork
                        ? 'border-cyan/40 bg-cyan/10 text-cyan shadow-[0_0_22px_-6px_rgba(56,189,248,0.8)]'
                        : 'border-violet/40 bg-violet/10 text-[#B7BCFF] shadow-[0_0_22px_-6px_rgba(129,140,248,0.8)]',
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    {isWork ? (
                      <Briefcase size={18} strokeWidth={2.1} />
                    ) : (
                      <GraduationCap size={19} strokeWidth={2.1} />
                    )}
                  </span>

                  <GlassCard className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cyan-light uppercase">
                        {entry.period}
                      </span>
                      <Badge accent={isWork ? 'cyan' : 'violet'}>
                        {isWork ? 'Pengalaman' : 'Pendidikan'}
                      </Badge>
                    </div>

                    <h3 className="mt-3.5 text-lg font-bold sm:text-xl">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm text-haze">{entry.org}</p>
                    <p className="mt-3.5 text-[14px] leading-relaxed text-body/85">
                      {entry.description}
                    </p>

                    {entry.tags?.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-[rgba(193,232,255,0.12)] bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-haze"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </GlassCard>
                </motion.li>
              )
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
