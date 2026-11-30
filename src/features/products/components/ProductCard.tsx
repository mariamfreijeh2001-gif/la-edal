"use client";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useQuickView } from "@/features/products/store/quick-view";
import { formatPrice, cn } from "@/lib/utils";
import { isInStock, isLowStock, colorwayInStock } from "@/features/products/catalogue";
import { useState } from "react";
import type { Product } from "@/types/index";
import { WishlistButton } from "@/features/wishlist/components/WishlistButton";

export function ProductCard({ product, index = 0, priority = false }: { product: Product; index?: number; priority?: boolean }) {
  const { locale, dict } = useI18n();
  const openQuickView = useQuickView((s) => s.open);
  const [preview, setPreview] = useState(product.colorways[0]?.slug);
  const colorway = product.colorways.find((c) => c.slug === preview) ?? product.colorways[0];
  const [front, second] = colorway?.images ?? product.images;
  const inStock = isInStock(product);
  const low = isLowStock(product);
  const to = href(locale, `/products/${product.slug}`);

  return (
    <Reveal as="article" delay={Math.min(index % 4, 3) * 0.06} className="group relative">
      <Link href={to} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-ivory-deep">
          {front && (
            <Image
              src={front.url} alt={front.alt[locale]} fill priority={priority}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn("object-cover transition-all duration-[1200ms] ease-[var(--ease-luxe)]", second ? "group-hover:opacity-0 group-hover:scale-[1.03]" : "group-hover:scale-[1.04]")}
            />
          )}
          {second && (
            <Image
              src={second.url} alt={second.alt[locale]} fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 scale-[1.03] transition-all duration-[1200ms] ease-[var(--ease-luxe)] group-hover:opacity-100 group-hover:scale-100"
            />
          )}
          <div className="absolute start-3 top-3 flex flex-col gap-1.5">
            {product.newArrival && <span className="bg-ivory/90 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-green [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.common.newBadge}</span>}
            {!inStock && <span className="bg-ivory/90 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-bordeaux [dir=rtl]_&:tracking-normal">{dict.common.soldOut}</span>}
          </div>
          <div className="absolute end-2 top-2">
            <WishlistButton productId={product.id} className="h-11 w-11 justify-center rounded-full bg-ivory/80 backdrop-blur-sm lg:h-9 lg:w-9" />
          </div>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); openQuickView(product); }}
            className="absolute inset-x-0 bottom-0 translate-y-full bg-ivory/95 py-3 text-center [@media(hover:none)]:hidden text-[11px] uppercase tracking-[0.2em] text-green opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm"
          >
            {dict.common.quickView}
          </button>
        </div>
        <div className="mt-4 sm:flex sm:items-start sm:justify-between sm:gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-[13px] leading-snug tracking-[0.03em] text-green sm:text-[15px]">{product.name[locale]}</h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone">
              <span className="-ms-1 flex items-center" role="group" aria-label={dict.common.colour}>
                {product.colorways.slice(0, 5).map((c) => (
                  <button
                    key={c.slug} type="button" aria-label={c.name[locale]} aria-pressed={c.slug === colorway.slug}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setPreview(c.slug); }}
                    className="flex h-6 w-6 items-center justify-center"
                  >
                    <span aria-hidden className={cn("block h-3.5 w-3.5 rounded-full border-2 transition-transform group-hover/swatch:scale-110", c.slug === colorway.slug ? "border-green" : "border-ivory shadow-[0_0_0_1px_var(--color-line)]", !colorwayInStock(product, c.slug) && "opacity-50")} style={{ backgroundColor: c.hex }} />
                  </button>
                ))}
              </span>
              <span>{colorway.name[locale]}</span>
              {product.colorways.length > 1 && <span className="hidden text-stone/70 sm:inline">· {product.colorways.length} {dict.product.colours}</span>}
              {low && inStock && <span className="text-bordeaux">· {dict.common.lowStock}</span>}
            </div>
          </div>
          <p className="mt-1.5 shrink-0 font-latin text-[13px] text-green sm:mt-0 sm:text-sm">{formatPrice(product.price, locale)}</p>
        </div>
      </Link>
    </Reveal>
  );
}
