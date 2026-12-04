/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
   theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6C3FE0",
          light: "#EFE9FF",
        },
        ink: "#14141F",
        muted: "#6E6E85",
        canvas: "#F3F4FB",
        peach: "#FBE5D6",
        danger: "#D93A4A",
      },
    },
  },
  plugins: [],
};