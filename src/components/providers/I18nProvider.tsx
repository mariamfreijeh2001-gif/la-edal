"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/types/index";
import type { Dictionary } from "@/messages/en";

type Ctx = { locale: Locale; dict: Dictionary; dir: "rtl" | "ltr" };

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ locale, dict, children }: { locale: Locale; dict: Dictionary; children: ReactNode }) {
  return <I18nContext.Provider value={{ locale, dict, dir: locale === "ar" ? "rtl" : "ltr" }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
