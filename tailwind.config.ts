import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#08090D",
        "obsidian-elevated": "#0D0F16",
        "obsidian-ink": "#0A0908",
        fog: "#161925",
        gold: {
          DEFAULT: "#E8C476",
          dim: "#9E8248",
          bright: "#F6DDA0",
        },
        crimson: {
          DEFAULT: "#9B2C2C",
          bright: "#D64545",
        },
        cinnabar: {
          DEFAULT: "#C83E37",
          dim: "#842621",
        },
        jade: {
          DEFAULT: "#5BA890",
          bright: "#82CEB6",
        },
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        "spin-slow": "spin 24s linear infinite",
        "spin-reverse-slow": "spinReverse 30s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.65" },
          "50%": { opacity: "1" },
        },
        spinReverse: {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
