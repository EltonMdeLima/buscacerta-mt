// tailwind.config.js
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
        'primary-gold': '#A78C4E', // Dourado principal (botão, links)
        'dark-background': '#000000',
        'form-bg': '#1E1E1E',     // Fundo do card do formulário (um cinza bem escuro)
        'input-bg': '#2C2C2C',    // Fundo dos campos de input (um pouco mais claro que o card)
        'input-border': '#4A4A4A', // Borda sutil dos inputs
        'dark-text': '#E0E0E0',   // Cor de texto clara principal
        'muted-text': '#B0B0B0',  // Cor para "Esqueceu a senha?", "Lembrar-me", rodapé
        'placeholder-text': '#808080', // Cor para os placeholders dos inputs
      },
      backgroundImage: {
        'city-bg': "url('/images/city_background.jpg')",
        'gradient-gold': 'linear-gradient(to top, #9B7E48, #B09259)', // Gradiente sutil para o botão
      },
    },
  },
  plugins: [],
};