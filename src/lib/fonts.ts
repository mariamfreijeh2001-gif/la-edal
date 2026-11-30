import localFont from "next/font/local";

/**
 * Brand typefaces, self-hosted (SIL Open Font License) so builds never depend
 * on Google's servers. Files live in src/styles/fonts.
 *   Castoro Titling — wordmark, monogram, titles
 *   Jost — body, navigation, prices, interface
 *   Amiri — Arabic
 *   Cormorant Garamond italic — editorial accent phrases and numerals
 */
export const castoro = localFont({
  src: "../styles/fonts/castoro-titling-400.woff2",
  weight: "400",
  variable: "--font-castoro",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const jost = localFont({
  src: [
    { path: "../styles/fonts/jost-300.woff2", weight: "300", style: "normal" },
    { path: "../styles/fonts/jost-400.woff2", weight: "400", style: "normal" },
    { path: "../styles/fonts/jost-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jost",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const amiri = localFont({
  src: [
    { path: "../styles/fonts/amiri-400.woff2", weight: "400", style: "normal" },
    { path: "../styles/fonts/amiri-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-amiri",
  display: "swap",
  preload: false, // loaded on demand by Arabic pages only
});

export const cormorant = localFont({
  src: [
    { path: "../styles/fonts/cormorant-garamond-italic-400.woff2", weight: "400", style: "italic" },
    { path: "../styles/fonts/cormorant-garamond-italic-500.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

export const fontVariables = `${castoro.variable} ${jost.variable} ${amiri.variable} ${cormorant.variable}`;
