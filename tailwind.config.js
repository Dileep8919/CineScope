/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cinema: {
          dark: '#0a0e27',
          darker: '#050814',
          gold: '#d4af37',
          red: '#e50914',
          purple: '#8b5cf6',
        }
      },
      fontFamily: {
        'cinematic': ['Montserrat', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

