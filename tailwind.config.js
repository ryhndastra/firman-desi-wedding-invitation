/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ['"Lato"', "sans-serif"],
        script: ['"Great Vibes"', "cursive"],
        cinzel: ['"Cinzel"', "serif"],
      },
      colors: {
        wedding: {
          white: "#ffffff",
          ivory: "#fcfbf9",
          pearl: "#f5f5f0",
          gold: "#D4AF37", // Emas klasik mewah
          goldlight: "#F3E5AB",
          dark: "#2C3539", // Abu-abu gelap elegan untuk teks
          muted: "#8A867D",
        },
      },
      boxShadow: {
        luxury: "0 10px 40px -10px rgba(212,175,55,0.2)",
      },
    },
  },
  plugins: [],
};
