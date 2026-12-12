import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--rgb-canvas) / <alpha-value>)",
        surface: "rgb(var(--rgb-surface) / <alpha-value>)",
        stage: "rgb(var(--rgb-stage) / <alpha-value>)",
        ink: "rgb(var(--rgb-ink) / <alpha-value>)",
        "ink-secondary": "rgb(var(--rgb-ink-secondary) / <alpha-value>)",
        "ink-muted": "rgb(var(--rgb-ink-muted) / <alpha-value>)",
        line: "rgb(var(--rgb-line) / <alpha-value>)",
        obsidian: "rgb(var(--rgb-canvas) / <alpha-value>)",
        "obsidian-elevated": "rgb(var(--rgb-surface) / <alpha-value>)",
        "obsidian-ink": "rgb(var(--rgb-canvas) / <alpha-value>)",
        fog: "rgb(var(--rgb-stage) / <alpha-value>)",
        gold: {
          DEFAULT: "rgb(var(--rgb-gold) / <alpha-value>)",
          dim: "rgb(var(--rgb-gold-dim) / <alpha-value>)",
          bright: "rgb(var(--rgb-gold-bright) / <alpha-value>)",
        },
        crimson: {
          DEFAULT: "rgb(var(--rgb-crimson) / <alpha-value>)",
          bright: "rgb(var(--rgb-cinnabar) / <alpha-value>)",
        },
        cinnabar: {
          DEFAULT: "rgb(var(--rgb-cinnabar) / <alpha-value>)",
          dim: "rgb(var(--rgb-crimson) / <alpha-value>)",
        },
        jade: {
          DEFAULT: "rgb(var(--rgb-jade) / <alpha-value>)",
          bright: "rgb(var(--rgb-jade) / <alpha-value>)",
        },
        talisman: {
          DEFAULT: "rgb(var(--rgb-talisman) / <alpha-value>)",
          dim: "rgb(var(--rgb-talisman-dim) / <alpha-value>)",
        },
        ether: {
          DEFAULT: "rgb(var(--rgb-ether) / <alpha-value>)",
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
