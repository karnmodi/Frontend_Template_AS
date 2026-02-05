import type { Config } from "tailwindcss";
import {
  colors,
  fontFamily,
  fontSize,
  spacing,
  borderRadius,
  boxShadow,
  breakpoints,
} from "./design-tokens";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: { ...colors },
      fontFamily: { ...fontFamily },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Tailwind theme accepts tuple fontSize values
      fontSize: { ...fontSize } as any,
      spacing: { ...spacing },
      borderRadius: { ...borderRadius },
      boxShadow: { ...boxShadow },
      screens: { ...breakpoints },
    },
  },
  plugins: [],
};

export default config;
