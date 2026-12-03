/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Noto Sans TC', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Noto Sans TC', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
