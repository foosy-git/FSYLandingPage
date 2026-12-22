import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        paper: '#FBF9F5',
        forest: {
          DEFAULT: '#243324',
          light: '#3A523A',
          muted: '#4A5E4A',
          dark: '#172217',
        },
        sand: {
          DEFAULT: '#E8DCC4',
          light: '#F4EFE6',
          dark: '#D5C4A1',
        },
        terracotta: {
          DEFAULT: '#A94F2A',
          soft: '#F7ECE6',
        },
      },
      boxShadow: {
        editorial: '0 1px 2px rgba(36, 51, 36, 0.04), 0 8px 24px -12px rgba(36, 51, 36, 0.09)',
        'editorial-hover': '0 4px 10px rgba(36, 51, 36, 0.06), 0 18px 36px -14px rgba(36, 51, 36, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
