import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hueso: "#F1EBDC",
        carbon: "#2C2A26",
        laurel: "#3C4A35",
        oro: "#B49058",
        piedra: "#CDC4B3",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        wide2: "0.3em",
      },
      maxWidth: {
        reading: "38rem",
      },
    },
  },
  plugins: [],
};

export default config;
