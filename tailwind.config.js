/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101D35',
          dark: '#0A1324',
          light: '#192B4D',
        },
        charcoal: '#171B24',
        silver: '#D9DEE5',
        electric: {
          DEFAULT: '#246BFE',
          hover: '#1A56D6',
          light: '#EBF2FF',
        },
        lightgrey: '#F4F6F9',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 10px 30px -10px rgba(16, 29, 53, 0.08)',
        'card-hover': '0 20px 40px -12px rgba(16, 29, 53, 0.16)',
        'glow': '0 0 30px rgba(36, 107, 254, 0.25)',
      },
    },
  },
  plugins: [],
}
