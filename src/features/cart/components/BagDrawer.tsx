"use client";
import { Drawer } from "@/components/ui/Drawer";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Typography";
import { LineItem } from "@/components/commerce/LineItem";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n";
import { useCart, selectCount, selectSubtotal } from "@/features/cart/store";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function BagDrawer() {
  const { locale, dict } = useI18n();
  const { isOpen, close, lines, setQuantity, remove } = useCart();
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);
  const wide = useMediaQuery("(min-width: 1024px)", true);

  return (
    <Drawer
      open={isOpen} onClose={close} side={wide ? "end" : "bottom"} heightClass="max-h-[90svh]" label={dict.bag.title} closeLabel={dict.nav.close}
      title={<>{dict.bag.title} <span className="font-body text-sm text-stone">({count === 1 ? dict.bag.item : fmt(dict.bag.items, { count })})</span></>}
      footer={lines.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <span className="caps-sm text-green">{dict.common.subtotal}</span>
            <Price amount={subtotal} locale={locale} className="text-lg text-green" />
          </div>
          <p className="mt-2 text-xs text-stone">{dict.bag.note}</p>
          <div className="mt-5 grid gap-3">
            <Button href={href(locale, "/checkout")} onClick={close} full>{dict.common.proceedToCheckout}</Button>
            <Button href={href(locale, "/bag")} variant="outline" onClick={close} full>{dict.common.viewBag}</Button>
          </div>
        </>
      )}
    >
      {lines.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="font-display text-xl text-green">{dict.bag.empty}</p>
          <p className="mt-3 max-w-xs text-sm text-stone">{dict.bag.emptyHint}</p>
          <Button href={href(locale, "/shop")} variant="outline" onClick={close} className="mt-8">{dict.common.continueShopping}</Button>
        </div>
      ) : (
        <ul className="divide-y divide-line">
          {lines.map((l) => (
            <LineItem
              key={l.variantId} locale={locale} image={l.image} name={l.name} colorName={l.colorName} colorHex={l.colorHex} size={l.size} sizeLabel={dict.common.size}
              quantity={l.quantity} total={l.price * l.quantity} href={href(locale, `/products/${l.slug}`)} onNavigate={close} className="first:pt-0"
              controls={<>
                <QuantityStepper size="sm" value={l.quantity} max={l.maxQty} onChange={(v) => setQuantity(l.variantId, v)} decreaseLabel={dict.common.decrease} increaseLabel={dict.common.increase} />
                <button type="button" onClick={() => remove(l.variantId)} className="caps-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline">{dict.common.remove}</button>
              </>}
            />
          ))}
        </ul>
      )}
    </Drawer>
  );
}
