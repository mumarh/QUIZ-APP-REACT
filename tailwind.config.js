// tailwind.config.cjs
module.exports = {
  darkMode: "class", // 👈 enable dark mode with a "dark" class on <html> or <body>
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
