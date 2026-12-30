/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7C3AED',
          violet: '#5B21B6',
          lavender: '#F3E8FF',
          indigo: '#6366F1',
          bg: '#FAF9FF',
          charcoal: '#19152B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -15px rgba(91, 33, 182, 0.12)',
        card: '0 10px 40px -12px rgba(25, 21, 43, 0.08)',
      },
    },
  },
  plugins: [],
};
