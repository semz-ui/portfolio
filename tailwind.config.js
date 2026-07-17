/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Single neutral ramp — the whole site is built from these.
        ink: {
          50: "#f7f7f7",
          100: "#ededed",
          200: "#e0e0e0",
          300: "#c8c8c8",
          400: "#a1a1a1",
          500: "#787878",
          600: "#565656",
          700: "#3d3d3d",
          800: "#252525",
          900: "#141414",
          950: "#0a0a0a",
        },
        paper: {
          DEFAULT: "#fbfbfa",
          pure: "#ffffff",
          sunk: "#f4f4f3",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      letterSpacing: {
        label: "0.28em",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
