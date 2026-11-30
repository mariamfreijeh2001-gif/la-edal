import type { MetadataRoute } from "next";
import { getProvider } from "@/services/data/provider";
import { locales } from "@/lib/i18n/config";
import { SITE_URL } from "@/lib/seo/metadata";

const staticPaths = ["", "/shop", "/new-arrivals", "/about", "/experience", "/contact", "/faq", "/size-guide", "/shipping", "/returns", "/privacy", "/terms", "/order-tracking"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const provider = await getProvider();
  const [products, categories] = await Promise.all([provider.listProducts(), provider.listCategories()]);
  const paths = [...staticPaths, ...categories.filter((c) => c.kind === "dresses").map((c) => `/${c.slug}`), ...products.map((p) => `/products/${p.slug}`)];
  const entries: MetadataRoute.Sitemap = [];
  for (const path of paths) {
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path.startsWith("/products") ? "weekly" : "monthly",
        priority: path === "" ? 1 : path.startsWith("/products") ? 0.8 : 0.6,
        alternates: { languages: { en: `${SITE_URL}/en${path}`, ar: `${SITE_URL}/ar${path}` } },
      });
    }
  }
  return entries;
}
