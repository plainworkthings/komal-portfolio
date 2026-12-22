/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#09090B',
        body: '#52525B',
        muted: '#71717A',
        line: '#E4E4E7',
        canvas: '#FFFFFF',
        wash: '#F8FAFC',
        mist: '#F4F4F5',
        accent: '#2563EB',
        accentDark: '#1D4ED8',
        accentSoft: '#EFF6FF',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        site: '72rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(9, 9, 11, 0.04)',
        lift: '0 12px 32px rgba(9, 9, 11, 0.08)',
      },
    },
  },
  plugins: [],
}
