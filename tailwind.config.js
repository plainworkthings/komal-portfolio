/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#6D28D9',
        brandDark: '#4C1D95',
        cream: '#FAF8FF',
        soft: '#F1EBFF',
        ink: '#1B1626',
        body: '#554D66',
        sage: '#DDD6FE',
        lilac: '#C4B5FD',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Times New Roman', 'serif'],
        sans: ['Poppins', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        site: '88rem',
      },
      boxShadow: {
        card: '0 12px 32px rgba(76, 29, 149, 0.07)',
      },
    },
  },
  plugins: [],
}
