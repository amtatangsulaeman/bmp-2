import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "off-white": "#f7f7f7",
        ink: "#16202a",
        "ink-soft": "#5c6470",
        "footer-dark": "#111111",
        // Brand palette — PT Bintang Meranti Persada
        "haven-blue": "#215eb8", // brand blue (primary)
        "bmp-blue": "#215eb8",
        "bmp-red": "#ed2d33",
        "bmp-gold": "#c49a4a",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-gabarito)", "var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};

export default config;
