"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { useRecentlyViewed } from "@/features/products/store/recently-viewed";
import type { Product } from "@/types/index";
import { ProductCard } from "@/features/products/components/ProductCard";

export function RecentlyViewed({ excludeSlug }: { excludeSlug?: string }) {
  const { dict } = useI18n();
  const slugs = useRecentlyViewed((s) => s.slugs).filter((s) => s !== excludeSlug).slice(0, 4);
  const [products, setProducts] = useState<Product[]>([]);
  const key = slugs.join(",");
  useEffect(() => {
    if (!key) { setProducts([]); return; }
    fetch(`/api/products?slugs=${encodeURIComponent(key)}`).then((r) => r.json()).then(setProducts).catch(() => setProducts([]));
  }, [key]);
  if (!products.length) return null;
  return (
    <section className="container-edel border-t border-line py-16">
      <p className="eyebrow">{dict.common.recentlyViewed}</p>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6">
        {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </section>
  );
}
