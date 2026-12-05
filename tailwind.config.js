/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        surface: "#111827",
        primary: "#0e62e8",
        secundary: "#d70742",
        text: "#F8FAFC",
        muted: "#94A3B8",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        sans: ['"Inter"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
