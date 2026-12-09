import Link from "next/link";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ListingHero } from "@/features/collections/components/ListingHero";
import { ProductCard } from "@/features/products/components/ProductCard";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";
import { Reveal } from "@/components/motion/Reveal";
import { getDictionary, href, fmt } from "@/lib/i18n";
import { applyFilters, parseFilters } from "@/features/products/catalogue";
import { getProvider } from "@/services/data/provider";
import { childCategories, leafCategories } from "@/features/products/catalogue";
import type { Locale, Product } from "@/types/index";
import { ActiveFilterChips, FilterDrawerButton, FilterSidebar, SortSelect } from "@/features/collections/components/FilterPanel";

export interface CollectionPageProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  body?: string;
  /** Restrict to one category (hides the category filter). */
  category?: string;
  newArrivals?: boolean;
  searchParams: Record<string, string | string[] | undefined>;
  breadcrumb?: { label: string; href?: string };
  /** The category this one sits inside, shown before it in the trail. */
  parentCrumb?: { label: string; href: string };
  /** Full-bleed photograph behind the title; omit for the quiet ivory header. */
  heroImage?: string;
}

/** A portrait photograph for phones where the wide hero is a diptych that would crop to its seam. */
const PHONE_HERO: Record<string, string> = {
  "/assets/campaigns/hero-white.webp": "/assets/campaigns/hero-white-phone.webp",
  // The owner's wide pictures of the gowns on models (9 December 2026) each have a portrait cut around the figures for phones.
  ...Object.fromEntries(["hero-evening", "hero-capes", "hero-strapless", "hero-all", "hero-new"].map((n) => [`/assets/campaigns/owner/${n}.webp`, `/assets/campaigns/owner/${n}-phone.webp`])),
};

export async function CollectionPage(props: CollectionPageProps) {
  const { locale, searchParams } = props;
  const d = getDictionary(locale);
  const provider = await getProvider();
  const [all, categories, colorOptions] = await Promise.all([
    provider.listProducts({ category: props.category, newArrivals: props.newArrivals }),
    provider.listCategories(),
    provider.listColorOptions(),
  ]);
  const filters = parseFilters(searchParams);
  const products: Product[] = applyFilters(all, filters);
  const prices = all.map((p) => p.price);
  const priceBounds: [number, number] = prices.length ? [Math.min(...prices), Math.max(...prices)] : [0, 0];
  const colors = colorOptions.filter((c) => all.some((p) => p.color.slug === c.slug));
  // The filter lists the categories that hold gowns; on a parent category's page it lists the ones inside it.
  const leaves = leafCategories(categories.filter((c) => c.kind === "dresses"));
  const children = props.category ? childCategories(leaves, props.category) : [];
  const dressCategories = children.length ? children : leaves;
  // Arabic counts agree with the noun: 1 singular, 2 dual, 3–10 plural, 11+ singular accusative.
  const n = products.length;
  const countLabel = n === 1 ? d.shop.result : n === 2 ? d.shop.resultsTwo : n >= 3 && n <= 10 ? fmt(d.shop.resultsFew, { count: n }) : fmt(d.shop.results, { count: n });
  const filterProps = { categories: dressCategories, colors, showCategories: !props.category || children.length > 0, priceBounds, resultCount: products.length };

  return (
    <>
      {props.heroImage && !filters.q ? (
        <ListingHero
          image={props.heroImage} imagePhone={PHONE_HERO[props.heroImage]} eyebrow={props.eyebrow} title={props.title} body={props.body} count={countLabel}
          focus={/hero-(all|new|evening|day)\.webp$/.test(props.heroImage) ? "78%" : "50%"}
          crumbs={[{ label: d.common.home, href: href(locale, "/") }, ...(props.parentCrumb ? [props.parentCrumb] : []), props.breadcrumb ?? { label: props.title }]}
        />
      ) : (
        <section className="bg-ivory">
          <div className="container-edel pt-4 pb-2 lg:pt-8 lg:pb-4">
            <div className="max-md:hidden"><Breadcrumbs items={[{ label: d.common.home, href: href(locale, "/") }, props.breadcrumb ?? { label: props.title }]} /></div>
            <Reveal className="mt-2 max-w-2xl md:mt-8 lg:mt-10">
              <p className="eyebrow">{props.eyebrow}</p>
              <h1 className="display-md mt-2 text-green md:mt-3">{filters.q ? fmt(d.shop.searchFor, { query: filters.q }) : props.title}</h1>
              {props.body && !filters.q && <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone max-md:line-clamp-2 md:mt-4">{props.body}</p>}
            </Reveal>
          </div>
        </section>
      )}

      <section className="container-edel py-4 lg:py-10">
        <div className="sticky top-16 z-10 -mx-5 flex items-center justify-between border-b border-line bg-ivory/95 px-5 py-3 backdrop-blur-sm sm:mx-0 sm:px-0 lg:static lg:bg-transparent lg:pb-5 lg:pt-0 lg:backdrop-blur-none">
          <p className="whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-stone max-[360px]:hidden rtl:tracking-normal rtl:text-xs">{countLabel}</p>
          <div className="flex items-center gap-5 sm:gap-8">
            <Suspense><FilterDrawerButton {...filterProps} /></Suspense>
            <Suspense><SortSelect /></Suspense>
          </div>
        </div>
        <Suspense><ActiveFilterChips categories={dressCategories} colors={colors} /></Suspense>
        <div className="mt-8 flex gap-12 lg:mt-10">
          <Suspense><FilterSidebar {...filterProps} /></Suspense>
          <div className="min-w-0 flex-1">
            <h2 className="sr-only">{countLabel}</h2>
            {products.length === 0 ? (
              <div className="flex flex-col items-center py-24 text-center">
                <p className="font-display text-2xl text-green">{d.shop.empty}</p>
                <p className="mt-3 max-w-sm text-sm text-stone">{d.shop.emptyHint}</p>
                <Link href={href(locale, "/shop")} className="btn-outline mt-8">{d.common.viewAll}</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6 lg:gap-y-14 xl:grid-cols-3 2xl:grid-cols-4">
                {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} priority={i < 3} />)}
              </div>
            )}
          </div>
        </div>
      </section>
      <QuickView />
    </>
  );
}
