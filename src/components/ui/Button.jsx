import { forwardRef } from 'react'

/**
 * Button — dua varian utama:
 *  - primary : Sunset Amber gradient + shimmer sweep (CTA utama)
 *  - glass   : outline glassmorphism (CTA sekunder)
 */

const VARIANTS = {
  primary:
    'bg-amber-gradient text-[#1B1003] font-semibold shadow-amber hover:brightness-110 border border-amber/40',
  glass:
    'bg-white/[0.04] text-ink border border-[rgba(193,232,255,0.22)] hover:border-cyan/60 hover:bg-white/[0.08]',
  ghost:
    'bg-transparent text-haze border border-transparent hover:text-cyan-light hover:bg-white/[0.05]',
}

const SIZES = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3.5 text-[15px] gap-2.5',
}

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    shimmer = false,
    icon: Icon = null,
    iconRight: IconRight = null,
    className = '',
    as: Tag = 'button',
    ...rest
  },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={[
        'group relative inline-flex items-center justify-center rounded-full',
        'transition-all duration-300 active:scale-[0.97]',
        'disabled:opacity-50 disabled:pointer-events-none',
        VARIANTS[variant] ?? VARIANTS.primary,
        SIZES[size] ?? SIZES.md,
        shimmer && variant === 'primary' && 'shimmer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {Icon && <Icon size={17} strokeWidth={2.2} className="shrink-0" />}
      <span className="relative z-[3]">{children}</span>
      {IconRight && (
        <IconRight
          size={17}
          strokeWidth={2.2}
          className="relative z-[3] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
        />
      )}
    </Tag>
  )
})

export default Button
