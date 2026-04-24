/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        matte: '#0A0A0A',
        gold: '#D4AF37',
        ink: '#111111',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(0, 0, 0, 0.28)',
        glow: '0 0 0 1px rgba(212, 175, 55, 0.3), 0 18px 45px rgba(212, 175, 55, 0.18)',
      },
      backgroundImage: {
        'gold-radial': 'radial-gradient(circle at center, rgba(212, 175, 55, 0.16), transparent 60%)',
      },
    },
  },
  plugins: [],
};