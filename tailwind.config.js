/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
   theme: {
    extend: {
      colors: {
        sun: {
          DEFAULT: "#FDB827",
          dark: "#E39E0B",
          soft: "#FFE29A",
          pale: "#FFF5D6",
        },
        ink: "#111111",
        muted: "#6B6B6B",
        danger: "#C62828",
      },
    },
  },
  plugins: [],
};