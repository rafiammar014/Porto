import { useRef } from 'react'

/**
 * GlassCard — permukaan frosted glass dengan cursor-tracking radial spotlight.
 *
 * @param {object}  props
 * @param {'default'|'strong'} props.variant
 * @param {boolean} props.spotlight  aktifkan spotlight yang mengikuti mouse
 * @param {boolean} props.glowBorder border hover Cyan→Violet
 * @param {string}  props.className
 */
export default function GlassCard({
  children,
  variant = 'default',
  spotlight = true,
  glowBorder = true,
  className = '',
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  const surface = variant === 'strong' ? 'glass-strong' : 'glass'

  return (
    <Tag
      ref={ref}
      onMouseMove={spotlight ? handleMouseMove : undefined}
      className={[
        'relative overflow-hidden rounded-3xl',
        surface,
        spotlight && 'spotlight',
        glowBorder && 'glow-border',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  )
}
