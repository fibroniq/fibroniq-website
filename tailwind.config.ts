import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#004877",
          cyan: "#00adee",
          "navy-dark": "#003459",
          "navy-light": "#005a8e",
          "cyan-dark": "#008bbf",
          "cyan-light": "#33bdf2",
        },
        surface: {
          DEFAULT: "#F8FAFB",
          card: "#FFFFFF",
          muted: "#EFF4F8",
          border: "#DDE6EE",
        },
        text: {
          primary: "#0D1B2A",
          secondary: "#4A6070",
          muted: "#7A95A8",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
