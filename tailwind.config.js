/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        leonidesBlue: "#0A1A4A",   // Dark Navy Blue
        leonidesGold: "#D4AF37",   // Metallic Gold
      },
    },
  },
  plugins: [],
};
