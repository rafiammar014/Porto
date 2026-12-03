import { motion } from 'framer-motion'

/**
 * SectionHeading — judul section dengan eyebrow + subtitle opsional.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  accent = 'cyan',
}) {
  const isCenter = align === 'center'

  const eyebrowColor = {
    cyan: 'text-cyan-light',
    violet: 'text-[#B7BCFF]',
    amber: 'text-amber-light',
  }[accent]

  const ruleColor = {
    cyan: 'from-cyan/70',
    violet: 'from-violet/70',
    amber: 'from-amber/70',
  }[accent]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      {eyebrow && (
        <div
          className={`mb-4 flex items-center gap-2.5 ${isCenter ? 'justify-center' : ''}`}
        >
          <span
            className={`h-px w-8 bg-gradient-to-r ${ruleColor} to-transparent`}
            aria-hidden="true"
          />
          <span
            className={`font-mono text-[11px] font-semibold uppercase tracking-[0.22em] ${eyebrowColor}`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className="text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-[42px]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-[15px] leading-relaxed text-body/85 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
