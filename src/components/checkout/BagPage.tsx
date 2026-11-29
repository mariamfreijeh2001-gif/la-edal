"use client";
import Link from "next/link";
import Image from "next/image";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n";
import { useCart, selectCount, selectSubtotal } from "@/lib/store/cart";
import { formatPrice } from "@/lib/utils";
import { Monogram } from "@/components/brand/Logo";

export function BagPage() {
  const { locale, dict } = useI18n();
  const { lines, setQuantity, remove, hydrated } = useCart();
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);

  if (!hydrated) return <div className="container-edel py-24" />;

  if (lines.length === 0) {
    return (
      <section className="container-edel flex flex-col items-center py-24 text-center lg:py-32">
        <Monogram className="h-14 w-14 text-gold" />
        <h1 className="display-md mt-8 text-green">{dict.bag.empty}</h1>
        <p className="lede mt-4 max-w-md">{dict.bag.emptyHint}</p>
        <Link href={href(locale, "/shop")} className="btn-primary mt-10">{dict.common.discoverCollection}</Link>
      </section>
    );
  }

  return (
    <section className="container-edel py-12 lg:py-16">
      <div className="flex items-end justify-between border-b border-line pb-6">
        <h1 className="display-md text-green">{dict.bag.title}</h1>
        <p className="text-[11px] uppercase tracking-[0.18em] text-stone [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{count === 1 ? dict.bag.item : fmt(dict.bag.items, { count })}</p>
      </div>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
        <ul className="divide-y divide-line">
          {lines.map((l) => (
            <li key={l.variantId} className="flex gap-6 py-8 first:pt-0">
              <Link href={href(locale, `/products/${l.slug}`)} className="relative block aspect-[3/4] w-28 shrink-0 overflow-hidden bg-ivory-deep sm:w-36">
                <Image src={l.image} alt={l.name[locale]} fill sizes="144px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link href={href(locale, `/products/${l.slug}`)} className="font-display text-lg text-green hover:text-bordeaux">{l.name[locale]}</Link>
                    <p className="mt-1.5 flex items-center gap-2 text-sm text-stone">{dict.common.colour}: <span className="inline-block h-3 w-3 rounded-full shadow-[0_0_0_1px_var(--color-line)]" style={{ backgroundColor: l.colorHex }} />{l.colorName[locale]}</p>
                    <p className="text-sm text-stone">{dict.common.size}: <span className="font-latin">{l.size}</span></p>
                    <p className="mt-1 font-latin text-sm text-stone">{formatPrice(l.price, locale)}</p>
                  </div>
                  <p className="font-latin text-base text-green">{formatPrice(l.price * l.quantity, locale)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="inline-flex items-center border border-line">
                    <button type="button" aria-label="−" className="p-2.5 text-green hover:text-bordeaux" onClick={() => setQuantity(l.variantId, l.quantity - 1)}><MinusIcon className="h-3.5 w-3.5" /></button>
                    <span className="w-9 text-center font-latin text-sm">{l.quantity}</span>
                    <button type="button" aria-label="+" disabled={l.quantity >= l.maxQty} className="p-2.5 text-green hover:text-bordeaux disabled:opacity-40" onClick={() => setQuantity(l.variantId, l.quantity + 1)}><PlusIcon className="h-3.5 w-3.5" /></button>
                  </div>
                  <button type="button" onClick={() => remove(l.variantId)} className="text-[11px] uppercase tracking-[0.15em] text-stone underline-offset-4 hover:text-bordeaux hover:underline [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.common.remove}</button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit border border-line bg-white/50 p-7 lg:sticky lg:top-28">
          <h2 className="font-display text-xl text-green">{dict.bag.summary}</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-stone">{dict.common.subtotal}</dt><dd className="font-latin text-green">{formatPrice(subtotal, locale)}</dd></div>
            <div className="flex justify-between"><dt className="text-stone">{dict.common.shipping}</dt><dd className="text-stone">{dict.common.calculatedAtCheckout}</dd></div>
          </dl>
          <div className="my-6 h-px bg-gold/50" />
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] uppercase tracking-[0.2em] text-green [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm">{dict.common.total}</span>
            <span className="font-latin text-2xl text-green">{formatPrice(subtotal, locale)}</span>
          </div>
          <Link href={href(locale, "/checkout")} className="btn-primary mt-8 w-full">{dict.common.proceedToCheckout}</Link>
          <Link href={href(locale, "/shop")} className="link-underline mt-5 block text-center text-[11px] uppercase tracking-[0.18em] text-green [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.common.continueShopping}</Link>
          <p className="mt-6 text-center text-xs text-stone">{dict.bag.testNotice}</p>
        </aside>
      </div>
    </section>
  );
}
