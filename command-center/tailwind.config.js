/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dct: {
          dark: '#070B14',
          card: '#0D1527',
          surface: '#121D36',
          border: '#1E2D4E',
          primary: '#0D9488',
          accent: '#14B8A6',
          cyan: '#06B6D4',
          gold: '#F59E0B',
          glow: '#06B6D433',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
}
