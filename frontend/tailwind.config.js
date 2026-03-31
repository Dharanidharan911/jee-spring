/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy:    '#0A2463',
        saffron: '#E07B22',
        success: '#1B7340',
        danger:  '#C0392B',
        bgBase:  '#F5F5F0',
      },
      fontFamily: {
        body:    ['Noto Sans', 'sans-serif'],
        heading: ['Rajdhani', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
