import { Cormorant_Garamond, Manrope, Oswald } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["cyrillic", "cyrillic-ext", "latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["cyrillic", "cyrillic-ext", "latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["cyrillic", "cyrillic-ext", "latin", "latin-ext"],
  variable: "--font-oswald",
  display: "swap",
});

export const fontVariables = `${cormorant.variable} ${manrope.variable} ${oswald.variable}`;
