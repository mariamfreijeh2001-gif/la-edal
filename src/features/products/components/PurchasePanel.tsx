"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/icons";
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

/**
 * Name, price, colour, size, one button. Quantity lives in the bag; there is
 * no second "buy now" button and no icon row. On phones the same button
 * follows the customer in a single sticky bar once the panel scrolls away,
 * and the size choice rises as a sheet if it has not been made.
 */
export function PurchasePanel({ product, categoryName, whatsapp, colorSlug, onColorChange }: { product: Product; categoryName: string; whatsapp?: string; colorSlug: string; onColorChange: (slug: string) => void }) {
  const { locale, dict } = useI18n();
  const addToBag = useAddToBag();
  const toast = useToast((s) => s.push);
  const push = useRecentlyViewed((s) => s.push);
  const [size, setSize] = useState<Size | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [sheet, setSheet] = useState(false);
  const addRef = useRef<HTMLButtonElement>(null);
  const inStock = colorwayInStock(product, colorSlug);
  const stock = size ? stockFor(product, colorSlug, size) : 0;
  const selectColor = (slug: string) => {
    onColorChange(slug);
    // Size drives colour and colour drives size: if the chosen size is not
    // available in the new colour, clear it so the customer picks again.
    if (size && stockFor(product, slug, size) <= 0) { setSize(null); setError(dict.product.notInSizeHint.replace("{size}", size)); }
    else setError(null);
  };

  useEffect(() => { push(product.slug); }, [product.slug, push]);

  const onAdd = () => {
    if (!size) {
      // On phones the sheet asks for the size itself, so it opens clean; the error line is for the in-flow panel on wide screens.
      if (window.matchMedia("(max-width: 1023px)").matches) setSheet(true);
      else setError(dict.product.selectSize);
      return;
    }
    const r = addToBag(product, colorSlug, size, 1);
    if (r === "added") { setAdded(true); toast(fmt(dict.common.addedToBag, { name: product.name[locale] })); setTimeout(() => setAdded(false), 2200); }
    else if (r === "max") toast(dict.product.maxInBag, "info");
  };

  const sizeGuide = <Link href={href(locale, "/size-guide")} className="text-xs text-stone underline underline-offset-4 hover:text-bordeaux">{dict.common.findYourSize}</Link>;

  return (
    <div>
      <p className="eyebrow">{categoryName}</p>
      <h1 className="display-md mt-2 text-green">{product.name[locale]}</h1>
      <p className="mt-3 font-latin text-[17px] text-ink">{formatPrice(product.price, locale)}</p>

      <div className="mt-8 border-t border-line pt-6">
        <ColorSelector product={product} value={colorSlug} size={size} onChange={selectColor} />
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="field-label mb-0">{dict.common.size}</span>
          {sizeGuide}
        </div>
        <SizeSelector product={product} colorSlug={colorSlug} value={size} onChange={(s) => { setSize(s); setError(null); }} error={error} />
        {size && stock > 0 && stock <= 3 && <p className="mt-2 text-xs text-bordeaux">{fmt(dict.product.onlyLeft, { count: stock })}</p>}
      </div>

      <div className="mt-8">
        <button ref={addRef} type="button" onClick={onAdd} disabled={!inStock} className="btn-primary w-full">
          <span key={added ? "added" : "add"} className="inline-flex items-center gap-2">
            {added ? <><CheckIcon className="h-4 w-4" />{dict.product.added}</> : inStock ? dict.common.addToBag : dict.common.soldOut}
          </span>
        </button>
        <div className="mt-4 flex items-center justify-between gap-4">
          <WishlistButton productId={product.id} labelled />
          {whatsapp && (
            // A hand-off to a person, prefilled with the dress, colour and size; only once the business has published a number.
            <a
              href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(fmt(dict.product.whatsappMessage, { name: product.name[locale], colour: getColorway(product, colorSlug).name[locale], size: size ?? "—", url: `${SITE_URL}${href(locale, `/products/${product.slug}`)}` }))}`}
              target="_blank" rel="noreferrer" className="caps-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline"
            >
              {dict.product.askWhatsApp}
            </a>
          )}
        </div>
      </div>

      <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-stone">{dict.product.deliveryNote}</p>

      <StickyBar watch={addRef} when="passed">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-green">{product.name[locale]}</p>
            <p className="text-xs text-stone"><Price amount={product.price} locale={locale} className="text-ink" />{size ? <> · <span className="font-latin">{size}</span></> : null}</p>
          </div>
          <button type="button" data-testid="sticky-add" onClick={onAdd} disabled={!inStock} className="btn-primary min-h-11 px-6 py-2.5">{inStock ? dict.common.addToBag : dict.common.soldOut}</button>
        </div>
      </StickyBar>
      <Drawer open={sheet} onClose={() => setSheet(false)} side="bottom" label={dict.common.size} closeLabel={dict.nav.close} title={dict.common.size}
        footer={<button type="button" onClick={() => { setSheet(false); onAdd(); }} disabled={!inStock || !size} className={cn("w-full", size ? "btn-primary" : "btn-outline")}>{size ? dict.common.addToBag : dict.product.selectSize}</button>}>
        <div className="space-y-6">
          <ColorSelector product={product} value={colorSlug} size={size} onChange={selectColor} />
          <SizeSelector product={product} colorSlug={colorSlug} value={size} onChange={(s) => { setSize(s); setError(null); }} error={error} />
          {sizeGuide}
        </div>
      </Drawer>
    </div>
  );
}
