/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 26px 60px -40px rgba(15, 12, 10, 0.45)",
        glow: "0 18px 45px -20px rgba(194, 81, 45, 0.5)"
      },
      borderRadius: {
        "4xl": "2rem"
      }
    }
  },
  plugins: []
};
