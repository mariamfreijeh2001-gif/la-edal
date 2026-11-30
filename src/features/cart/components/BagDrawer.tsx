"use client";
import Link from "next/link";
import Image from "next/image";
import { Drawer } from "@/components/ui/Drawer";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Typography";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n";
import { useCart, selectCount, selectSubtotal } from "@/features/cart/store";

export function BagDrawer() {
  const { locale, dict } = useI18n();
  const { isOpen, close, lines, setQuantity, remove } = useCart();
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);

  return (
    <Drawer
      open={isOpen} onClose={close} label={dict.bag.title} closeLabel={dict.nav.close}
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
        <ul className="space-y-6">
          {lines.map((l) => (
            <li key={l.variantId} className="flex gap-4">
              <Link href={href(locale, `/products/${l.slug}`)} onClick={close} className="relative block aspect-[3/4] w-24 shrink-0 overflow-hidden bg-ivory-deep">
                <Image src={l.image} alt={l.name[locale]} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-base text-green">{l.name[locale]}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-stone">
                      <span className="inline-block h-2.5 w-2.5 rounded-full shadow-[0_0_0_1px_var(--color-line)]" style={{ backgroundColor: l.colorHex }} aria-hidden />
                      {l.colorName[locale]} · {dict.common.size} <span className="font-latin">{l.size}</span>
                    </p>
                  </div>
                  <Price amount={l.price * l.quantity} locale={locale} className="text-sm text-green" />
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <QuantityStepper size="sm" value={l.quantity} max={l.maxQty} onChange={(v) => setQuantity(l.variantId, v)} decreaseLabel={dict.common.decrease} increaseLabel={dict.common.increase} />
                  <button type="button" onClick={() => remove(l.variantId)} className="caps-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline">{dict.common.remove}</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
