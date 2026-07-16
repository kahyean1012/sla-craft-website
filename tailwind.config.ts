import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./data/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cinnabar: "#8F1D1D",
        vermilion: "#B63A2A",
        imperial: "#C99B42",
        champagne: "#F6EFE2",
        rice: "#FBF7EF",
        ink: "#19130F"
      },
      fontFamily: {
        sans: ["var(--font-noto-sans-sc)", "system-ui", "sans-serif"],
        serif: ["var(--font-noto-serif-sc)", "serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(25, 19, 15, 0.12)"
      },
      backgroundImage: {
        "paper-grain": "radial-gradient(circle at 20% 20%, rgba(201, 155, 66, 0.12), transparent 28%), radial-gradient(circle at 80% 0%, rgba(143, 29, 29, 0.10), transparent 32%)"
      }
    }
  },
  plugins: []
};

export default config;
