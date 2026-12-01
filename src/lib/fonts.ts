import localFont from "next/font/local";

/**
 * Brand typefaces, self-hosted (SIL Open Font License) so builds never depend
 * on Google's servers. Files live in src/styles/fonts.
 *
 * Latin: three faces, which is the ceiling real houses keep to (see
 * docs/research/ANTI_GENERIC_DESIGN_RESEARCH.md §2.1, §3.2).
 *   Castoro Titling — capitals only: wordmark, section titles, product names, ≥ 20 px
 *   Castoro         — its text companion (same designer, same proportions): editorial paragraphs, italics
 *   Jost            — everything functional: navigation, labels, prices, forms, body on product pages
 * Arabic: a Naskh for text and a Kufi for titles, the documented bilingual pairing.
 *   Amiri           — Arabic paragraphs and interface text
 *   Noto Kufi Arabic — Arabic headings and labels (never letter-spaced)
 */
export const castoro = localFont({
  src: "../styles/fonts/castoro-titling-400.woff2",
  weight: "400",
  variable: "--font-castoro",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const castoroText = localFont({
  src: [
    { path: "../styles/fonts/castoro-400.woff2", weight: "400", style: "normal" },
    { path: "../styles/fonts/castoro-italic-400.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-castoro-text",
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

export const notoKufi = localFont({
  src: [
    { path: "../styles/fonts/noto-kufi-arabic-400.woff2", weight: "400", style: "normal" },
    { path: "../styles/fonts/noto-kufi-arabic-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-kufi",
  display: "swap",
  preload: false,
});

export const fontVariables = `${castoro.variable} ${castoroText.variable} ${jost.variable} ${amiri.variable} ${notoKufi.variable}`;
