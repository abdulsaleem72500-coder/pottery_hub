/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        clay: {
          50: '#faf6f0',
          100: '#f5ebe0',
          200: '#e8d5c4',
          300: '#d9bca0',
          400: '#c69b76',
          500: '#b87d54',
          600: '#a06642',
          700: '#825036',
          800: '#6b4230',
          900: '#583628',
        },
        terracotta: {
          DEFAULT: '#c65d3a',
          dark: '#a04a2e',
          light: '#d97b5a',
        },
        cream: '#fdf8f2',
        sage: '#8a9a7b',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};
