import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#08111f",
        tide: "#0d1b2a",
        foam: "#f5f7fb",
        mint: "#7ce2c3",
        ember: "#ff8c69",
        line: "rgba(148, 163, 184, 0.18)",
      },
      boxShadow: {
        panel: "0 20px 60px rgba(8, 17, 31, 0.18)",
      },
      fontFamily: {
        sans: ["Avenir Next", "Segoe UI", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
