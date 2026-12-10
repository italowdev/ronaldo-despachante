/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#031026',
          900: '#061A3A',
          850: '#082149',
          800: '#0A2756',
          700: '#123C82',
          600: '#1D56B8',
        },
        ochre: {
          300: '#F5D07A',
          400: '#F0BC52',
          500: '#D89B2B',
          600: '#B87E1A',
        },
        alabaster: '#F4F7FB',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        editorial: '0 24px 60px -15px rgba(3, 16, 38, 0.45)',
        'card-light': '0 10px 30px -10px rgba(6, 26, 58, 0.08)',
        'card-dark': '0 20px 50px -15px rgba(2, 10, 26, 0.55)',
      },
    },
  },
  plugins: [],
}
