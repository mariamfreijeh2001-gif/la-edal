"use client";
import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Typography";
import { useToast } from "@/components/ui/Toast";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n";
import { useQuickView } from "@/features/products/store/quick-view";
import { getColorway, stockFor } from "@/features/products/catalogue";
import type { Product, Size } from "@/types/index";
import { SizeSelector } from "@/features/products/components/SizeSelector";
import { ColorSelector } from "@/features/products/components/ColorSelector";
import { WishlistButton } from "@/features/wishlist/components/WishlistButton";
import { useAddToBag } from "@/features/cart/hooks/useAddToBag";

export function QuickView() {
  const { locale, dict } = useI18n();
  const { product, close } = useQuickView();
  const addToBag = useAddToBag();
  const toast = useToast((s) => s.push);
  const [size, setSize] = useState<Size | null>(null);
  const [color, setColor] = useState("");
  const [error, setError] = useState<string | null>(null);
  // keep the last product while the dialog animates closed
  const [shown, setShown] = useState<Product | null>(null);
  useEffect(() => { if (product) { setShown(product); setSize(null); setError(null); setColor(product.colorways[0]?.slug ?? ""); } }, [product]);
  const onClose = useCallback(() => close(), [close]);

  const p = shown;
  const colorway = p ? getColorway(p, color) : null;
  const submit = () => {
    if (!p) return;
    if (!size) { setError(dict.product.selectSize); return; }
    const r = addToBag(p, color || p.colorways[0].slug, size);
    if (r === "added") { toast(fmt(dict.common.addedToBag, { name: p.name[locale] })); close(); }
    else if (r === "max") toast(dict.product.maxInBag, "info");
  };

  return (
    <Dialog open={Boolean(product)} onClose={onClose} label={p?.name[locale] ?? dict.common.quickView} closeLabel={dict.nav.close} className="grid max-h-[92vh] grid-cols-1 overflow-y-auto sm:grid-cols-2">
      {p && colorway && (
        <>
          <div className="relative aspect-[3/4] max-h-[45vh] bg-ivory-deep sm:max-h-none">
            <Image key={colorway.slug} src={colorway.images[0]?.url ?? ""} alt={colorway.images[0]?.alt[locale] ?? ""} fill sizes="(max-width: 640px) 100vw, 448px" className="animate-fade-in object-cover" />
          </div>
          <div className="flex flex-col p-6 sm:p-10">
            <p className="eyebrow">{dict.common.quickView}</p>
            <h2 className="mt-2 font-display text-2xl text-green">{p.name[locale]}</h2>
            <p className="mt-1 text-sm text-stone">{colorway.name[locale]}</p>
            <Price amount={p.price} locale={locale} className="mt-3 text-lg text-green" />
            <p className="mt-5 text-sm leading-relaxed text-stone">{p.description[locale]}</p>
            {p.colorways.length > 1 && (
              <div className="mt-6">
                <span className="field-label">{dict.common.colour}</span>
                <ColorSelector compact product={p} value={color || p.colorways[0].slug} size={size} onChange={(slug) => { setColor(slug); if (size && stockFor(p, slug, size) <= 0) { setSize(null); setError(dict.product.notInSizeHint.replace("{size}", size)); } else setError(null); }} />
              </div>
            )}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="field-label mb-0">{dict.common.size}</span>
                <Link href={href(locale, "/size-guide")} onClick={close} className="text-xs text-stone underline underline-offset-4 hover:text-bordeaux">{dict.product.sizeGuide}</Link>
              </div>
              <SizeSelector product={p} colorSlug={color || p.colorways[0].slug} value={size} onChange={(s) => { setSize(s); setError(null); }} error={error} />
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <Button onClick={submit} full>{dict.common.addToBag}</Button>
              <div className="flex items-center justify-between">
                <Link href={href(locale, `/products/${p.slug}`)} onClick={close} className="link-underline caps-sm text-green">{dict.common.learnMore}</Link>
                <WishlistButton productId={p.id} labelled />
              </div>
            </div>
          </div>
        </>
      )}
    </Dialog>
  );
}
