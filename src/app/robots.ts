import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/seo/metadata";

/**
 * The demonstration site stays out of search engines until real products and
 * business information are approved: set NEXT_PUBLIC_ALLOW_INDEXING=true to open it.
 */
export default function robots(): MetadataRoute.Robots {
  if (!ALLOW_INDEXING) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/*/checkout", "/*/bag", "/*/account", "/*/wishlist", "/*/order-confirmation"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
