import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          espresso: "#120E0B",
          coffee: "#1C1612",
          gold: "#C8A27B",
          latte: "#D9C3B0",
          linen: "#F5EFE6",
          sand: "#BCA896",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(18, 14, 11, 0.55)",
        "glass-warm": "0 12px 35px rgba(200, 162, 123, 0.16)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0px, 0px, 0) scale(1)" },
          "50%": { transform: "translate3d(18px, -22px, 0) scale(1.04)" },
        },
        "float-reverse": {
          "0%, 100%": { transform: "translate3d(0px, 0px, 0) scale(1)" },
          "50%": { transform: "translate3d(-20px, 18px, 0) scale(1.05)" },
        },
      },
      animation: {
        "float-slow": "float-slow 18s ease-in-out infinite",
        "float-reverse": "float-reverse 22s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
