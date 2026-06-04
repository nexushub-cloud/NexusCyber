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
        cyber: {
          dark: "#06060c",
          card: "rgba(10, 10, 18, 0.65)",
          green: "#00ff66",
          cyan: "#00f0ff",
          magenta: "#ff007f",
          amber: "#ffaa00",
        }
      },
      boxShadow: {
        "neon-green": "0 0 8px rgba(0, 255, 102, 0.6), 0 0 20px rgba(0, 255, 102, 0.2)",
        "neon-cyan": "0 0 8px rgba(0, 240, 255, 0.6), 0 0 20px rgba(0, 240, 255, 0.2)",
        "neon-magenta": "0 0 8px rgba(255, 0, 127, 0.6), 0 0 20px rgba(255, 0, 127, 0.2)",
        "neon-amber": "0 0 8px rgba(255, 170, 0, 0.6), 0 0 20px rgba(255, 170, 0, 0.2)",
      }
    },
  },
  plugins: [],
};
export default config;

