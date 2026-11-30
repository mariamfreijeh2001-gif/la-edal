import { getProvider } from "@/services/data/provider";
import { localeMetadata, resolveLocale } from "@/lib/i18n";
import { Hero } from "@/components/editorial/home/Hero";
import { Newsletter } from "@/features/newsletter/components/Newsletter";
import { BrandIntro, Campaign, DetailsReel, DressForTheMoment, LatestRail, NewArrivals, Philosophy, Services, ShopByCollection } from "@/components/editorial/home/HomeSections";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";
import { CollectionRing } from "@/components/editorial/home/CollectionRing";
import { PackagingExperience } from "@/components/three/PackagingExperience";
import { Chapter, ChapterMark } from "@/components/editorial/home/Chapter";
import { getDictionary } from "@/lib/i18n";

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
  const d = getDictionary(locale);
  const ch = d.home.chapters;

  /* The homepage reads as an editorial journey in seven chapters:
     01 arrival · 02 philosophy · 03 collections · 04 the latest edit ·
     05 fashion story · 06 the signature reveal · 07 the world of LA EDEL. */
  return (
    <>
      <Chapter id="arrival">
        <Hero banner={banner} locale={locale} />
        {/* Phones: the newest dresses one swipe below the hero (the desktop journey reaches them in chapter 04). */}
        <div className="container-edel"><LatestRail products={newArrivals.slice(0, 8)} title={d.home.newEyebrow} locale={locale} /></div>
      </Chapter>
      <Chapter id="philosophy">
        <ChapterMark number="02" title={ch[1]} />
        <BrandIntro locale={locale} />
      </Chapter>
      <Chapter id="collections">
        <ChapterMark number="03" title={ch[2]} tone="dark" className="bg-green" />
        <ShopByCollection locale={locale} categories={dressCategories} />
        <DressForTheMoment locale={locale} />
      </Chapter>
      <Chapter id="latest">
        <ChapterMark number="04" title={ch[3]} tone="dark" className="bg-green-deep" />
        <div className="hidden md:block"><CollectionRing products={newArrivals} /></div>
        <NewArrivals locale={locale} products={newArrivals.slice(0, 5)} mobileRail={false} />
      </Chapter>
      <Chapter id="story">
        <ChapterMark number="05" title={ch[4]} tone="dark" className="bg-green" />
        <Campaign locale={locale} />
        <DetailsReel locale={locale} />
      </Chapter>
      <Chapter id="reveal">
        <PackagingExperience chapter={{ number: "06", title: ch[5] }} />
      </Chapter>
      <Chapter id="world">
        <ChapterMark number="07" title={ch[6]} />
        <Services locale={locale} />
        <Philosophy locale={locale} />
        <Newsletter />
      </Chapter>
      <QuickView />
    </>
  );
}
