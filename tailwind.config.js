/** @type {import('tailwindcss').Config} */

/*
  Palette dérivée du logo AGORA :
  - navy    : bleu marine profond (silhouette du haut + bulle centrale)
  - blue    : bleu clair (silhouette bas-gauche)
  - teal    : vert sarcelle (silhouette gauche)
  - amber   : jaune ambre (silhouette droite)
  - purple  : violet doux (silhouette bas-droite)
  - indigo  : indigo profond (le « O » du logotype)
  - cream   : blanc cassé du logotype
*/
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#06060E",
          soft: "#0B0B18",
          line: "#1C1C30",
        },
        agora: {
          navy: "#1E3A6B",
          blue: "#4E9FD1",
          teal: "#2E9B7C",
          amber: "#F2A93B",
          purple: "#8B7BB8",
          indigo: "#3F31A0",
          cream: "#F4F2EC",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
