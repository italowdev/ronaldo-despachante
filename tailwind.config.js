/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#0C141C',
          900: '#111C26',
          850: '#16232F',
          800: '#1B2B3A',
          700: '#243748',
        },
        ochre: {
          300: '#E5C983',
          400: '#D4B263',
          500: '#C49B45',
          600: '#A67F2E',
        },
        alabaster: '#F7F8FA',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        editorial: '0 24px 60px -15px rgba(12, 20, 28, 0.35)',
        'card-light': '0 10px 30px -10px rgba(12, 20, 28, 0.08)',
        'card-dark': '0 20px 50px -15px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
}
