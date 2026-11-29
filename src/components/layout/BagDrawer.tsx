"use client";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { CloseIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n";
import { useCart, selectCount, selectSubtotal } from "@/lib/store/cart";
import { formatPrice } from "@/lib/utils";

export function BagDrawer() {
  const { locale, dict, dir } = useI18n();
  const { isOpen, close, lines, setQuantity, remove } = useCart();
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button aria-label={dict.nav.close} className="fixed inset-0 z-50 bg-green-deep/60 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside
            role="dialog" aria-modal="true" aria-label={dict.bag.title}
            className="fixed inset-y-0 end-0 z-50 flex w-full max-w-md flex-col bg-ivory shadow-2xl"
            initial={{ x: dir === "rtl" ? "-100%" : "100%" }} animate={{ x: 0 }} exit={{ x: dir === "rtl" ? "-100%" : "100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-xl text-green">{dict.bag.title} <span className="font-body text-sm text-stone">({count === 1 ? dict.bag.item : fmt(dict.bag.items, { count })})</span></h2>
              <button type="button" aria-label={dict.nav.close} onClick={close} className="-me-2 p-2 text-green"><CloseIcon className="h-6 w-6" /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-xl text-green">{dict.bag.empty}</p>
                  <p className="mt-3 max-w-xs text-sm text-stone">{dict.bag.emptyHint}</p>
                  <Link href={href(locale, "/shop")} onClick={close} className="btn-outline mt-8">{dict.common.continueShopping}</Link>
                </div>
              ) : (
                <ul className="space-y-6">
                  {lines.map((l) => (
                    <motion.li key={l.variantId} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-4">
                      <Link href={href(locale, `/products/${l.slug}`)} onClick={close} className="relative block aspect-[3/4] w-24 shrink-0 overflow-hidden bg-ivory-deep">
                        <Image src={l.image} alt={l.name[locale]} fill sizes="96px" className="object-cover" />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-display text-base text-green">{l.name[locale]}</p>
                            <p className="mt-1 text-xs text-stone"><span className="inline-block h-2.5 w-2.5 rounded-full align-middle shadow-[0_0_0_1px_var(--color-line)]" style={{ backgroundColor: l.colorHex }} /> {l.colorName[locale]} · {dict.common.size} {l.size}</p>
                          </div>
                          <p className="font-latin text-sm text-green">{formatPrice(l.price * l.quantity, locale)}</p>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-line">
                            <button type="button" aria-label="−" className="p-2 text-green hover:text-bordeaux" onClick={() => setQuantity(l.variantId, l.quantity - 1)}><MinusIcon className="h-3.5 w-3.5" /></button>
                            <span className="w-8 text-center font-latin text-sm">{l.quantity}</span>
                            <button type="button" aria-label="+" disabled={l.quantity >= l.maxQty} className="p-2 text-green hover:text-bordeaux disabled:opacity-40" onClick={() => setQuantity(l.variantId, l.quantity + 1)}><PlusIcon className="h-3.5 w-3.5" /></button>
                          </div>
                          <button type="button" onClick={() => remove(l.variantId)} className="text-xs uppercase tracking-[0.15em] text-stone underline-offset-4 hover:text-bordeaux hover:underline [dir=rtl]_&:tracking-normal">{dict.common.remove}</button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-line px-6 py-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-green [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm">{dict.common.subtotal}</span>
                  <span className="font-latin text-lg text-green">{formatPrice(subtotal, locale)}</span>
                </div>
                <p className="mt-2 text-xs text-stone">{dict.bag.note}</p>
                <div className="mt-5 grid gap-3">
                  <Link href={href(locale, "/checkout")} onClick={close} className="btn-primary w-full">{dict.common.proceedToCheckout}</Link>
                  <Link href={href(locale, "/bag")} onClick={close} className="btn-outline w-full">{dict.common.viewBag}</Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
