/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: '#FDFBF7',
        gold: '#D4AF37',
        beige: '#F1E9DE',
        darkBrown: '#4A3B31',  /* <-- Pastikan baris ini ada dan tidak typo! */
        lightBrown: '#8B735B',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}