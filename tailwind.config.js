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
        command: {
          bg: '#0b0f17',
          panel: '#111827',
          card: '#182234',
          border: '#233249',
          accent: '#38bdf8'
        }
      }
    },
  },
  plugins: [],
}
