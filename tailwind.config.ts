import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f1f1fa",
          100: "#e4e4f4",
          200: "#c9c9e8",
          500: "#5457a0",
          600: "#4a4d92",
          700: "#3d3f78",
          900: "#272a4f",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(39,42,79,.06), 0 8px 24px -12px rgba(39,42,79,.18)",
      },
    },
  },
  plugins: [],
};

export default config;
