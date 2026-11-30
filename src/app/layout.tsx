import type { ReactNode } from "react";

/**
 * Pass-through root layout. The locale segment (`[locale]/layout.tsx`) owns
 * <html lang dir> and <body> because they depend on the language; having a
 * root layout at all keeps Next from wrapping 404 responses in its bare
 * `__next_error__` document, so not-found pages keep the storefront shell.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
