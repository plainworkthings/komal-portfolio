/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#0f6b5b',
        brandDark: '#0a4a3f',
        cream: '#f7faf9',
        soft: '#e6f4f0',
        ink: '#17201e',
        sage: '#d7ebe4',
        gold: '#c89b54',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Times New Roman', 'serif'],
        sans: ['Poppins', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        site: '88rem',
      },
      boxShadow: {
        card: '0 8px 30px rgba(15,107,91,.08)',
      },
    },
  },
  plugins: [],
}
