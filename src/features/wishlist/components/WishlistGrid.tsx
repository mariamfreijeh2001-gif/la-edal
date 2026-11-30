"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n";
import { useWishlist } from "@/features/wishlist/store";
import type { Product } from "@/types/index";
import { ProductCard } from "@/features/products/components/ProductCard";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";
import { Monogram } from "@/components/brand/Logo";

export function WishlistGrid() {
  const { locale, dict } = useI18n();
  const { ids, hydrated } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const key = ids.join(",");
  useEffect(() => {
    if (!key) { setProducts([]); return; }
    fetch(`/api/products?ids=${encodeURIComponent(key)}`).then((r) => r.json()).then(setProducts).catch(() => setProducts([]));
  }, [key]);

  if (!hydrated) return <div className="py-24" />;
  if (ids.length === 0) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <Monogram className="h-14 w-14 text-gold" />
        <p className="display-md mt-8 text-green">{dict.wishlist.empty}</p>
        <p className="lede mt-4 max-w-md">{dict.wishlist.emptyHint}</p>
        <Link href={href(locale, "/shop")} className="btn-primary mt-10">{dict.common.discoverCollection}</Link>
      </div>
    );
  }
  return (
    <>
      <p className="text-[11px] uppercase tracking-[0.18em] text-stone [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{fmt(dict.wishlist.count, { count: ids.length })}</p>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
      <QuickView />
    </>
  );
}
