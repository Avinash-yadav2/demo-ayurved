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
        ivory: "#FAF8F4",
        linen: "#F2EDE3",
        stoneLine: "#E6DFD3",
        forest: {
          DEFAULT: "#1A362B",
          light: "#264B3C",
          dark: "#12261E",
        },
        sage: "#EBF0EC",
        brass: {
          DEFAULT: "#A67C37",
          light: "#C59E59",
        },
        ink: {
          DEFAULT: "#1C211E",
          muted: "#5A635D",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
