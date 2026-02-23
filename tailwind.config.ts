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
        charcoal: "#0D0D11",
        surface: "#141419",
        elevated: "#1A1A22",
        electric: "#A855F7",
        hotpink: "#FF2FA4",
        offwhite: "#F0EAFF",
        muted: "#9B8FBB",
        dim: "#5C5478",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(168, 85, 247, 0.15), 0 8px 40px rgba(168, 85, 247, 0.12)",
        "cta-glow":
          "0 8px 40px rgba(168, 85, 247, 0.25), 0 0 0 1px rgba(168, 85, 247, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
