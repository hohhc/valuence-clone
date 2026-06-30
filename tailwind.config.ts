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
        // 画像プレースホルダ／面背景（テンプレ任意値を実測値のままトークン化）
        'val-img': '#eee',
        'val-img-warm': '#e7e7e2',
        'val-bg-soft': '#f7f7f5',
        'val-cell': '#fafcfb',
        'val-cell-accent': '#f1f8f3',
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
      // 本家セクション縦リズム実測トークン（u-mb*/u-pb*/u-pt* / menuSection）
      spacing: {
        'val-4': '4px',
        'val-40': '40px',
        'val-72': '72px',
        'val-76': '76px',
        'val-80': '80px',
        'val-90': '90px',
        'val-100': '100px',
        'val-140': '140px',
        'val-148': '148px',
        'val-152': '152px',
        'val-164': '164px',
        'val-168': '168px',
        'val-172': '172px',
        'val-176': '176px',
        'val-188': '188px',
        'val-200': '200px',
        'val-272': '272px',
      },
      transitionTimingFunction: {
        'power2-inout': 'cubic-bezier(0.645, 0.045, 0.355, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config
