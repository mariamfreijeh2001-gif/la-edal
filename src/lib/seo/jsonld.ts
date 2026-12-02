import type { Locale, Product, SiteSettings } from "@/types/index";
import { SITE_URL, ALLOW_INDEXING } from "@/lib/seo/metadata";

export function organisationJsonLd(settings: SiteSettings) {
  const sameAs = [settings.social.instagram, settings.social.tiktok, settings.social.snapchat, settings.social.pinterest].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "LA EDEL",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/brand/lockup.svg`,
    ...(sameAs.length ? { sameAs } : {}),
    ...(settings.business.email ? { email: settings.business.email } : {}),
    address: { "@type": "PostalAddress", addressLocality: settings.business.city || "Doha", addressCountry: "QA" },
  };
}

/**
 * Product structured data. Returned only when indexing is enabled so sample
 * inventory and test prices are never published as live commercial data.
 */
export function productJsonLd(product: Product, locale: Locale) {
  if (!ALLOW_INDEXING) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[locale],
    description: product.description[locale],
    sku: product.sku,
    brand: { "@type": "Brand", name: "LA EDEL" },
    image: product.images.map((i) => (i.url.startsWith("http") ? i.url : `${SITE_URL}${i.url}`)),
    color: product.colorways.map((c) => c.name[locale]).join(", "),
    inLanguage: locale === "ar" ? "ar-QA" : "en-QA",
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/${locale}/products/${product.slug}`,
      priceCurrency: "QAR",
      price: product.price,
      availability: product.variants.some((v) => v.stock > 0) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

/** Breadcrumb trail; the last item may omit `url` (the current page). */
export function breadcrumbJsonLd(items: Array<{ name: string; url?: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, ...(it.url ? { item: `${SITE_URL}${it.url}` } : {}) })),
  };
}

/**
 * The "Our story" page as an AboutPage whose subject is the Organization
 * declared once in the layout (linked by @id, not repeated). Only facts the
 * page itself states.
 */
export function aboutPageJsonLd(locale: Locale, page: { path: string; name: string; description: string; image: string; home: string; crumb: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}${page.path}#webpage`,
    url: `${SITE_URL}${page.path}`,
    name: page.name,
    description: page.description,
    inLanguage: locale,
    primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${page.image}` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: page.home, item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: page.crumb, item: `${SITE_URL}${page.path}` },
      ],
    },
    about: { "@id": `${SITE_URL}/#organization` },
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };
}
