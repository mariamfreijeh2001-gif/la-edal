"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RulerIcon, TruckIcon, CheckIcon, WhatsAppIcon } from "@/components/icons";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useToast } from "@/components/ui/Toast";
import { fmt } from "@/lib/i18n";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useRecentlyViewed } from "@/features/products/store/recently-viewed";
import { formatPrice, cn } from "@/lib/utils";
import type { Product, Size } from "@/types/index";
import { SizeSelector } from "@/features/products/components/SizeSelector";
import { ColorSelector } from "@/features/products/components/ColorSelector";
import { stockFor, colorwayInStock, getColorway } from "@/features/products/catalogue";
import { WishlistButton } from "@/features/wishlist/components/WishlistButton";
import { useAddToBag } from "@/features/cart/hooks/useAddToBag";
import { SITE_URL } from "@/config/site";
import { StickyBar } from "@/components/mobile/StickyBar";
import { Drawer } from "@/components/ui/Drawer";
import { Price } from "@/components/ui/Typography";

export function PurchasePanel({ product, categoryName, whatsapp, colorSlug, onColorChange }: { product: Product; categoryName: string; whatsapp?: string; colorSlug: string; onColorChange: (slug: string) => void }) {
  const { locale, dict } = useI18n();
  const router = useRouter();
  const addToBag = useAddToBag();
  const toast = useToast((s) => s.push);
  const push = useRecentlyViewed((s) => s.push);
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [sheet, setSheet] = useState(false);
  const addRef = useRef<HTMLButtonElement>(null);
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
    if (!size) { setError(dict.product.selectSize); if (window.matchMedia("(max-width: 1023px)").matches) setSheet(true); return; }
    if (!validate()) return;
    const r = addToBag(product, colorSlug, size, qty);
    if (r === "added") { setAdded(true); toast(fmt(dict.common.addedToBag, { name: product.name[locale] })); setTimeout(() => setAdded(false), 2200); }
    else if (r === "max") toast(dict.product.maxInBag, "info");
  };
  const onBuy = () => {
    if (!validate() || !size) return;
    // Straight to the checkout form: the drawer must not open on top of it.
    const r = addToBag(product, colorSlug, size, qty, { open: false });
    if (r === "added" || r === "max") router.push(href(locale, "/checkout"));
  };

  return (
    <div>
      <p className="eyebrow">{categoryName}</p>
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
        <QuantityStepper value={qty} max={maxQty} onChange={setQty} decreaseLabel={dict.common.decrease} increaseLabel={dict.common.increase} />
        {size && stockFor(product, colorSlug, size) > 0 && stockFor(product, colorSlug, size) <= 3 && <span className="text-xs text-bordeaux">{fmt(dict.product.onlyLeft, { count: stockFor(product, colorSlug, size) })}</span>}
      </div>

      <div className="mt-8 grid gap-3">
        <button ref={addRef} type="button" onClick={onAdd} disabled={!inStock} className="btn-primary relative w-full overflow-hidden">
          <span key={added ? "added" : "add"} className="inline-flex animate-fade-up items-center gap-2 motion-reduce:animate-none" style={{ animationDuration: "0.4s" }}>
            {added ? <><CheckIcon className="h-4 w-4" />{dict.product.added}</> : inStock ? dict.common.addToBag : dict.common.soldOut}
          </span>
        </button>
        <button type="button" onClick={onBuy} disabled={!inStock} className="btn-outline w-full">{dict.common.buyNow}</button>
        <WishlistButton productId={product.id} labelled className="mt-2 justify-center" />
      </div>

      {whatsapp && (
        // A quiet hand-off to a human, prefilled with the dress, colour and size; shown only once the business has published a number.
        <a
          href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(fmt(dict.product.whatsappMessage, { name: product.name[locale], colour: getColorway(product, colorSlug).name[locale], size: size ?? "—", url: `${SITE_URL}${href(locale, `/products/${product.slug}`)}` }))}`}
          target="_blank" rel="noreferrer"
          className="mt-6 flex min-h-11 items-center gap-3 border-y border-gold/40 py-3 text-sm text-green hover:text-bordeaux"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" />{dict.product.askWhatsApp}
        </a>
      )}
      <div className="mt-8 flex items-start gap-3 border-t border-line pt-6 text-xs text-stone">
        <TruckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <p>{dict.product.deliveryNote}</p>
      </div>

      {/* Phone: the buy action follows the customer once the panel scrolls away; the size picker rises as a sheet. */}
      <StickyBar watch={addRef} when="passed">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm text-green">{product.name[locale]}</p>
            <p className="text-xs text-stone"><Price amount={product.price} locale={locale} className="text-green" />{size ? <> · {dict.common.size} <span className="font-latin">{size}</span></> : null}</p>
          </div>
          <button type="button" onClick={() => setSheet(true)} className="btn-outline min-h-11 px-4 py-2.5 text-[11px] rtl:text-[13px]">{size ? <span className="font-latin">{size}</span> : dict.common.size}</button>
          <button type="button" onClick={onAdd} disabled={!inStock} className="btn-primary min-h-11 px-5 py-2.5 text-[11px] rtl:text-[13px]">{inStock ? dict.common.addToBag : dict.common.soldOut}</button>
        </div>
      </StickyBar>
      <Drawer open={sheet} onClose={() => setSheet(false)} side="bottom" label={dict.common.size} closeLabel={dict.nav.close} title={dict.common.size}
        footer={<button type="button" onClick={() => { setSheet(false); onAdd(); }} disabled={!inStock || !size} className={cn("w-full", size ? "btn-primary" : "btn-outline")}>{size ? dict.common.addToBag : dict.product.selectSize}</button>}>
        <div className="space-y-5">
          <ColorSelector product={product} value={colorSlug} size={size} onChange={selectColor} />
          <SizeSelector product={product} colorSlug={colorSlug} value={size} onChange={(s) => { setSize(s); setError(null); setQty(1); }} error={error} />
          <Link href={href(locale, "/size-guide")} className="inline-flex items-center gap-1.5 text-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline"><RulerIcon className="h-4 w-4" />{dict.common.findYourSize}</Link>
        </div>
      </Drawer>
    </div>
  );
}
