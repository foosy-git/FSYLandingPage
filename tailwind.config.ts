import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        metal: {
          canvas: '#F7F9FC',
          surface: '#FFFFFF',
          mist: '#EEF2F7',
          hairline: '#D8E1EC',
          silver: '#94A3B8',
          steel: '#51647A',
        },
        water: {
          abyss: '#0B192C',
          deep: '#132A47',
          ocean: '#0E5A8A',
          current: '#0284C7',
          glacier: '#E6F1FA',
          foam: '#F0F7FC',
        },
      },
      boxShadow: {
        metal:
          '0 1px 2px rgba(11, 25, 44, 0.04), 0 8px 24px -12px rgba(11, 25, 44, 0.08)',
        'metal-hover':
          '0 4px 12px rgba(11, 25, 44, 0.06), 0 20px 38px -16px rgba(14, 90, 138, 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;
