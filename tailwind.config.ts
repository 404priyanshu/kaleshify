import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#3B3B3B",
        surface: "#2A2A2A",
        elevated: "#4A4A4A",
        burgundy: "#7A1B1B",
        "burgundy-light": "#9B2C2C",
        cream: "#E8E4DE",
        offwhite: "#E8E4DE",
        muted: "#A09889",
        dim: "#6B6260",
        noir: "#0A0A0A",
        // Legacy aliases for compatibility
        electric: "#7A1B1B",
        hotpink: "#9B2C2C",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "serif"],
      },
      boxShadow: {
        glow: "0 0 60px rgba(122, 27, 27, 0.12), 0 0 0 1px rgba(122, 27, 27, 0.06)",
        "glow-warm":
          "0 0 60px rgba(155, 44, 44, 0.1), 0 0 0 1px rgba(155, 44, 44, 0.06)",
        "cta-glow":
          "0 8px 50px rgba(122, 27, 27, 0.25), 0 0 0 1px rgba(122, 27, 27, 0.15)",
      },
      animation: {
        "float-slow": "float 20s ease-in-out infinite",
        "float-medium": "float 14s ease-in-out infinite reverse",
        "float-fast": "float 10s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        "spin-slow": "spin 25s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -20px) scale(1.05)" },
          "66%": { transform: "translate(-20px, 15px) scale(0.95)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
