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
          DEFAULT: "#292522",
          soft: "#292522",
          line: "#51463f",
        },
        agora: {
          navy: "#70243D",
          blue: "#F3EBDD",
          teal: "#78816A",
          amber: "#F3EBDD",
          purple: "#F3EBDD",
          indigo: "#70243D",
          cream: "#F3EBDD",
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
