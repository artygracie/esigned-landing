import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#137AF1",
        "primary-dark": "#0e5fc4",
      },
    },
  },
  plugins: [],
};

export default config;
