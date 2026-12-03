/**
 * Badge — warna badge dinamis mengikuti `accent`:
 * cyan | violet | amber | mint | slate
 */

const ACCENTS = {
  cyan: {
    base: 'border-cyan/30 bg-cyan/10 text-cyan-light',
    dot: 'bg-cyan',
  },
  violet: {
    base: 'border-violet/35 bg-violet/12 text-[#B7BCFF]',
    dot: 'bg-violet',
  },
  amber: {
    base: 'border-amber/35 bg-amber/10 text-amber-light',
    dot: 'bg-amber',
  },
  mint: {
    base: 'border-mint/35 bg-mint/10 text-mint',
    dot: 'bg-mint',
  },
  slate: {
    base: 'border-haze/25 bg-steel/15 text-haze',
    dot: 'bg-steel',
  },
}

export default function Badge({
  children,
  accent = 'cyan',
  dot = false,
  icon: Icon = null,
  className = '',
  ...rest
}) {  const a = ACCENTS[accent] ?? ACCENTS.cyan

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1',
        'font-mono text-[11px] font-medium tracking-wide',
        a.base,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={`absolute inline-flex h-full w-full rounded-full opacity-70 ${a.dot}`}
            style={{ animation: 'pulseRing 2.4s cubic-bezier(0.24,0,0.38,1) infinite' }}
          />
          <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${a.dot}`} />
        </span>
      )}
      {Icon && <Icon size={13} strokeWidth={2.2} className="shrink-0" />}
      {children}
    </span>
  )
}
