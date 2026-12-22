/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#27272A',
        brandDark: '#18181B',
        cream: '#F5F5F4',
        soft: '#E7E5E4',
        ink: '#18181B',
        body: '#52525B',
        sage: '#D6D3D1',
        lilac: '#A8A29E',
        line: '#E7E5E4',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Times New Roman', 'serif'],
        sans: ['Poppins', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        site: '88rem',
      },
      boxShadow: {
        card: '0 12px 32px rgba(24, 24, 27, 0.06)',
      },
    },
  },
  plugins: [],
}
