import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "./index";
import { isLocale } from "./config";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/types";
import { pageMetadata } from "@/lib/seo/metadata";

type Params = Promise<{ locale: string } & Record<string, string | undefined>>;

/** Resolves and validates the locale segment of a route; 404s on anything else. */
export async function resolveLocale(params: Params): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

export interface RouteMeta { path: string; title: string; description: string; image?: string; noSuffix?: boolean; noindex?: boolean }

/** Builds bilingual page metadata from the dictionary; replaces the per-page generateMetadata boilerplate. */
export async function localeMetadata(params: Params, build: (locale: Locale, dict: Dictionary) => RouteMeta): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = build(locale, getDictionary(locale));
  const meta = pageMetadata({ locale, path: m.path, title: m.title, description: m.description, image: m.image, noSuffix: m.noSuffix });
  return m.noindex ? { ...meta, robots: { index: false, follow: false } } : meta;
}
