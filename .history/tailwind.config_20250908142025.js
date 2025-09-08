/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-gold': '#A78C4E',
        'form-bg': '#1E1E1E',
        'input-bg': '#2C2C2C',
        'input-border': '#4A4A4A',
        'dark-text': '#E0E0E0',
        'muted-text': '#B0B0B0',
        'placeholder-text': '#808080',
      },
      backgroundImage: {
        'city-bg': "url('/images/city_background.jpg')",
        'gradient-gold': 'linear-gradient(to top, #9B7E48, #B09259)',
      },
    },
  },
  plugins: [],
};