"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MinusIcon, PlusIcon, RulerIcon, TruckIcon, CheckIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useRecentlyViewed } from "@/lib/store/recently-viewed";
import { formatPrice } from "@/lib/utils";
import type { Product, Size } from "@/lib/types";
import { SizeSelector } from "./SizeSelector";
import { ColorSelector } from "./ColorSelector";
import { getColorway, stockFor, colorwayInStock } from "@/lib/catalogue";
import { WishlistButton } from "./WishlistButton";
import { useAddToBag } from "./useAddToBag";

export function PurchasePanel({ product, colorSlug, onColorChange }: { product: Product; colorSlug: string; onColorChange: (slug: string) => void }) {
  const { locale, dict } = useI18n();
  const router = useRouter();
  const addToBag = useAddToBag();
  const push = useRecentlyViewed((s) => s.push);
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const colorway = getColorway(product, colorSlug);
  void colorway;
  const inStock = colorwayInStock(product, colorSlug);
  const maxQty = size ? Math.min(10, stockFor(product, colorSlug, size) || 1) : 10;
  const selectColor = (slug: string) => {
    onColorChange(slug);
    // Size drives colour and colour drives size: if the chosen size is not
    // available in the new colour, clear it so the customer picks again.
    if (size && stockFor(product, slug, size) <= 0) { setSize(null); setError(dict.product.notInSizeHint.replace("{size}", size)); }
    else setError(null);
    setQty(1);
  };

  useEffect(() => { push(product.slug); }, [product.slug, push]);

  const validate = () => { if (!size) { setError(dict.product.selectSize); return false; } return true; };
  const onAdd = () => {
    if (!validate() || !size) return;
    if (addToBag(product, colorSlug, size, qty)) { setAdded(true); setTimeout(() => setAdded(false), 2200); }
  };
  const onBuy = () => {
    if (!validate() || !size) return;
    if (addToBag(product, colorSlug, size, qty)) router.push(href(locale, "/checkout"));
  };

  return (
    <div>
      <p className="eyebrow">{product.categorySlug.replace(/-/g, " ")}</p>
      <h1 className="display-md mt-3 text-green">{product.name[locale]}</h1>
      <div className="mt-4 flex items-center justify-between">
        <p className="font-latin text-xl text-green">{formatPrice(product.price, locale)}</p>
        <p className="text-xs text-stone">{dict.product.sku} <span className="font-latin">{size ? (product.variants.find((v) => v.colorSlug === colorSlug && v.size === size)?.sku ?? product.sku) : product.sku}</span></p>
      </div>
      <div className="gold-rule mt-6" />

      <div className="mt-7">
        <ColorSelector product={product} value={colorSlug} size={size} onChange={selectColor} />
      </div>

      <div className="mt-7">
        <div className="mb-2 flex items-center justify-between">
          <span className="field-label mb-0">{dict.common.size}</span>
          <Link href={href(locale, "/size-guide")} className="inline-flex items-center gap-1.5 text-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline"><RulerIcon className="h-4 w-4" />{dict.common.findYourSize}</Link>
        </div>
        <SizeSelector product={product} colorSlug={colorSlug} value={size} onChange={(s) => { setSize(s); setError(null); setQty(1); }} error={error} />
      </div>

      <div className="mt-7 flex items-center gap-6">
        <span className="field-label mb-0">{dict.common.quantity}</span>
        <div className="inline-flex items-center border border-line">
          <button type="button" aria-label="−" className="p-3 text-green hover:text-bordeaux disabled:opacity-40" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}><MinusIcon className="h-3.5 w-3.5" /></button>
          <span className="w-10 text-center font-latin text-sm">{qty}</span>
          <button type="button" aria-label="+" className="p-3 text-green hover:text-bordeaux disabled:opacity-40" disabled={qty >= maxQty} onClick={() => setQty((q) => Math.min(maxQty, q + 1))}><PlusIcon className="h-3.5 w-3.5" /></button>
        </div>
      </div>

      <div className="mt-8 grid gap-3">
        <button type="button" onClick={onAdd} disabled={!inStock} className="btn-primary relative w-full overflow-hidden">
          <span key={added ? "added" : "add"} className="inline-flex animate-fade-up items-center gap-2 motion-reduce:animate-none" style={{ animationDuration: "0.4s" }}>
            {added ? <><CheckIcon className="h-4 w-4" />{dict.product.added}</> : inStock ? dict.common.addToBag : dict.common.soldOut}
          </span>
        </button>
        <button type="button" onClick={onBuy} disabled={!inStock} className="btn-gold w-full">{dict.common.buyNow}</button>
        <WishlistButton productId={product.id} labelled className="mt-2 justify-center" />
      </div>

      <div className="mt-8 flex items-start gap-3 border-t border-line pt-6 text-xs text-stone">
        <TruckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <p>{dict.product.deliveryNote}</p>
      </div>
    </div>
  );
}
