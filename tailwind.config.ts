import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fielding: {
          green: '#266b31',
          dark: '#1b4e23',
          deep: '#133818',
          gold: '#d6a427',
          'gold-hover': '#c0901b',
          light: '#9ac29d',
          snow: '#FAFAF0',
          gray: '#C8CDD2',
          ink: '#0f172a',
          slate: '#334155',
        },
      },
      fontFamily: {
        heading: ['"Montserrat"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Open Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Caveat"', '"Montserrat"', 'cursive'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
