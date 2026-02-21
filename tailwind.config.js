/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#2c5926",
        "accent-orange": "#D35400",
        "background-light": "#FAF9F6",
        "background-dark": "#161d15",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "serif": ["Playfair Display", "serif"]
      },
      borderRadius: {
        "lg": "2rem",
        "xl": "3rem",
      },
    },
  },
  plugins: [],
}
