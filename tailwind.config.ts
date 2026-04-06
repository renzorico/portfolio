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
          bg: '#f4efe7',
          surface: '#ede7db',
          border: '#d6cfc0',
          accent: '#8a6520',
          /* dark palette preserved in globals.css [data-theme="dark"] */
        },
      },
    },
  },
  plugins: [],
}

export default config
