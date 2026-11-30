import type { Locale, Localized } from "@/types/index";
import { en, type Dictionary } from "@/messages/en";
import { ar } from "@/messages/ar";

export type { Dictionary };
export * from "@/lib/i18n/config";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}

/** Pick the localised string from a {en, ar} pair. */
export function L(value: Localized | undefined | null, locale: Locale): string {
  if (!value) return "";
  return value[locale] || value.en || "";
}

/** Replace {placeholders} in a dictionary string. */
/** Section numerals: Roman in Latin pages, Arabic-Indic in Arabic pages (never Latin leftovers in RTL). */
export function numeral(index: number, locale: Locale) {
  return locale === "ar" ? ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨"][index] ?? String(index + 1) : ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"][index] ?? String(index + 1);
}

export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
export { resolveLocale, localeMetadata } from "./route";
