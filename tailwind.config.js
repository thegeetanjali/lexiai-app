/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './app/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ink: '#001226',
        paper: '#FAF7F8',
        surface: '#FFFFFF',
        gold: '#D19A43',
      },
    },
  },
  plugins: [],
};
