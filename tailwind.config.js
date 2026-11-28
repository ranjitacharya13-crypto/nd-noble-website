/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#071322',
          deep: '#040C16',
          soft: '#0C1E32',
          muted: '#162C44',
        },
        champagne: {
          DEFAULT: '#C7A46A',
          light: '#E2CDA3',
          dark: '#9B7A42',
        },
        ivory: {
          DEFAULT: '#F6F2E9',
          light: '#FCFAF5',
          dark: '#E9E1D2',
        },
        ink: '#14202E',
        clay: '#A96046',
        sage: '#74877B',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
        poppins: ['Poppins', 'system-ui', 'sans-serif'],
        'partner-label': ['Montserrat', 'Manrope', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '480px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      backgroundImage: {
        noise:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
        'grid-lines':
          'linear-gradient(to right, rgba(199,164,106,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(199,164,106,0.07) 1px, transparent 1px)',
      },
      backgroundSize: {
        lines: '12.5% 100%, 100% 160px',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translate3d(0, 0, 0)' },
          to: { transform: 'translate3d(-50%, 0, 0)' },
        },
        'marquee-reverse': {
          from: { transform: 'translate3d(-50%, 0, 0)' },
          to: { transform: 'translate3d(0, 0, 0)' },
        },
        'slow-spin': {
          to: { transform: 'rotate(360deg)' },
        },
        'scroll-cue': {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '35%': { opacity: '1' },
          '100%': { transform: 'translateY(320%)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 38s) linear infinite',
        'marquee-reverse': 'marquee-reverse 42s linear infinite',
        'slow-spin': 'slow-spin 90s linear infinite',
        'scroll-cue': 'scroll-cue 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      },
    },
  },
  plugins: [],
};
