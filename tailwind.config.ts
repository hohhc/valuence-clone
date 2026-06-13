import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        'val-black': '#231815',
        'val-green': '#00883f',
        'val-green-num': '#3ca96c',
        'val-gray': '#595757',
        'val-muted': '#333333',
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans JP"', 'sans-serif'],
      },
      fontSize: {
        hero: ['101.25px', { lineHeight: '81px', fontWeight: '700' }],
        'section-title': ['69.12px', { lineHeight: '1.1', fontWeight: '700' }],
        'hero-sub': ['22.5px', { lineHeight: '35.36px', fontWeight: '400' }],
      },
      borderRadius: {
        pill: '100px',
      },
      maxWidth: {
        container: '1140px',
      },
      transitionTimingFunction: {
        'power2-inout': 'cubic-bezier(0.645, 0.045, 0.355, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config
