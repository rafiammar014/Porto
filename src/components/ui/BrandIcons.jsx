/**
 * BrandIcons — Ikon sosial (GitHub, LinkedIn, Instagram).
 *
 * Lucide React v1.87+ telah menghapus ikon merek (brand icons) dari pustaka
 * mereka. Daripada menambah dependensi, ikon di bawah dibuat sebagai SVG inline
 * ringan dengan API yang sama seperti komponen Lucide:
 *
 *   <GithubIcon size={18} strokeWidth={2} className="..." />
 *
 * Semua ikon mewarisi `currentColor` sehingga mudah diwarnai via CSS.
 */
const base = {
  xmlns: 'http://www.w3.org/2000/svg',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
}

function Svg({ size = 24, strokeWidth = 2, className = '', children, viewBox }) {
  return (
    <svg
      {...base}
      width={size}
      height={size}
      viewBox={viewBox}
      strokeWidth={strokeWidth}
      className={className}
      focusable="false"
    >
      {children}
    </svg>
  )
}

export function GithubIcon({ size = 24, strokeWidth = 2, className = '', ...rest }) {
  return (
    <Svg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      viewBox="0 0 24 24"
      {...rest}
    >
      <path
        d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.28-.36 6.72-1.61 6.72-7.25A5.65 5.65 0 0 0 19.22 3.3 5.3 5.3 0 0 0 19.08.29S17.9-.08 15 1.8a13.38 13.38 0 0 0-7 0C5.1-.08 3.92.29 3.92.29a5.3 5.3 0 0 0-.14 3A5.65 5.65 0 0 0 2.28 7.6c0 5.6 3.44 6.85 6.72 7.25A4.8 4.8 0 0 0 8 18.1V22"
      />
      <line x1="8" y1="19" x2="8" y2="22" />
    </Svg>
  )
}

export function LinkedinIcon({ size = 24, strokeWidth = 2, className = '', ...rest }) {
  return (
    <Svg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      viewBox="0 0 24 24"
      {...rest}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-13h4v1.5" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </Svg>
  )
}

export function InstagramIcon({
  size = 24,
  strokeWidth = 2,
  className = '',
  ...rest
}) {
  return (
    <Svg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      viewBox="0 0 24 24"
      {...rest}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </Svg>
  )
}
