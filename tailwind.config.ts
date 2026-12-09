import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        "lavender-soft": "#F1F0FE",
        obsidian: {
          DEFAULT: "#0B0F19",
          dark: "#080B12",
          surface: "#131926",
          border: "#1E2638",
        },
        brand: {
          violet: "#7C3AED",
          indigo: "#6366F1",
          emerald: "#10B981",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
