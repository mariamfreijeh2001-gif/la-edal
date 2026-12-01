import { getProvider } from "@/services/data/provider";
import { localeMetadata, resolveLocale } from "@/lib/i18n";
import { Hero } from "@/components/editorial/home/Hero";
import { Newsletter } from "@/features/newsletter/components/Newsletter";
import { Campaign, Collections, NewArrivals, Occasions, Services } from "@/components/editorial/home/HomeSections";
import { CollectionRing } from "@/components/editorial/home/CollectionRing";
import { PackagingExperience } from "@/components/three/PackagingExperience";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";

type Params = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Params) => localeMetadata(params, (_, d) => ({ path: "/", title: d.meta.homeTitle, description: d.meta.homeDescription, noSuffix: true }));

/**
 * Home: the gown in the round, then the dresses. Hero (WebGL turn) → new
 * arrivals → the collection ring (drag) → the three collections → occasions
 * → one campaign story → the green box (scroll-driven 3D reveal) → service →
 * newsletter.
 */
export default async function HomePage({ params }: Params) {
  const locale = await resolveLocale(params);
  const provider = await getProvider();
  const [content, categories, newArrivals] = await Promise.all([
    provider.getContent(),
    provider.listCategories(),
    provider.listProducts({ newArrivals: true }),
  ]);
  const banner = content.banners.find((b) => b.active) ?? content.banners[0];
  const dressCategories = categories.filter((c) => c.kind === "dresses");

  return (
    <>
      <Hero banner={banner} locale={locale} />
      <NewArrivals locale={locale} products={newArrivals} />
      <CollectionRing products={newArrivals} />
      <Collections locale={locale} categories={dressCategories} />
      <Occasions locale={locale} />
      <Campaign locale={locale} />
      <PackagingExperience />
      <Services locale={locale} />
      <Newsletter />
      <QuickView />
    </>
  );
}
