/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandYellow: '#FFC72C', // Industrial yellow
        brandDark: '#1A1A1A',   // Clean dark background
      }
    },
  },
  plugins: [],
}
