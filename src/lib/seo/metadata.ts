import type { Metadata } from "next";
import type { Locale } from "@/types/index";
import { getDictionary } from "@/lib/i18n";

import { ALLOW_INDEXING, SITE_URL } from "@/config/site";
export { ALLOW_INDEXING, SITE_URL };

export function pageMetadata(opts: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  noSuffix?: boolean;
}): Metadata {
  const d = getDictionary(opts.locale);
  const title = opts.noSuffix ? opts.title : `${opts.title}${d.meta.titleSuffix}`;
  const path = opts.path === "/" ? "" : opts.path;
  const canonical = `${SITE_URL}/${opts.locale}${path}`;
  const image = opts.image ? (opts.image.startsWith("http") ? opts.image : `${SITE_URL}${opts.image}`) : `${SITE_URL}/assets/brand/og-default.jpg`;
  return {
    title,
    description: opts.description,
    alternates: {
      canonical,
      languages: { en: `${SITE_URL}/en${path}`, ar: `${SITE_URL}/ar${path}`, "x-default": `${SITE_URL}/en${path}` },
    },
    openGraph: {
      title, description: opts.description, url: canonical, siteName: "LA EDEL", type: opts.type ?? "website",
      locale: opts.locale === "ar" ? "ar_QA" : "en_QA", alternateLocale: opts.locale === "ar" ? "en_QA" : "ar_QA",
      images: [opts.image ? { url: image, alt: opts.title } : { url: image, width: 1200, height: 630, alt: "LA EDEL" }],
    },
    twitter: { card: "summary_large_image", title, description: opts.description, images: [image] },
    robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
  };
}
