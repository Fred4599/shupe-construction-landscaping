import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#76C043",
        "primary-hover": "#A4D65E",
        accent: "#76C043",
        surface: "#F5F5F0",
        "royal-blue": "#1A5AAB",
        "sky-blue": "#3BA4DC",
        "deep-navy": "#0E2F5A",
        charcoal: "#2C2C2C",
      },
      fontFamily: {
        display: ["Montserrat", "Helvetica Neue", "Arial", "sans-serif"],
        body: ["Open Sans", "Segoe UI", "Roboto", "sans-serif"],
        accent: ["Playfair Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
