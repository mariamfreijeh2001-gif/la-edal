import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProvider } from "@/lib/data/provider";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { BrandIntro, Campaign, DetailsReel, DressForTheMoment, NewArrivals, Philosophy, Services, ShopByCollection, SignatureMarquee } from "@/components/home/HomeSections";
import { LazyQuickView as QuickView } from "@/components/product/LazyQuickView";
import { CollectionRing } from "@/components/home/CollectionRing";
import { PackagingExperience } from "@/components/three/PackagingExperience";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata({ locale, path: "/", title: d.meta.homeTitle, description: d.meta.homeDescription, noSuffix: true });
}

export default async function HomePage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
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
