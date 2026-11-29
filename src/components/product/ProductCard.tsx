"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useQuickView } from "@/lib/store/quick-view";
import { formatPrice, cn } from "@/lib/utils";
import { isInStock, isLowStock } from "@/lib/catalogue";
import type { Product } from "@/lib/types";
import { WishlistButton } from "./WishlistButton";

export function ProductCard({ product, index = 0, priority = false }: { product: Product; index?: number; priority?: boolean }) {
  const { locale, dict } = useI18n();
  const openQuickView = useQuickView((s) => s.open);
  const reduce = useReducedMotion();
  const [front, second] = product.images;
  const inStock = isInStock(product);
  const low = isLowStock(product);
  const to = href(locale, `/products/${product.slug}`);

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: Math.min(index, 7) * 0.06 }}
      className="group relative"
    >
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
            <WishlistButton productId={product.id} className="h-9 w-9 justify-center rounded-full bg-ivory/80 backdrop-blur-sm" />
          </div>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); openQuickView(product); }}
            className="absolute inset-x-0 bottom-0 translate-y-full bg-ivory/95 py-3 text-center text-[11px] uppercase tracking-[0.2em] text-green opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm"
          >
            {dict.common.quickView}
          </button>
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-[15px] leading-snug text-green">{product.name[locale]}</h3>
            <p className="mt-1 flex items-center gap-2 text-xs text-stone">
              <span className="inline-block h-2.5 w-2.5 rounded-full border border-line" style={{ backgroundColor: product.color.hex }} aria-hidden />
              {product.color.name[locale]}
              {low && inStock && <span className="text-bordeaux">· {dict.common.lowStock}</span>}
            </p>
          </div>
          <p className="font-latin text-sm text-green">{formatPrice(product.price, locale)}</p>
        </div>
      </Link>
    </motion.article>
  );
}
