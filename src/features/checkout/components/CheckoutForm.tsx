"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { placeOrder, previewDiscount, type CheckoutState, type DiscountPreview } from "@/features/checkout/actions";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useCart, selectSubtotal } from "@/features/cart/store";
import type { SiteSettings } from "@/types/index";
import { Input, Textarea, ChoiceCard } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Price } from "@/components/ui/Typography";
import { LineItem, PriceSummary } from "@/components/commerce";
import { StickyBar } from "@/components/mobile/StickyBar";
import { ChevronDown } from "@/components/icons";
import { EmptyState, Skeleton } from "@/components/ui/States";

/** Numbered checkout section (module-level so React never remounts its children). */
function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2 className="flex items-center gap-3 font-display text-xl text-green"><span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold font-body text-[11px] text-gold">{n}</span>{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function CheckoutForm({ settings }: { settings: SiteSettings }) {
  const { locale, dict } = useI18n();
  const router = useRouter();
  const { lines, hydrated, clear } = useCart();
  const subtotal = useCart(selectSubtotal);
  const [state, action, pending] = useActionState<CheckoutState, FormData>(placeOrder, { status: "idle" });
  const shippingMethods = settings.shippingMethods.filter((m) => m.enabled).sort((a, b) => a.sortOrder - b.sortOrder);
  const paymentMethods = settings.paymentMethods.filter((m) => m.enabled).sort((a, b) => a.sortOrder - b.sortOrder);
  const [shipping, setShipping] = useState(shippingMethods[0]?.id ?? "");
  const [payment, setPayment] = useState(paymentMethods[0]?.type ?? "cod");
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const submitRef = useRef<HTMLButtonElement>(null);
  const mobileSubmitRef = useRef<HTMLDivElement>(null);
  const method = shippingMethods.find((m) => m.id === shipping);
  const fee = method ? (settings.freeShippingThreshold !== null && subtotal >= settings.freeShippingThreshold ? 0 : method.fee) : 0;
  // A discount code is checked against the bag before the order is placed, so the saving shows in the summary.
  const [discount, checkDiscount, checkingDiscount] = useActionState<DiscountPreview, FormData>(previewDiscount, { status: "idle" });
  const discountOff = discount.status === "ok" ? (discount.type === "free_shipping" ? fee : Math.min(discount.amount, subtotal)) : 0;
  const total = Math.max(0, subtotal + fee - discountOff);
  const appliedCode = discount.status === "ok" ? discount.code : "";
  const discountRef = useRef<HTMLInputElement>(null);
  const applyDiscount = () => {
    const fd = new FormData();
    fd.set("code", discountRef.current?.value ?? "");
    fd.set("subtotal", String(subtotal));
    fd.set("shipping", String(fee));
    startTransition(() => checkDiscount(fd));
  };

  useEffect(() => {
    if (state.status === "success") { clear(); router.push(href(locale, `/order-confirmation/${state.number}`)); }
    if (state.status === "error") {
      // Bring the first problem into view: the summary sits at the top of a long form.
      const field = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      const target = field ?? document.querySelector<HTMLElement>('[role="alert"]');
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      field?.focus({ preventScroll: true });
    }
  }, [state, clear, router, locale]);

  const header = (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <h1 className="display-md text-green">{dict.checkout.title}</h1>
          <p className="mt-2 text-sm text-stone">{dict.checkout.guest}</p>
        </div>
        <p className="caps-sm text-stone">{dict.checkout.secure}</p>
      </div>
      <p className="mt-4 text-xs text-stone">{dict.checkout.testMode}</p>
    </>
  );
  // Bag lines live in the browser: the form renders at once and only the line items wait for hydration, so nothing jumps.
  if (hydrated && lines.length === 0 && state.status !== "success") {
    return (
      <section className="container-edel py-12 lg:py-16">
        {header}
        <EmptyState className="mt-6" title={dict.bag.empty} hint={dict.bag.emptyHint} action={<Button href={href(locale, "/shop")}>{dict.common.discoverCollection}</Button>} />
      </section>
    );
  }

  const fieldError = (k: string) => {
    if (state.status !== "error" || !state.fieldErrors?.[k]) return null;
    const code = state.fieldErrors[k] as keyof typeof dict.checkout.fields;
    return dict.checkout.fields[code] ?? dict.checkout.fields.requiredField;
  };
  const topError = state.status === "error" ? (state.code === "STOCK" ? dict.checkout.errorStock : state.code === "EMPTY" ? dict.checkout.errorEmpty : state.code === "DISCOUNT" ? dict.checkout.discountFailed : state.code === "SERVER" || state.code === "RATE" ? dict.errors.somethingWrong : dict.checkout.errorGeneric) : null;
  const optional = dict.common.optional;
  const v = (state.status === "error" && state.values) || {};

  return (
    <section className="container-edel py-12 lg:py-16">
      {header}

      <form id="checkout-form" action={action} className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16" noValidate onFocus={(e) => setTyping(e.target.matches("input, textarea, select"))} onBlur={() => setTyping(false)}>
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="lines" value={JSON.stringify(lines.map((l) => ({ productId: l.productId, variantId: l.variantId, slug: l.slug, colorSlug: l.colorSlug, size: l.size, quantity: l.quantity })))} />
        <input type="hidden" name="shippingMethodId" value={shipping} />
        <input type="hidden" name="paymentMethod" value={payment} />
        <input type="hidden" name="discountCode" value={appliedCode} />

        <div className="space-y-10">
          {topError && <p role="alert" className="border border-bordeaux/40 bg-bordeaux/5 px-4 py-3 text-sm text-bordeaux">{topError}</p>}
          <Section n={1} title={dict.checkout.contact}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input id="co-email" name="email" defaultValue={v.email} type="email" autoComplete="email" required label={dict.checkout.email} error={fieldError("email")} />
              <Input id="co-phone" name="phone" defaultValue={v.phone} type="tel" autoComplete="tel" required label={dict.checkout.phone} hint={dict.checkout.phoneHint} placeholder="+974" error={fieldError("phone")} />
            </div>
          </Section>
          <Section n={2} title={dict.checkout.delivery}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input id="co-fullName" name="fullName" defaultValue={v.fullName} autoComplete="name" required label={dict.checkout.fullName} error={fieldError("fullName")} className="sm:col-span-2" />
              <Input id="co-area" name="area" defaultValue={v.area} autoComplete="address-level2" required label={dict.checkout.area} placeholder={dict.checkout.areaPlaceholder} error={fieldError("area")} />
              <Input id="co-zone" name="zone" defaultValue={v.zone} label={dict.checkout.zone} optionalLabel={optional} error={fieldError("zone")} />
              <Input id="co-street" name="street" defaultValue={v.street} autoComplete="address-line1" required label={dict.checkout.street} error={fieldError("street")} />
              <Input id="co-building" name="building" defaultValue={v.building} autoComplete="address-line2" required label={dict.checkout.building} error={fieldError("building")} />
              <Input id="co-apartment" name="apartment" defaultValue={v.apartment} label={dict.checkout.apartment} optionalLabel={optional} className="sm:col-span-2" />
              <Textarea id="co-notes" name="notes" defaultValue={v.notes} rows={3} label={dict.checkout.notes} optionalLabel={optional} className="sm:col-span-2" />
            </div>
          </Section>
          <Section n={3} title={dict.checkout.giftTitle}>
            <p className="mb-5 text-sm text-stone">{dict.checkout.giftBody}</p>
            <Textarea id="co-giftNote" name="giftNote" defaultValue={v.giftNote} rows={2} maxLength={200} label={dict.checkout.giftNote} optionalLabel={optional} hint={dict.checkout.giftHint} error={fieldError("giftNote")} />
          </Section>
          <Section n={4} title={dict.checkout.deliveryMethod}>
            <div className="grid gap-3">
              {shippingMethods.map((m) => (
                <ChoiceCard key={m.id} name="_ship" value={m.id} selected={shipping === m.id} onSelect={() => setShipping(m.id)}
                  title={m.name[locale]} description={`${m.description[locale]} · ${m.estimate[locale]}`}
                  trailing={m.fee === 0 ? dict.common.free : <Price amount={m.fee} locale={locale} />} />
              ))}
            </div>
          </Section>
          <Section n={5} title={dict.checkout.paymentMethod}>
            <div className="grid gap-3">
              {paymentMethods.map((m) => (
                <ChoiceCard key={m.id} name="_pay" value={m.type} selected={payment === m.type} onSelect={() => setPayment(m.type)}
                  title={m.name[locale]} description={<>{m.description[locale]}{!m.live && m.type !== "cod" && <span className="mt-1 block text-bordeaux">{dict.checkout.onlinePayment}</span>}</>} />
              ))}
            </div>
          </Section>
          {/* Phones: the order summary is collapsed, so the total and the action also live here, at the end of the form. */}
          <div ref={mobileSubmitRef} className="border-t border-line pt-8 lg:hidden">
            {topError && <p role="alert" className="mb-5 border border-bordeaux/40 bg-bordeaux/5 px-4 py-3 text-sm text-bordeaux">{topError}</p>}
            <div className="flex items-baseline justify-between"><span className="caps-sm text-green">{dict.common.total}</span><Price amount={total} locale={locale} className="text-2xl text-green" /></div>
            <Button type="submit" loading={pending} disabled={!hydrated} full className="mt-5">{pending ? dict.checkout.placing : dict.checkout.placeOrder}</Button>
            <p className="mt-4 text-center text-xs text-stone">{dict.checkout.agree} <Link href={href(locale, "/terms")} className="underline underline-offset-4">{dict.footer.terms}</Link></p>
          </div>
        </div>

        {/* Phones: the summary collapses to one line with the total; desktop shows it beside the form. */}
        <button type="button" onClick={() => setSummaryOpen((v) => !v)} aria-expanded={summaryOpen} aria-controls="checkout-summary" className="-order-1 flex items-center justify-between border border-line bg-white/50 px-5 py-4 text-start lg:hidden">
          <span className="font-display text-base text-green">{dict.bag.summary}</span>
          <span className="flex items-center gap-3"><Price amount={total} locale={locale} className="text-green" /><ChevronDown className={cn("h-4 w-4 text-stone transition-transform", summaryOpen && "rotate-180")} /></span>
        </button>
        <aside id="checkout-summary" className={cn("-order-1 h-fit border border-line bg-white/50 p-7 lg:order-none lg:sticky lg:top-28 lg:block", !summaryOpen && "max-lg:hidden")}>
          <h2 className="font-display text-xl text-green">{dict.bag.summary}</h2>
          <ul className="mt-6 divide-y divide-line">
            {hydrated ? lines.map((l) => (
              <LineItem key={l.variantId} locale={locale} image={l.image} name={l.name} colorName={l.colorName} size={l.size} sizeLabel={dict.common.size} quantity={l.quantity} total={l.price * l.quantity} />
            )) : <li className="py-4"><Skeleton className="h-[4.5rem] w-full" /></li>}
          </ul>
          <PriceSummary className="mt-4 border-t border-line pt-4" locale={locale} subtotal={subtotal} shipping={fee} total={total} labels={{ subtotal: dict.common.subtotal, shipping: dict.common.shipping, total: dict.common.total, free: dict.common.free }}>
            {discountOff > 0 && <div className="flex justify-between"><dt className="text-stone">{dict.common.discount} · {appliedCode}</dt><dd><Price amount={-discountOff} locale={locale} className="text-green" /></dd></div>}
          </PriceSummary>
          {/* The discount code: checked from a plain button (no nested form), so checking a code never submits the order. */}
          <div className="mt-5 border-t border-line pt-5">
            <label htmlFor="co-discount" className="caps-xs text-stone">{dict.checkout.discountTitle}</label>
            <div className="mt-2 flex gap-2">
              <input id="co-discount" ref={discountRef} defaultValue={appliedCode} maxLength={32} autoComplete="off" className="field min-w-0 flex-1 uppercase" placeholder={dict.checkout.discountCode} onFocus={() => setTyping(true)} onBlur={() => setTyping(false)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); applyDiscount(); } }} />
              <button type="button" onClick={applyDiscount} disabled={checkingDiscount} className="btn-outline shrink-0 px-4">{dict.checkout.discountApply}</button>
            </div>
            {discount.status === "ok" && <p className="mt-2 text-xs text-green">{dict.checkout.discountApplied.replace("{code}", discount.code)}</p>}
            {discount.status === "invalid" && <p role="alert" className="mt-2 text-xs text-bordeaux">{dict.checkout.discountErrors[discount.reason as keyof typeof dict.checkout.discountErrors] ?? dict.checkout.discountErrors.not_found}</p>}
          </div>
          {topError && <p role="alert" className="mt-6 border border-bordeaux/40 bg-bordeaux/5 px-4 py-3 text-sm text-bordeaux">{topError}</p>}
          <Button ref={submitRef} type="submit" loading={pending} disabled={!hydrated} full className="mt-8">{pending ? dict.checkout.placing : dict.checkout.placeOrder}</Button>
          <p className="mt-4 text-center text-xs text-stone">{dict.checkout.agree} <Link href={href(locale, "/terms")} className="underline underline-offset-4">{dict.footer.terms}</Link></p>
        </aside>
      </form>
      <StickyBar watch={mobileSubmitRef} above={false} suspended={typing}>
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="caps-xs text-stone">{dict.common.total}</p>
            <Price amount={total} locale={locale} className="text-lg text-green" />
          </div>
          <Button type="submit" form="checkout-form" loading={pending} disabled={!hydrated} className="px-6">{pending ? dict.checkout.placing : dict.checkout.placeOrder}</Button>
        </div>
      </StickyBar>
    </section>
  );
}
