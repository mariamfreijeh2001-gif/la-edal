import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/features/products/components/ProductCard";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";
import { Reveal } from "@/components/motion/Reveal";
import { getDictionary, href, fmt } from "@/lib/i18n";
import { applyFilters, parseFilters } from "@/features/products/catalogue";
import { getProvider } from "@/services/data/provider";
import type { Locale, Product } from "@/types/index";
import { FilterDrawerButton, FilterSidebar, SortSelect } from "@/features/collections/components/FilterPanel";

export interface CollectionPageProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  body?: string;
  heroImage?: string;
  /** Restrict to one category (hides the category filter). */
  category?: string;
  newArrivals?: boolean;
  searchParams: Record<string, string | string[] | undefined>;
  breadcrumb?: { label: string; href?: string };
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
  const priceBounds: [number, number] = [Math.min(...prices, 0), Math.max(...prices, 0)];
  const colors = colorOptions.filter((c) => all.some((p) => p.color.slug === c.slug));
  const dressCategories = categories.filter((c) => c.kind === "dresses");
  // Arabic counts agree with the noun: 1 singular, 2 dual, 3–10 plural, 11+ singular accusative.
  const n = products.length;
  const countLabel = n === 1 ? d.shop.result : n === 2 ? d.shop.resultsTwo : n >= 3 && n <= 10 ? fmt(d.shop.resultsFew, { count: n }) : fmt(d.shop.results, { count: n });
  const filterProps = { categories: dressCategories, colors, showCategories: !props.category, priceBounds, resultCount: products.length };

  return (
    <>
      <section className="relative overflow-hidden bg-green text-ivory">
        {props.heroImage && (
          <>
            <Image src={props.heroImage} alt="" fill sizes="100vw" priority className="object-cover object-[center_30%] opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-r from-green-deep/90 via-green-deep/60 to-green-deep/20 [dir=rtl]_&:bg-gradient-to-l" />
          </>
        )}
        <div className="container-edel relative py-16 lg:py-24">
          <Breadcrumbs light items={[{ label: d.common.home, href: href(locale, "/") }, props.breadcrumb ?? { label: props.title }]} />
          <Reveal className="mt-8 max-w-2xl">
            <p className="eyebrow text-gold-soft">{props.eyebrow}</p>
            <h1 className="display-lg mt-4 text-ivory">{filters.q ? fmt(d.shop.searchFor, { query: filters.q }) : props.title}</h1>
            {props.body && !filters.q && <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">{props.body}</p>}
          </Reveal>
        </div>
      </section>

      <section className="container-edel py-10 lg:py-16">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <p className="whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-stone [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{countLabel}</p>
          <div className="flex items-center gap-5 sm:gap-8">
            <Suspense><FilterDrawerButton {...filterProps} /></Suspense>
            <Suspense><SortSelect /></Suspense>
          </div>
        </div>
        <div className="mt-10 flex gap-12">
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
