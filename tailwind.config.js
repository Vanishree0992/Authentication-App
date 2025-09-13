/** @type {import('tailwindcss').Config} */
export default {
 content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#f7f6ff', 500: '#6c5ce7', 700: '#4b3fb9' }
      },
      keyframes: {
        'fade-in-up': { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } }
      },
      animation: { 'fade-in-up': 'fade-in-up 280ms ease-out' }
    }
  },
  plugins: []
}

