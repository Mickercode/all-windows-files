import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A2463",
        },
        blue: {
          DEFAULT: "#1E6BF1",
          hover: "#1558CC",
        },
        lblue: {
          DEFAULT: "#EEF4FF",
        },
        black: {
          DEFAULT: "#0A0A0A",
        },
        body: {
          DEFAULT: "#4B5563",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        display: ["clamp(40px, 5vw + 22px, 72px)", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "500" }],
        hero: ["clamp(36px, 3vw + 24px, 56px)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "500" }],
        h2: ["clamp(28px, 2vw + 20px, 40px)", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "500" }],
        h3: ["clamp(22px, 1vw + 18px, 28px)", { lineHeight: "1.3", fontWeight: "500" }],
        large: ["clamp(18px, 0.5vw + 16px, 20px)", { lineHeight: "1.7", fontWeight: "400" }],
      },
    },
  },
  plugins: [],
};

export default config;
