import type { Locale, Localized } from "@/lib/types";
import { en, type Dictionary } from "./en";
import { ar } from "./ar";

export type { Dictionary };
export * from "./config";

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
export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
