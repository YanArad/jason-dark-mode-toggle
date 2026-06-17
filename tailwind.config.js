/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      transition: {
        theme: 'all 0.3s ease-in-out',
      },
    },
  },
  plugins: [],
};
