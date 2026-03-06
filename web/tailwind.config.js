/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'midnight': '#0f172a',
        'twilight': '#1e293b',
        'moonlight': '#64748b',
      },
    },
  },
  plugins: [],
}
