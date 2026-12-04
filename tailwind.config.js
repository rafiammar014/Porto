/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* ===== 60% — Canvas & Latar Obsidian ===== */
        abyss: '#030712',
        navy: '#071124',
        /* ===== 30% — Glass Surface & Struktur ===== */
        glass: 'rgba(9, 17, 34, 0.58)',
        steel: '#5483B3',
        haze: '#7DA0CA',
        /* ===== Tipografi ===== */
        ink: '#F8FAFC',
        body: '#CBD5E1',
        /* ===== 10% — Aksen Variatif ===== */
        amber: {
          DEFAULT: '#F59E0B',
          light: '#FB923C',
        },
        cyan: {
          DEFAULT: '#38BDF8',
          light: '#C1E8FF',
        },
        violet: '#818CF8',
        mint: '#34D399',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backdropBlur: {
        glass: '20px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(2, 16, 36, 0.45)',
        'glass-lg': '0 24px 60px rgba(2, 16, 36, 0.6)',
        amber: '0 10px 30px -8px rgba(245, 158, 11, 0.55)',
        mint: '0 0 0 0 rgba(52, 211, 153, 0.5)',
      },
      backgroundImage: {
        'night-sky':
          'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(5,38,89,0.85) 0%, transparent 60%), linear-gradient(180deg, #021024 0%, #041a3d 45%, #052659 100%)',
        'amber-gradient': 'linear-gradient(120deg, #F59E0B 0%, #FB923C 100%)',
        'aurora-gradient':
          'linear-gradient(100deg, #F8FAFC 0%, #C1E8FF 38%, #818CF8 100%)',
        'cyan-gradient': 'linear-gradient(120deg, #38BDF8 0%, #C1E8FF 100%)',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        floatUp: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 2.6s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.24, 0, 0.38, 1) infinite',
        'float-up': 'floatUp 6s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
