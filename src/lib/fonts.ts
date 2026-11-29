import { Castoro_Titling, Jost, Amiri, Cormorant_Garamond } from "next/font/google";

export const castoro = Castoro_Titling({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-castoro",
  display: "swap",
});

export const jost = Jost({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const amiri = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  variable: "--font-amiri",
  display: "swap",
  preload: false, // loaded on demand by Arabic pages only
});

/** Italian editorial accent: an italic serif for whispered phrases and numerals. */
export const cormorant = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

export const fontVariables = `${castoro.variable} ${jost.variable} ${amiri.variable} ${cormorant.variable}`;
