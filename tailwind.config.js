/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#d4202c',
        brandDark: '#9d1620',
        cream: '#fffaf6',
        soft: '#fdeceb',
        ink: '#1f1a1a',
        blush: '#ffb3ba',
        rose: '#ff6b73',
        gold: '#B88A45',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Times New Roman', 'serif'],
        sans: ['Poppins', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        site: '88rem',
      },
      boxShadow: {
        card: '0 8px 30px rgba(212,32,44,.06)',
      },
    },
  },
  plugins: [],
}
