/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#05080D",
          soft: "#0D151E",
          line: "#263543",
        },
        agora: {
          navy: "#1E3A6B",
          blue: "#35C8FF",
          teal: "#2E9B7C",
          amber: "#F2A93B",
          purple: "#8B7BB8",
          indigo: "#3F31A0",
          cream: "#F3F6F9",
        },
      },
      fontFamily: {
        display: ["Inter", "Avenir Next", "system-ui", "sans-serif"],
        body: ["Inter", "Avenir Next", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "float-slow": "float 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
