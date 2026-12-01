import { getProvider } from "@/services/data/provider";
import { localeMetadata, resolveLocale } from "@/lib/i18n";
import { Hero } from "@/components/editorial/home/Hero";
import { Newsletter } from "@/features/newsletter/components/Newsletter";
import { Campaign, Collections, NewArrivals, Occasions, Services } from "@/components/editorial/home/HomeSections";
import { PackagingExperience } from "@/components/three/PackagingExperience";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";

type Params = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Params) => localeMetadata(params, (_, d) => ({ path: "/", title: d.meta.homeTitle, description: d.meta.homeDescription, noSuffix: true }));

/**
 * Home: a photograph, then the dresses. Hero → new arrivals (a rail of
 * product cards, ivory) → the three collections (photographs on green) →
 * the occasions (a showcase with a selector, ivory) → one campaign story
 * (green) → services (ivory) → the green box (scroll-driven 3D reveal) →
 * newsletter. Ivory and green alternate, and no two neighbours share a shape.
 */
export default async function HomePage({ params }: Params) {
  const locale = await resolveLocale(params);
  const provider = await getProvider();
  const [content, categories, newArrivals, allProducts] = await Promise.all([
    provider.getContent(),
    provider.listCategories(),
    provider.listProducts({ newArrivals: true }),
    provider.listProducts(),
  ]);
  const counts: Record<string, number> = {};
  for (const p of allProducts) counts[p.categorySlug] = (counts[p.categorySlug] ?? 0) + 1;
  const banner = content.banners.find((b) => b.active) ?? content.banners[0];
  const dressCategories = categories.filter((c) => c.kind === "dresses");

  return (
    <>
      <Hero banner={banner} locale={locale} />
      <NewArrivals locale={locale} products={newArrivals} />
      <Collections locale={locale} categories={dressCategories} counts={counts} />
      <Occasions locale={locale} />
      <Campaign locale={locale} />
      <Services locale={locale} />
      <PackagingExperience />
      <Newsletter />
      <QuickView />
    </>
  );
}
