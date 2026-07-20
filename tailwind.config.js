/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pitch: {
          bg: "#0F172A",
          card: "#1E293B",
          green: "#22C55E",
          sky: "#38BDF8",
          danger: "#EF4444",
        },
      },
    },
  },
  plugins: [],
};
