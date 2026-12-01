"use client";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useQuickView } from "@/features/products/store/quick-view";
import { formatPrice, cn } from "@/lib/utils";
import { isInStock, isLowStock, stockFor } from "@/features/products/catalogue";
import { useAddToBag } from "@/features/cart/hooks/useAddToBag";
import { useToast } from "@/components/ui/Toast";
import { fmt } from "@/lib/i18n";
import { SIZES } from "@/types/index";
import type { Product } from "@/types/index";

/**
 * A product card is a photograph, a name and a price. "New" and "Sold out"
 * are 10 px labels above the name, the colour count is a line of text and
 * the second view appears on hover. No pills, no circular buttons, no
 * swatches: the colour choice belongs to the product page.
 */
export function ProductCard({ product, index = 0, priority = false }: { product: Product; index?: number; priority?: boolean }) {
  const { locale, dict } = useI18n();
  const openQuickView = useQuickView((s) => s.open);
  const addToBag = useAddToBag();
  const toast = useToast((s) => s.push);
  const [front, second] = product.images;
  const colorSlug = product.colorways[0]?.slug ?? product.color.slug;
  const sizes = SIZES.filter((z) => product.variants.some((v) => v.size === z));
  const quickAdd = (e: React.MouseEvent, size: (typeof SIZES)[number]) => {
    e.preventDefault(); e.stopPropagation();
    const r = addToBag(product, colorSlug, size);
    if (r === "added") toast(fmt(dict.common.addedToBag, { name: product.name[locale] }));
    else if (r === "max") toast(dict.product.maxInBag, "info");
  };
  const inStock = isInStock(product);
  const low = isLowStock(product);
  const to = href(locale, `/products/${product.slug}`);
  const colours = product.colorways.length;

  return (
    <article className="group relative" data-index={index}>
      <Link href={to} className="block">
        <div className="sd-clip relative aspect-[3/4] overflow-hidden bg-ivory-deep">
          {front && (
            <Image
              src={front.url} alt={front.alt[locale]} fill priority={priority} decoding={priority ? "sync" : "async"}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 44vw, 25vw"
              className={cn("object-cover transition-opacity duration-500", second && "group-hover:opacity-0")}
            />
          )}
          {/* The second view exists only where hover exists: hidden wrappers are never fetched, so phones download one image per card. */}
          {second && (
            <div className="absolute inset-0 hidden [@media(hover:hover)]:block">
              <Image src={second.url} alt="" fill loading="lazy" sizes="(max-width: 1024px) 44vw, 25vw" className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          )}
          {/* Quick add, on hover: the sizes in stock add the default colour straight to the bag; the quick view opens for anything else. */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ivory/95 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 [@media(hover:none)]:hidden">
            <div className="flex items-center justify-between gap-3 px-4 py-2.5">
              <span className="caps-xs text-stone">{inStock ? dict.common.addToBag : dict.common.soldOut}</span>
              <span className="flex items-center gap-1" role="group" aria-label={dict.common.size}>
                {sizes.map((z) => {
                  const out = stockFor(product, colorSlug, z) <= 0;
                  return <button key={z} type="button" disabled={out} aria-label={`${dict.common.addToBag} · ${z}`} onClick={(e) => quickAdd(e, z)} className={cn("min-h-9 min-w-9 border border-transparent px-2 font-latin text-xs text-green transition-colors duration-150 hover:border-green", out && "cursor-not-allowed text-stone/50 line-through hover:border-transparent")}>{z}</button>;
                })}
              </span>
              <button type="button" onClick={(e) => { e.preventDefault(); openQuickView(product); }} className="caps-xs text-green underline-offset-4 hover:text-bordeaux hover:underline">{dict.common.quickView}</button>
            </div>
          </div>
        </div>
        <div className="mt-3.5">
          {(product.newArrival || !inStock) && (
            <p className={cn("caps-xs mb-1", inStock ? "text-stone" : "text-bordeaux")}>{inStock ? dict.common.newBadge : dict.common.soldOut}</p>
          )}
          {/* A stacked caption, the same on every screen: the name, then the price with the colour count, then the action on touch screens. */}
          <h3 className="font-body text-[13px] font-normal normal-case leading-snug tracking-normal text-green">{product.name[locale]}</h3>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-xs text-stone">
            <span className="font-latin text-[13px] text-ink sm:text-sm">{formatPrice(product.price, locale)}</span>
            <span>{colours > 1 ? `${colours} ${dict.product.colours}` : product.color.name[locale]}</span>
            {low && inStock && <span className="text-bordeaux">{dict.common.lowStock}</span>}
          </p>
          {/* Touch screens have no hover: a plain link opens the quick view with its size picker. */}
          {inStock && <button type="button" onClick={(e) => { e.preventDefault(); openQuickView(product); }} className="caps-xs mt-2.5 inline-block min-h-6 text-green underline underline-offset-4 [@media(hover:hover)]:hidden">{dict.common.addToBag}</button>}
        </div>
      </Link>
    </article>
  );
}
