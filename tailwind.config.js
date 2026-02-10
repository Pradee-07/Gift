/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        lavender: "#CDB4DB",  // Her 💜
        sky: "#A2D2FF",       // You 💙
        love: "#FFC8DD",      // Relationship 💗
        softText: "#4A4A4A",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      keyframes: {
    fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
    zoomIn: { "0%": { transform: "scale(0.5)" }, "100%": { transform: "scale(1)" } },
    fall: { "0%": { transform: "translateY(0)" }, "100%": { transform: "translateY(100vh)" } },
  },
  animation: {
    fadeIn: "fadeIn 1s ease forwards",
    zoomIn: "zoomIn 0.5s ease forwards",
    fall: "fall linear forwards",
  },
    },
  },
  plugins: [],
};
