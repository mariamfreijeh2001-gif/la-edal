"use client";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useQuickView } from "@/features/products/store/quick-view";
import { formatPrice, cn } from "@/lib/utils";
import { isInStock, isLowStock } from "@/features/products/catalogue";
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
  const [front, second] = product.images;
  const inStock = isInStock(product);
  const low = isLowStock(product);
  const to = href(locale, `/products/${product.slug}`);
  const colours = product.colorways.length;

  return (
    <article className="group relative" data-index={index}>
      <Link href={to} className="block">
        <div className="sd-clip relative aspect-[3/4] overflow-hidden bg-ivory-deep" data-cursor={dict.common.quickView}>
          {front && (
            <Image
              src={front.url} alt={front.alt[locale]} fill priority={priority} decoding={priority ? "sync" : "async"}
              sizes="(max-width: 640px) 66vw, (max-width: 1024px) 44vw, 25vw"
              className={cn("object-cover transition-opacity duration-500", second && "group-hover:opacity-0")}
            />
          )}
          {/* The second view exists only where hover exists: hidden wrappers are never fetched, so phones download one image per card. */}
          {second && (
            <div className="absolute inset-0 hidden [@media(hover:hover)]:block">
              <Image src={second.url} alt="" fill loading="lazy" sizes="(max-width: 1024px) 44vw, 25vw" className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          )}
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); openQuickView(product); }}
            className="absolute inset-x-0 bottom-0 translate-y-full bg-ivory/95 py-3 text-center text-[11px] uppercase tracking-[0.12em] text-green opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 rtl:tracking-normal rtl:text-sm [@media(hover:none)]:hidden"
          >
            {dict.common.quickView}
          </button>
        </div>
        <div className="mt-3.5">
          {(product.newArrival || !inStock) && (
            <p className={cn("caps-xs mb-1", inStock ? "text-stone" : "text-bordeaux")}>{inStock ? dict.common.newBadge : dict.common.soldOut}</p>
          )}
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-body text-[13px] font-normal normal-case leading-snug tracking-normal text-green">{product.name[locale]}</h3>
            <p className="shrink-0 font-latin text-[13px] text-ink sm:text-sm">{formatPrice(product.price, locale)}</p>
          </div>
          <p className="mt-1 text-xs text-stone">
            {colours > 1 ? `${colours} ${dict.product.colours}` : product.color.name[locale]}
            {low && inStock && <span className="text-bordeaux"> · {dict.common.lowStock}</span>}
          </p>
        </div>
      </Link>
    </article>
  );
}
