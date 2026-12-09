/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: { tinta: '#182d27', floresta: '#0c4538' },
      fontFamily: { sans: ['Inter', 'Arial', 'sans-serif'] }
    }
  },
  plugins: []
};
