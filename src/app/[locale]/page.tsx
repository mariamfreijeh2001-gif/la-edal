import { getProvider } from "@/services/data/provider";
import { localeMetadata, resolveLocale } from "@/lib/i18n";
import { Hero } from "@/components/editorial/home/Hero";
import { Newsletter } from "@/features/newsletter/components/Newsletter";
import { Campaign, Collections, NewArrivals, Occasions, Packaging, Services } from "@/components/editorial/home/HomeSections";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";

type Params = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Params) => localeMetadata(params, (_, d) => ({ path: "/", title: d.meta.homeTitle, description: d.meta.homeDescription, noSuffix: true }));

/**
 * Home: a photograph, then the dresses. Hero → new arrivals → the three
 * collections → occasions → one campaign story → the green box → service →
 * newsletter. About five phone screens, not twelve.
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
      <Collections locale={locale} categories={dressCategories} />
      <Occasions locale={locale} />
      <Campaign locale={locale} />
      <Packaging locale={locale} />
      <Services locale={locale} />
      <Newsletter />
      <QuickView />
    </>
  );
}
