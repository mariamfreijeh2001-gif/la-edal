import { getProvider } from "@/services/data/provider";
import { localeMetadata, resolveLocale } from "@/lib/i18n";
import { Hero } from "@/components/editorial/home/Hero";
import { Newsletter } from "@/features/newsletter/components/Newsletter";
import { BrandIntro, Campaign, DetailsReel, DressForTheMoment, NewArrivals, Philosophy, Services, ShopByCollection, SignatureMarquee } from "@/components/editorial/home/HomeSections";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";
import { CollectionRing } from "@/components/editorial/home/CollectionRing";
import { PackagingExperience } from "@/components/three/PackagingExperience";

type Params = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Params) => localeMetadata(params, (_, d) => ({ path: "/", title: d.meta.homeTitle, description: d.meta.homeDescription, noSuffix: true }));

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
      <SignatureMarquee locale={locale} />
      <BrandIntro locale={locale} />
      <CollectionRing products={newArrivals} />
      <ShopByCollection locale={locale} categories={dressCategories} />
      <DressForTheMoment locale={locale} />
      <NewArrivals locale={locale} products={newArrivals.slice(0, 5)} />
      <Campaign locale={locale} />
      <DetailsReel locale={locale} />
      <PackagingExperience />
      <Services locale={locale} />
      <Philosophy locale={locale} />
      <Newsletter />
      <QuickView />
    </>
  );
}
