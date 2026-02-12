/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#8a0b37',
          secondary: '#e0c0c8',
          accent: '#cf9c6b',
          light: '#fdf8f9',
        },
      },
    },
  },
  plugins: [],
}
