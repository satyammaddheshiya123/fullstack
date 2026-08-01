/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        darkroom: "#17140F",
        darkroom2: "#221D15",
        cream: "#EDE6D6",
        brass: "#C9A227",
        brassLight: "#E0C468",
        safety: "#8C2F2F",
        sage: "#6B7A5E",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      keyframes: {
        iris: {
          "0%": { transform: "scale(0.85) rotate(0deg)", opacity: "0" },
          "100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
        },
        shutter: {
          "0%": { clipPath: "circle(0% at 50% 50%)" },
          "100%": { clipPath: "circle(75% at 50% 50%)" },
        },
      },
      animation: {
        iris: "iris 0.5s ease-out both",
        shutter: "shutter 0.6s cubic-bezier(0.65,0,0.35,1) both",
      },
    },
  },
  plugins: [],
};
