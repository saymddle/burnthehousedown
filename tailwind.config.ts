import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        foreground: "#f5ede3",
        ember: "#ff6b1a",
        emberDeep: "#c63d0f",
        smoke: "#b8aca0",
        line: "rgba(245, 237, 227, 0.12)",
      },
      fontFamily: {
        sans: ["var(--font-inter-tight)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        fire: "0 0 40px rgba(255, 107, 26, 0.16)",
      },
      backgroundImage: {
        "fire-radial":
          "radial-gradient(circle at top, rgba(255, 107, 26, 0.24), transparent 42%)",
      },
    },
  },
  plugins: [],
};

export default config;
