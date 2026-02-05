import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f7ff",
          100: "#e0ecff",
          200: "#bfd5ff",
          300: "#94b5ff",
          400: "#6d90ff",
          500: "#4d6bff",
          600: "#3d52f4",
          700: "#303dd8",
          800: "#2834ad",
          900: "#242f87"
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
