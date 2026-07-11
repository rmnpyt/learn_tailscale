import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        tailscale: {
          50: '#f3eeff',
          100: '#e5d5ff',
          200: '#ceb0ff',
          300: '#b080ff',
          400: '#944fff',
          500: '#7c1dff',
          600: '#6b0feb',
          700: '#5a0dc4',
          800: '#4c0ea0',
          900: '#3b107a',
          950: '#280b52',
        },
        surface: {
          DEFAULT: '#0f0f13',
          50: '#1a1a24',
          100: '#24242e',
          200: '#2e2e3a',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
