"use client";
import Link from "next/link";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { EmptyState } from "@/components/ui/States";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n";
import { useCart, selectCount, selectSubtotal } from "@/features/cart/store";
import { LineItem, PriceSummary } from "@/components/commerce";
import { StickyBar } from "@/components/mobile/StickyBar";
import { Price } from "@/components/ui/Typography";
import { useRef } from "react";

export function BagPage() {
  const { locale, dict } = useI18n();
  const { lines, setQuantity, remove, hydrated } = useCart();
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);
  const checkoutRef = useRef<HTMLAnchorElement>(null);

  if (!hydrated) return <div className="container-edel py-24" />;

  if (lines.length === 0) {
    return (
      <section className="container-edel"><EmptyState title={dict.bag.empty} hint={dict.bag.emptyHint} action={<Button href={href(locale, "/shop")}>{dict.common.discoverCollection}</Button>} /></section>
    );
  }

  return (
    <section className="container-edel py-12 lg:py-16">
      <div className="flex items-end justify-between border-b border-line pb-6">
        <h1 className="display-md text-green">{dict.bag.title}</h1>
        <p className="caps-xs text-stone">{count === 1 ? dict.bag.item : fmt(dict.bag.items, { count })}</p>
      </div>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
        <ul className="divide-y divide-line">
          {lines.map((l) => (
            <LineItem
              key={l.variantId} locale={locale} density="md" image={l.image} name={l.name} colorName={l.colorName} colorHex={l.colorHex} size={l.size} sizeLabel={dict.common.size}
              quantity={l.quantity} total={l.price * l.quantity} href={href(locale, `/products/${l.slug}`)}
              controls={<>
                <QuantityStepper size="sm" value={l.quantity} max={l.maxQty} onChange={(v) => setQuantity(l.variantId, v)} decreaseLabel={dict.common.decrease} increaseLabel={dict.common.increase} />
                <button type="button" onClick={() => remove(l.variantId)} className="caps-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline">{dict.common.remove}</button>
              </>}
            />
          ))}
        </ul>

        <aside className="h-fit border border-line bg-white/50 p-7 lg:sticky lg:top-28">
          <h2 className="font-display text-xl text-green">{dict.bag.summary}</h2>
          <PriceSummary className="mt-6" locale={locale} subtotal={subtotal} shipping={null} shippingNote={dict.common.calculatedAtCheckout} total={subtotal} labels={{ subtotal: dict.common.subtotal, shipping: dict.common.shipping, total: dict.common.total, free: dict.common.free }} />
          <Link ref={checkoutRef} href={href(locale, "/checkout")} className="btn-primary mt-8 w-full">{dict.common.proceedToCheckout}</Link>
          <Link href={href(locale, "/shop")} className="link-underline caps-xs mt-5 block text-center text-green">{dict.common.continueShopping}</Link>
          <p className="mt-6 text-center text-xs text-stone">{dict.bag.testNotice}</p>
        </aside>
      </div>
      <StickyBar watch={checkoutRef}>
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1"><p className="caps-xs text-stone">{dict.common.subtotal}</p><Price amount={subtotal} locale={locale} className="text-lg text-green" /></div>
          <Link href={href(locale, "/checkout")} className="btn-primary px-6">{dict.common.proceedToCheckout}</Link>
        </div>
      </StickyBar>
    </section>
  );
}
