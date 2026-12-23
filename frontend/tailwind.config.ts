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
        // Hier sind die Farben definiert, die du in deinem Code verwendest:
        navy: {
          800: "#1e293b", // Beispielwert, passe ihn an dein Design an
          900: "#0f172a",
        },
        accent: {
          DEFAULT: "#f59e0b", // Beispielwert (z.B. ein Gold/Orange-Ton)
          900: "#b45309",
        },
      },
    },
  },
  plugins: [],
};
export default config;