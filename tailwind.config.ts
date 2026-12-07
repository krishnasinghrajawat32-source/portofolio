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
        obsidian: "#080F1C",
        charcoal: "#111C2D",
        surface: {
          light: "#F5F5F5",
          warm: "#ECEEEB",
          muted: "#DFE4EC",
        },
        navy: {
          950: "#080F1C",
          900: "#111C2D",
          800: "#172B46",
          700: "#203B60",
          600: "#2D4E7B",
          400: "#7E93B0",
          300: "#B7C1CF",
        },
        gold: {
          200: "#FCE39A",
          300: "#FAD165",
          400: "#F7C440",
          500: "#F5B923",
          600: "#D5990C",
          700: "#9E6E04",
        },
        electric: {
          300: "#7EB6FF",
          400: "#5AA0FF",
          500: "#398BFF",
          600: "#1D6EE8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        cinematic: "0 28px 70px -22px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.08)",
        "light-card": "0 22px 50px -18px rgba(8, 15, 28, 0.45), 0 4px 12px rgba(8, 15, 28, 0.2)",
        "gold-glow": "0 0 36px -6px rgba(245, 185, 35, 0.35)",
        "blue-glow": "0 0 40px -8px rgba(57, 139, 255, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
