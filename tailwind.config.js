/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#c7d2fe",
          DEFAULT: "#4f46e5",
          dark: "#312e81",
        },
        secondary: {
          light: "#fcd34d",
          DEFAULT: "#f59e0b",
          dark: "#b45309",
        },
      },
    },
  },
  plugins: [],
};
