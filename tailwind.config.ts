import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        forest: { 50: "#eef6f1", 100: "#dfeadf", 200: "#c9dccb", 500: "#40916c", 600: "#2d6a4f", 700: "#1b4332" },
        terracotta: { 500: "#c26a4a", 600: "#a85638" },
        cream: { 50: "#fdfbf6", 100: "#f9f6ee", 200: "#e8e3d4" },
      },
    },
  },
  plugins: [],
};
export default config;
