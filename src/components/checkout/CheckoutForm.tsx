"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { placeOrder, type CheckoutState } from "@/app/actions/checkout";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useCart, selectSubtotal } from "@/lib/store/cart";
import { cn, formatPrice } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";
import { Monogram } from "@/components/brand/Logo";
import { CheckIcon } from "@/components/icons";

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
  const method = shippingMethods.find((m) => m.id === shipping);
  const fee = method ? (settings.freeShippingThreshold !== null && subtotal >= settings.freeShippingThreshold ? 0 : method.fee) : 0;

  useEffect(() => {
    if (state.status === "success") { clear(); router.push(href(locale, `/order-confirmation/${state.number}`)); }
  }, [state, clear, router, locale]);

  if (!hydrated) return <div className="container-edel py-24" />;
  if (lines.length === 0 && state.status !== "success") {
    return (
      <section className="container-edel flex flex-col items-center py-24 text-center">
        <Monogram className="h-14 w-14 text-gold" />
        <h1 className="display-md mt-8 text-green">{dict.bag.empty}</h1>
        <Link href={href(locale, "/shop")} className="btn-primary mt-10">{dict.common.discoverCollection}</Link>
      </section>
    );
  }

  const err = (k: string) => (state.status === "error" && state.fieldErrors?.[k] ? dict.checkout.fields[state.fieldErrors[k] as keyof typeof dict.checkout.fields] ?? dict.checkout.fields.requiredField : null);
  const Field = ({ name, label, type = "text", required = true, hint, placeholder, autoComplete, className }: { name: string; label: string; type?: string; required?: boolean; hint?: string; placeholder?: string; autoComplete?: string; className?: string }) => {
    const e = err(name);
    return (
      <div className={className}>
        <label htmlFor={`co-${name}`} className="field-label">{label}{!required && <span className="ms-2 normal-case tracking-normal text-stone">({dict.common.optional})</span>}</label>
        <input id={`co-${name}`} name={name} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={Boolean(e)} className={cn("field", e && "border-bordeaux")} />
        {e ? <p className="mt-1.5 text-xs text-bordeaux">{e}</p> : hint ? <p className="mt-1.5 text-xs text-stone">{hint}</p> : null}
      </div>
    );
  };
  const Section = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
    <section className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2 className="flex items-center gap-3 font-display text-xl text-green"><span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold font-body text-[11px] text-gold">{n}</span>{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
  const topError = state.status === "error" ? (state.code === "STOCK" ? dict.checkout.errorStock : state.code === "EMPTY" ? dict.checkout.errorEmpty : dict.checkout.errorGeneric) : null;

  return (
    <section className="container-edel py-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <h1 className="display-md text-green">{dict.checkout.title}</h1>
          <p className="mt-2 text-sm text-stone">{dict.checkout.guest}</p>
        </div>
        <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-green [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs"><CheckIcon className="h-4 w-4 text-gold" />{dict.checkout.secure}</p>
      </div>
      <div className="mt-4 border border-gold/50 bg-gold/10 px-4 py-3 text-xs text-green">{dict.checkout.testMode}</div>

      <form action={action} className="mt-10 grid gap-14 lg:grid-cols-[1fr_400px] lg:gap-16" noValidate>
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="lines" value={JSON.stringify(lines.map((l) => ({ productId: l.productId, variantId: l.variantId, slug: l.slug, colorSlug: l.colorSlug, size: l.size, quantity: l.quantity })))} />
        <input type="hidden" name="shippingMethodId" value={shipping} />
        <input type="hidden" name="paymentMethod" value={payment} />

        <div className="space-y-10">
          {topError && <p role="alert" className="border border-bordeaux/40 bg-bordeaux/5 px-4 py-3 text-sm text-bordeaux">{topError}</p>}
          <Section n={1} title={dict.checkout.contact}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="email" label={dict.checkout.email} type="email" autoComplete="email" />
              <Field name="phone" label={dict.checkout.phone} type="tel" autoComplete="tel" hint={dict.checkout.phoneHint} placeholder="+974" />
            </div>
          </Section>
          <Section n={2} title={dict.checkout.delivery}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="fullName" label={dict.checkout.fullName} autoComplete="name" className="sm:col-span-2" />
              <Field name="area" label={dict.checkout.area} placeholder={dict.checkout.areaPlaceholder} autoComplete="address-level2" />
              <Field name="zone" label={dict.checkout.zone} required={false} />
              <Field name="street" label={dict.checkout.street} autoComplete="address-line1" />
              <Field name="building" label={dict.checkout.building} autoComplete="address-line2" />
              <Field name="apartment" label={dict.checkout.apartment} required={false} className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <label htmlFor="co-notes" className="field-label">{dict.checkout.notes}<span className="ms-2 normal-case tracking-normal text-stone">({dict.common.optional})</span></label>
                <textarea id="co-notes" name="notes" rows={3} className="field resize-none" />
              </div>
            </div>
          </Section>
          <Section n={3} title={dict.checkout.deliveryMethod}>
            <div className="grid gap-3">
              {shippingMethods.map((m) => (
                <label key={m.id} className={cn("flex cursor-pointer items-center justify-between gap-4 border p-4 transition-colors", shipping === m.id ? "border-green bg-white/60" : "border-line hover:border-green/50")}>
                  <span className="flex items-center gap-3">
                    <input type="radio" name="_ship" value={m.id} checked={shipping === m.id} onChange={() => setShipping(m.id)} className="accent-green" />
                    <span><span className="block text-sm text-green">{m.name[locale]}</span><span className="block text-xs text-stone">{m.description[locale]} · {m.estimate[locale]}</span></span>
                  </span>
                  <span className="font-latin text-sm text-green">{m.fee === 0 ? dict.common.free : formatPrice(m.fee, locale)}</span>
                </label>
              ))}
            </div>
          </Section>
          <Section n={4} title={dict.checkout.paymentMethod}>
            <div className="grid gap-3">
              {paymentMethods.map((m) => (
                <label key={m.id} className={cn("flex cursor-pointer items-start gap-3 border p-4 transition-colors", payment === m.type ? "border-green bg-white/60" : "border-line hover:border-green/50")}>
                  <input type="radio" name="_pay" value={m.type} checked={payment === m.type} onChange={() => setPayment(m.type)} className="mt-1 accent-green" />
                  <span>
                    <span className="block text-sm text-green">{m.name[locale]}</span>
                    <span className="block text-xs text-stone">{m.description[locale]}</span>
                    {!m.live && m.type !== "cod" && <span className="mt-1 block text-xs text-bordeaux">{dict.checkout.onlinePayment}</span>}
                  </span>
                </label>
              ))}
            </div>
          </Section>
        </div>

        <aside className="h-fit border border-line bg-white/50 p-7 lg:sticky lg:top-28">
          <h2 className="font-display text-xl text-green">{dict.bag.summary}</h2>
          <ul className="mt-6 divide-y divide-line">
            {lines.map((l) => (
              <li key={l.variantId} className="flex gap-4 py-4">
                <div className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden bg-ivory-deep"><Image src={l.image} alt="" fill sizes="56px" className="object-cover" /></div>
                <div className="flex-1 text-sm">
                  <p className="font-display text-green">{l.name[locale]}</p>
                  <p className="text-xs text-stone">{l.colorName[locale]} · {l.size} · ×<span className="font-latin">{l.quantity}</span></p>
                </div>
                <p className="font-latin text-sm text-green">{formatPrice(l.price * l.quantity, locale)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-stone">{dict.common.subtotal}</dt><dd className="font-latin">{formatPrice(subtotal, locale)}</dd></div>
            <div className="flex justify-between"><dt className="text-stone">{dict.common.shipping}</dt><dd className="font-latin">{fee === 0 ? dict.common.free : formatPrice(fee, locale)}</dd></div>
          </dl>
          <div className="my-5 h-px bg-gold/50" />
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] uppercase tracking-[0.2em] text-green [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm">{dict.common.total}</span>
            <span className="font-latin text-2xl text-green">{formatPrice(subtotal + fee, locale)}</span>
          </div>
          <button type="submit" disabled={pending} className="btn-primary mt-8 w-full">{pending ? dict.checkout.placing : dict.checkout.placeOrder}</button>
          <p className="mt-4 text-center text-xs text-stone">{dict.checkout.agree}</p>
        </aside>
      </form>
    </section>
  );
}
