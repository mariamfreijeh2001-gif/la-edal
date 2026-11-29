"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MinusIcon, PlusIcon, RulerIcon, TruckIcon, CheckIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useRecentlyViewed } from "@/lib/store/recently-viewed";
import { formatPrice } from "@/lib/utils";
import type { Product, Size } from "@/lib/types";
import { SizeSelector } from "./SizeSelector";
import { WishlistButton } from "./WishlistButton";
import { useAddToBag } from "./useAddToBag";

export function PurchasePanel({ product }: { product: Product }) {
  const { locale, dict } = useI18n();
  const router = useRouter();
  const addToBag = useAddToBag();
  const push = useRecentlyViewed((s) => s.push);
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const inStock = product.variants.some((v) => v.stock > 0);
  const maxQty = size ? Math.min(10, product.variants.find((v) => v.size === size)?.stock ?? 1) : 10;

  useEffect(() => { push(product.slug); }, [product.slug, push]);

  const validate = () => { if (!size) { setError(dict.product.selectSize); return false; } return true; };
  const onAdd = () => {
    if (!validate() || !size) return;
    if (addToBag(product, size, qty)) { setAdded(true); setTimeout(() => setAdded(false), 2200); }
  };
  const onBuy = () => {
    if (!validate() || !size) return;
    if (addToBag(product, size, qty)) router.push(href(locale, "/checkout"));
  };

  return (
    <div>
      <p className="eyebrow">{product.categorySlug.replace(/-/g, " ")}</p>
      <h1 className="display-md mt-3 text-green">{product.name[locale]}</h1>
      <div className="mt-4 flex items-center justify-between">
        <p className="font-latin text-xl text-green">{formatPrice(product.price, locale)}</p>
        <p className="text-xs text-stone">{dict.product.sku} <span className="font-latin">{product.sku}</span></p>
      </div>
      <div className="gold-rule mt-6" />

      <div className="mt-7">
        <p className="field-label flex items-center gap-2">{dict.product.colourLabel}<span className="normal-case tracking-normal text-stone">— {product.color.name[locale]}</span></p>
        <span className="inline-block h-8 w-8 rounded-full border-2 border-ivory shadow-[0_0_0_1px_var(--color-line)]" style={{ backgroundColor: product.color.hex }} aria-label={product.color.name[locale]} />
      </div>

      <div className="mt-7">
        <div className="mb-2 flex items-center justify-between">
          <span className="field-label mb-0">{dict.common.size}</span>
          <Link href={href(locale, "/size-guide")} className="inline-flex items-center gap-1.5 text-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline"><RulerIcon className="h-4 w-4" />{dict.common.findYourSize}</Link>
        </div>
        <SizeSelector product={product} value={size} onChange={(s) => { setSize(s); setError(null); setQty(1); }} error={error} />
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
          <AnimatePresence mode="wait" initial={false}>
            {added ? (
              <motion.span key="added" className="inline-flex items-center gap-2" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}><CheckIcon className="h-4 w-4" />{dict.product.added}</motion.span>
            ) : (
              <motion.span key="add" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>{inStock ? dict.common.addToBag : dict.common.soldOut}</motion.span>
            )}
          </AnimatePresence>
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
