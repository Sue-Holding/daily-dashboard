/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/pages/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        raspberry: {
          900: "#4a001f",
          800: "#67002d",
          700: "#82003c",
          600: "#a8004f",
        },
        mahogany: {
          900: "#2c0f0f",
          800: "#3f1616",
          700: "#5a1f1f",
          600: "#7d2a2a",
        },
        champagne: {
          50: "#faf3e8",
          100: "#f3e4cc",
          200: "#ead6b3",
        },
      },
    },
  },
  plugins: [],
};
