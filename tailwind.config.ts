import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

const config: Config = {
  content: [
    './apps/**/*.{ts,tsx,js,jsx,html}',
    './packages/**/*.{ts,tsx,js,jsx,html}'
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-surface-950)',
        surface: {
          100: 'var(--color-surface-100)',
          200: 'var(--color-surface-200)',
          300: 'var(--color-surface-300)',
          900: 'var(--color-surface-900)',
          950: 'var(--color-surface-950)'
        },
        brand: {
          DEFAULT: 'var(--color-brand-primary)',
          subtle: 'var(--color-brand-subtle)',
          foreground: 'var(--color-brand-foreground)'
        },
        accent: {
          DEFAULT: 'var(--color-accent-primary)',
          foreground: 'var(--color-accent-foreground)'
        },
        neutral: {
          50: 'var(--color-neutral-50)',
          100: 'var(--color-neutral-100)',
          200: 'var(--color-neutral-200)',
          300: 'var(--color-neutral-300)',
          400: 'var(--color-neutral-400)',
          500: 'var(--color-neutral-500)',
          600: 'var(--color-neutral-600)',
          700: 'var(--color-neutral-700)',
          900: 'var(--color-neutral-900)'
        },
        border: 'var(--color-border)',
        muted: 'var(--color-muted)'
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        mono: ['JetBrains Mono', ...defaultTheme.fontFamily.mono]
      },
      fontSize: {
        'display-lg': ['var(--type-scale-display-lg)', { lineHeight: 'var(--type-leading-tight)' }],
        'display-sm': ['var(--type-scale-display-sm)', { lineHeight: 'var(--type-leading-tight)' }],
        heading: ['var(--type-scale-heading)', { lineHeight: 'var(--type-leading-snug)' }],
        subheading: ['var(--type-scale-subheading)', { lineHeight: 'var(--type-leading-snug)' }],
        body: ['var(--type-scale-body)', { lineHeight: 'var(--type-leading-normal)' }],
        caption: ['var(--type-scale-caption)', { lineHeight: 'var(--type-leading-relaxed)' }]
      },
      spacing: {
        gutter: 'var(--space-gutter)',
        panel: 'var(--space-panel)'
      },
      borderRadius: {
        base: 'var(--radius-base)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)'
      },
      boxShadow: {
        panel: '0 20px 40px -24px rgba(15, 23, 42, 0.45)'
      },
      transitionTimingFunction: {
        brand: 'var(--transition-easing)'
      }
    }
  },
  plugins: []
};

export default config;
