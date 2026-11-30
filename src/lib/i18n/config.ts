import type { Locale } from "@/types/index";

export const locales: Locale[] = ["en", "ar"];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "la-edel-locale";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "ar";
}

export function dirOf(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

/** Build a localised path: href("ar", "/shop") → "/ar/shop" */
export function href(locale: Locale, path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean === "/" ? "" : clean}`;
}

/** Strip the locale prefix from a pathname. */
export function stripLocale(pathname: string) {
  const m = pathname.match(/^\/(en|ar)(\/.*)?$/);
  return m ? m[2] || "/" : pathname;
}
