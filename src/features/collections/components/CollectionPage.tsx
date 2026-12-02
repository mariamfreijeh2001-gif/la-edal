import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/features/products/components/ProductCard";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";
import { Reveal } from "@/components/motion/Reveal";
import { getDictionary, href, fmt } from "@/lib/i18n";
import { applyFilters, parseFilters } from "@/features/products/catalogue";
import { getProvider } from "@/services/data/provider";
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
  /** Full-bleed photograph behind the title; omit for the quiet ivory header. */
  heroImage?: string;
}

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
  const dressCategories = categories.filter((c) => c.kind === "dresses");
  // Arabic counts agree with the noun: 1 singular, 2 dual, 3–10 plural, 11+ singular accusative.
  const n = products.length;
  const countLabel = n === 1 ? d.shop.result : n === 2 ? d.shop.resultsTwo : n >= 3 && n <= 10 ? fmt(d.shop.resultsFew, { count: n }) : fmt(d.shop.results, { count: n });
  const filterProps = { categories: dressCategories, colors, showCategories: !props.category, priceBounds, resultCount: products.length };

  return (
    <>
      {props.heroImage && !filters.q ? (
        /* The header: a photograph in a fixed-height frame beside the title, so it fits any screen and never
           pushes the dresses far down; on phones a 16:9 frame above the words. */
        <section className="border-b border-line bg-ivory">
          <div className="container-edel grid gap-5 pb-8 pt-5 md:grid-cols-12 md:items-center md:gap-8 md:pb-10 md:pt-6 lg:pt-8">
            <div className="relative order-first aspect-[16/9] overflow-hidden bg-ivory-deep md:order-none md:col-span-7 md:col-start-6 md:aspect-auto md:h-[clamp(300px,42vh,480px)]">
              <Image src={props.heroImage} alt="" fill priority sizes="(max-width: 768px) 100vw, 58vw" className={cn("object-cover", props.heroImage.includes("/campaign-") ? "object-[center_12%]" : "object-[70%_50%]")} />
            </div>
            <div className="md:col-span-5 md:col-start-1 md:row-start-1">
              <div className="max-md:hidden"><Breadcrumbs items={[{ label: d.common.home, href: href(locale, "/") }, props.breadcrumb ?? { label: props.title }]} /></div>
              <p className="eyebrow md:mt-8">{props.eyebrow}</p>
              <h1 className="display-lg mt-2 text-green md:mt-3">{props.title}</h1>
              {props.body && <p className="prose-edel mt-3 max-w-md text-stone max-md:line-clamp-2 md:mt-4">{props.body}</p>}
            </div>
          </div>
        </section>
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
