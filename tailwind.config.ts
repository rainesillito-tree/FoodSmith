import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 50: "#eef6f1", 100: "#d5e9dc", 500: "#40916c", 600: "#2d6a4f", 700: "#1b4332" },
        terracotta: { 500: "#c26a4a", 600: "#a85638" },
        cream: { 50: "#fdfcfa", 100: "#f8f7f4", 200: "#ece9e1" },
      },
    },
  },
  plugins: [],
};
export default config;
