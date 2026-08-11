/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
      inter: ["inter", "sans-serif"], 
      kally: ["Kally Dreams", "cursive"],
      raleway: ["Raleway", "sans-serif"],
      didot: ["Didot", "serif"],
      },
    },
  },
  plugins: [],
}