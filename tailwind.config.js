/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8E7",
        ink: "#000000",
        brand: {
          yellow: "#FFD93D",
          pink: "#FF6B9D",
          blue: "#6BCBFF",
          green: "#7CFFB2",
          red: "#FF5C5C",
        },
      },
    },
  },
  plugins: [],
};