"use client";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CloseIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useQuickView } from "@/lib/store/quick-view";
import { formatPrice } from "@/lib/utils";
import type { Size } from "@/lib/types";
import { SizeSelector } from "./SizeSelector";
import { ColorSelector } from "./ColorSelector";
import { getColorway, stockFor } from "@/lib/catalogue";
import { WishlistButton } from "./WishlistButton";
import { useAddToBag } from "./useAddToBag";

export function QuickView() {
  const { locale, dict } = useI18n();
  const { product, close } = useQuickView();
  const addToBag = useAddToBag();
  const [size, setSize] = useState<Size | null>(null);
  const [color, setColor] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { setSize(null); setError(null); setColor(product?.colorways[0]?.slug ?? ""); document.body.style.overflow = product ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [product]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const submit = () => {
    if (!product) return;
    if (!size) { setError(dict.product.selectSize); return; }
    if (addToBag(product, color || product.colorways[0].slug, size)) close();
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button aria-label={dict.nav.close} className="absolute inset-0 bg-green-deep/60 backdrop-blur-[2px]" onClick={close} />
          <motion.div
            role="dialog" aria-modal="true" aria-label={product.name[locale]}
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="gold-frame relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-ivory sm:grid-cols-2"
          >
            <button type="button" aria-label={dict.nav.close} onClick={close} className="absolute end-3 top-3 z-10 rounded-full bg-ivory/80 p-2 text-green"><CloseIcon className="h-5 w-5" /></button>
            <div className="relative aspect-[3/4] max-h-[45vh] bg-ivory-deep sm:max-h-none">
              <Image key={color} src={getColorway(product, color).images[0]?.url ?? ""} alt={getColorway(product, color).images[0]?.alt[locale] ?? ""} fill sizes="(max-width: 640px) 100vw, 448px" className="animate-fade-in object-cover" />
            </div>
            <div className="flex flex-col p-6 sm:p-10">
              <p className="eyebrow">{dict.common.quickView}</p>
              <h2 className="mt-2 font-display text-2xl text-green">{product.name[locale]}</h2>
              <p className="mt-1 text-sm text-stone">{getColorway(product, color).name[locale]}</p>
              <p className="mt-3 font-latin text-lg text-green">{formatPrice(product.price, locale)}</p>
              <p className="mt-5 text-sm leading-relaxed text-stone">{product.description[locale]}</p>
              {product.colorways.length > 1 && (
                <div className="mt-6">
                  <span className="field-label">{dict.common.colour}</span>
                  <ColorSelector compact product={product} value={color || product.colorways[0].slug} size={size} onChange={(slug) => { setColor(slug); if (size && stockFor(product, slug, size) <= 0) { setSize(null); setError(dict.product.notInSizeHint.replace("{size}", size)); } else setError(null); }} />
                </div>
              )}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="field-label mb-0">{dict.common.size}</span>
                  <Link href={href(locale, "/size-guide")} onClick={close} className="text-xs text-stone underline underline-offset-4 hover:text-bordeaux">{dict.product.sizeGuide}</Link>
                </div>
                <SizeSelector product={product} colorSlug={color || product.colorways[0].slug} value={size} onChange={(s) => { setSize(s); setError(null); }} error={error} />
              </div>
              <div className="mt-auto flex flex-col gap-3 pt-8">
                <button type="button" onClick={submit} className="btn-primary w-full">{dict.common.addToBag}</button>
                <div className="flex items-center justify-between">
                  <Link href={href(locale, `/products/${product.slug}`)} onClick={close} className="link-underline text-xs uppercase tracking-[0.18em] text-green [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm">{dict.common.learnMore}</Link>
                  <WishlistButton productId={product.id} labelled />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
