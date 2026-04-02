import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        field: {
          bg: '#080808',
          surface: '#111111',
          border: '#1e1e1e',
          accent: '#c49a52',
        },
      },
    },
  },
  plugins: [],
}

export default config
