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
        ink: "#07090D",
        charcoal: "#141A22",
        gold: "#C5A059",
        "gold-bright": "#E0C27A",
        ivory: "#F3EEE4",
        mute: "#B7B3A8",
        navy: "#081422",
        pitch: "#0C1410",
        sand: "#D8C39A",
        mist: "#8EADC0",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Times New Roman", "serif"],
        mincho: ['"Shippori Mincho"', '"Noto Serif JP"', "serif"],
        sans: ['"Shippori Mincho"', '"Noto Serif JP"', "serif"],
        latin: ["Montserrat", "Helvetica Neue", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.28em",
      },
      maxWidth: {
        page: "1180px",
      },
      boxShadow: {
        lift: "0 24px 60px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
