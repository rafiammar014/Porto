import { motion } from 'framer-motion'
import { Code2, Sparkles, Target, User } from 'lucide-react'
import { profile, techStack } from '../../data/portfolioData'
import Badge from '../ui/Badge'
import CountUpValue from '../ui/CountUpValue'
import GlassCard from '../ui/GlassCard'
import SectionHeading from '../ui/SectionHeading'

const ACCENT = {
  cyan: 'text-cyan-light',
  violet: 'text-[#B7BCFF]',
  amber: 'text-amber-light',
  slate: 'text-haze',
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-app">
        <SectionHeading
          eyebrow="Tentang Saya"
          title="Membangun produk digital yang terasa hidup"
          subtitle="Saya percaya kode yang baik adalah perpaduan antara arsitektur yang rapi dan antarmuka yang membuat pengguna ingin kembali."
          accent="violet"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6 lg:gap-6"
        >
          {/* --- Kartu profil (lebar) --- */}
          <motion.div variants={item} className="md:col-span-3 lg:col-span-4">
            <GlassCard className="h-full p-7 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-gradient font-display text-lg font-extrabold text-[#1B1003] shadow-amber">
                  {profile.initials}
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl font-bold">{profile.name}</h3>
                  <p className="mt-1 font-mono text-xs tracking-wide text-cyan-light">
                    {profile.roles[0]}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-body/85">
                {profile.tagline}
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3">
                {profile.stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[rgba(193,232,255,0.12)] bg-white/[0.03] px-3 py-4 text-center"
                  >
                    <p
                      className={[
                        'font-display text-2xl font-extrabold',
                        i === 0
                          ? 'text-gradient-amber'
                          : i === 1
                            ? 'text-gradient-cyan'
                            : 'text-[#B7BCFF]',
                      ].join(' ')}
                    >
                      <CountUpValue value={stat.value} />
                    </p>
                    <p className="mt-1 font-mono text-[10px] leading-tight tracking-wide text-haze uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* --- Kartu fokus --- */}
          <motion.div variants={item} className="md:col-span-3 lg:col-span-2">
            <GlassCard className="flex h-full flex-col p-7 sm:p-8">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan/30 bg-cyan/10 text-cyan">
                <Target size={20} strokeWidth={2.1} />
              </span>
              <h3 className="mt-5 text-lg font-bold">Fokus Keahlian</h3>
              <ul className="mt-4 space-y-3.5">
                {[
                  'Pengembangan Aplikasi Android Native (Kotlin & Jetpack Compose)',
                  'Arsitektur Backend & REST API (Node.js, Express & PostgreSQL)',
                  'Integrasi AI & Multi-Agent System (Gemini & OpenAI API)',
                  'Desain Antarmuka Modern & Responsif (UI/UX & TypeScript)',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span className="text-[14px] leading-snug text-body/85">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          {/* --- Kartu tech stack --- */}
          <motion.div variants={item} className="md:col-span-6">
            <GlassCard className="p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-violet/35 bg-violet/12 text-[#B7BCFF]">
                    <Code2 size={20} strokeWidth={2.1} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">Tech Stack</h3>
                    <p className="font-mono text-[11px] tracking-wide text-haze">
                      Tools yang saya gunakan sehari-hari
                    </p>
                  </div>
                </div>
                <Badge accent="cyan" icon={Sparkles}>
                  18 teknologi
                </Badge>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
                {techStack.map((group) => (
                  <div key={group.group}>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={[
                          'h-1.5 w-1.5 rounded-full',
                          group.accent === 'cyan'
                            ? 'bg-cyan'
                            : group.accent === 'violet'
                              ? 'bg-violet'
                              : group.accent === 'amber'
                                ? 'bg-amber'
                                : 'bg-steel',
                        ].join(' ')}
                        aria-hidden="true"
                      />
                      <h4
                        className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${ACCENT[group.accent]}`}
                      >
                        {group.group}
                      </h4>
                    </div>

                    <ul className="mt-3.5 space-y-2">
                      {group.items.map((tech) => (
                        <li
                          key={tech}
                          className="flex items-center gap-2.5 rounded-xl border border-[rgba(193,232,255,0.1)] bg-white/[0.025] px-3 py-2 text-[13px] text-body/85 transition-colors duration-300 hover:border-cyan/40 hover:text-ink"
                        >
                          <User size={12} className="shrink-0 text-steel" />
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
