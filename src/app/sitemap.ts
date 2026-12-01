import type { MetadataRoute } from "next";
import { getProvider } from "@/services/data/provider";
import { locales } from "@/lib/i18n/config";
import { SITE_URL, CONTENT_UPDATED } from "@/config/site";

/** Indexable static routes only: noindex pages (size guide, tracking, bag, account…) are left out. */
const staticPaths = ["", "/shop", "/new-arrivals", "/collections", "/about", "/experience", "/contact", "/faq", "/shipping", "/returns", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const provider = await getProvider();
  const [products, categories] = await Promise.all([provider.listProducts(), provider.listCategories()]);
  const paths: Array<{ path: string; lastModified: Date; changeFrequency: "weekly" | "monthly"; priority: number }> = [
    ...staticPaths.map((path) => ({ path, lastModified: new Date(CONTENT_UPDATED), changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.6 })),
    ...categories.filter((c) => c.kind === "dresses").map((c) => ({ path: `/${c.slug}`, lastModified: new Date(CONTENT_UPDATED), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map((p) => ({ path: `/products/${p.slug}`, lastModified: new Date(p.updatedAt), changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
  return paths.flatMap((e) => locales.map((locale) => ({
    url: `${SITE_URL}/${locale}${e.path}`,
    lastModified: e.lastModified,
    changeFrequency: e.changeFrequency,
    priority: e.priority,
    alternates: { languages: { en: `${SITE_URL}/en${e.path}`, ar: `${SITE_URL}/ar${e.path}`, "x-default": `${SITE_URL}/en${e.path}` } },
  })));
}
