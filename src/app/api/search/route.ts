import { NextResponse } from "next/server";
import { getProvider } from "@/services/data/provider";
import { isLocale } from "@/lib/i18n/config";
import { searchProducts } from "@/features/products/catalogue";
import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().slice(0, 80);
  const localeParam = searchParams.get("locale");
  const locale = isLocale(localeParam) ? localeParam : "en";
  if (q.length < 2) return NextResponse.json([]);
  if (!(await rateLimit("search", 300))) return NextResponse.json([], { status: 429 });
  const provider = await getProvider();
  const [products, categories] = await Promise.all([provider.listProducts(), provider.listCategories()]);
  const categoryNames = Object.fromEntries(categories.map((c) => [c.slug, [c.name.en, c.name.ar]]));
  const hits = searchProducts(products, q, { categoryNames }).slice(0, 9).map((p) => ({
    slug: p.slug,
    name: p.name[locale],
    color: p.color.name[locale],
    price: p.price,
    image: p.images[0]?.url ?? "",
    category: p.categorySlug,
  }));
  return NextResponse.json(hits, { headers: { "Cache-Control": "no-store" } });
}
