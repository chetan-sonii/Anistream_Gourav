/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        violet: {
          700: '#6d28d9',
          800: '#5b21b6',
        }
      }
    },
  },
  plugins: [],
}