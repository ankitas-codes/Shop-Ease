/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#5720d5",
        secondary: "#eee9ff",
      },
    },
  },
  plugins: [],
};
