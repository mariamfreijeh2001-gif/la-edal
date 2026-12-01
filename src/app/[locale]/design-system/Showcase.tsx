"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChoiceCard } from "@/components/ui/Field";
import { Drawer } from "@/components/ui/Drawer";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Price } from "@/components/ui/Typography";
import { SizeSelector } from "@/features/products/components/SizeSelector";
import { ColorSelector } from "@/features/products/components/ColorSelector";
import { useI18n } from "@/components/providers/I18nProvider";
import { stockFor } from "@/features/products/catalogue";
import { cn, formatPrice } from "@/lib/utils";
import type { Product, Size } from "@/types/index";
import { Example, SECTIONS } from "./primitives";

/* Client demos live here only because they hold state (open, value, toast).
   Everything that can be rendered once on the server stays in page.tsx. */

/* ── Sticky section index with scroll-spy ─────────────────────────────── */
export function SectionIndex() {
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Sections" dir="ltr" className="font-latin">
      <p className="eyebrow">Index</p>
      <ol className="mt-4 border-s border-line">
        {SECTIONS.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a href={`#${s.id}`} className={cn("-ms-px flex items-baseline gap-3 border-s py-2 ps-4 text-sm transition-colors duration-150", on ? "border-green text-green" : "border-transparent text-stone hover:text-bordeaux")}>
                <span className="numeral text-xs text-stone">{s.n}</span>{s.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ── Fields: ChoiceCard (radio group) ──────────────────────────────────── */
export function ChoiceCardDemo({ dir }: { dir: "ltr" | "rtl" }) {
  const { locale, dict } = useI18n();
  const [value, setValue] = useState("cod");
  const options = [
    { value: "cod", title: dict.checkout.cod, description: dict.checkout.testMode, trailing: dict.common.free },
    { value: "card", title: dict.checkout.card, description: dict.checkout.onlinePayment, trailing: formatPrice(25, locale) },
    { value: "wallet", title: dict.checkout.wallet, description: dict.checkout.onlinePayment, disabled: true },
  ];
  return (
    <Example dir={dir} span name="ChoiceCard" props='selected · onSelect · name="payment" · value · title · description · trailing · disabled' note="Selected card takes a green hairline and a white fill; the third card is disabled. Click to move the selection.">
      <div className="grid gap-3 sm:grid-cols-3">
        {options.map((o) => (
          <ChoiceCard key={o.value} name="ds-payment" value={o.value} selected={value === o.value} onSelect={() => setValue(o.value)} title={o.title} description={o.description} trailing={o.trailing} disabled={o.disabled} />
        ))}
      </div>
    </Example>
  );
}

/* ── Commerce: QuantityStepper (bag only) ──────────────────────────────── */
export function StepperDemo({ dir }: { dir: "ltr" | "rtl" }) {
  const { dict } = useI18n();
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);
  const labels = { decreaseLabel: dict.common.decrease, increaseLabel: dict.common.increase };
  return (
    <>
      <Example dir={dir} name="QuantityStepper" props='value · min=1 · max=10 · onChange · size="md"' note="Lives in the bag; the product page has no stepper.">
        <QuantityStepper value={a} onChange={setA} {...labels} />
      </Example>
      <Example dir={dir} name="QuantityStepper" props='size="sm" · max={3}' note="44 px targets on touch screens even at the small size; compact from lg. At min the decrease button is disabled; at max the increase button is.">
        <QuantityStepper size="sm" value={b} max={3} onChange={setB} {...labels} />
      </Example>
      <Example dir={dir} name="QuantityStepper" props="value=1 · max=1" note="Both ends disabled: single unit in stock.">
        <QuantityStepper value={1} max={1} onChange={() => undefined} {...labels} />
      </Example>
    </>
  );
}

/* ── Overlays: Drawer (start, end, bottom sheet) + Dialog ──────────────── */
export function OverlayDemo({ dir }: { dir: "ltr" | "rtl" }) {
  const { locale, dict } = useI18n();
  const [end, setEnd] = useState(false);
  const [start, setStart] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [sheet, setSheet] = useState(false);
  return (
    <>
      <Example dir={dir} name="Drawer" props='side="bottom" · heightClass="max-h-[88svh]"' note="The phone sheet: rises from the bottom with a hairline grabber, respects the safe-area inset, closes on Back. Used for the size choice, filters and anything that is a modal on desktop.">
        <Button variant="outline" onClick={() => setSheet(true)}>{dict.common.size}</Button>
      </Example>
      <Drawer open={sheet} onClose={() => setSheet(false)} side="bottom" label={dict.common.size} closeLabel={dict.nav.close} title={dict.common.size} footer={<Button full onClick={() => setSheet(false)}>{dict.common.addToBag}</Button>}>
        <div className="flex gap-2">{["S", "M", "L"].map((s) => <span key={s} className="flex min-h-11 min-w-12 items-center justify-center border border-line px-4 font-latin text-sm text-green">{s}</span>)}</div>
      </Drawer>
      <Example dir={dir} name="Drawer" props='open · onClose · side="end" · title · footer · label · closeLabel · widthClass="w-full max-w-md"' note="Slides from the inline end (right in LTR, left in RTL) in 350 ms on ease-luxe. Locks scroll, traps focus, Escape and Back close it.">
        <Button variant="outline" onClick={() => setEnd(true)}>{dict.nav.bag}</Button>
      </Example>
      <Example dir={dir} name="Drawer" props='side="start" · widthClass="w-full max-w-sm"' note="Navigation and the desktop filter drawer open from the inline start.">
        <Button variant="outline" onClick={() => setStart(true)}>{dict.shop.filters}</Button>
      </Example>
      <Example dir={dir} name="Dialog" props="open · onClose · label · closeLabel · className" note="Centred modal on ivory, bottom-aligned on phones. No frame, no texture; the backdrop is green-deep at 60 %.">
        <Button variant="outline" onClick={() => setDialog(true)}>{dict.common.quickView}</Button>
      </Example>

      <Drawer
        open={end} onClose={() => setEnd(false)} label={dict.bag.title} closeLabel={dict.nav.close}
        title={<>{dict.bag.title} <span className="font-body text-sm normal-case tracking-normal text-stone">({dict.bag.item})</span></>}
        footer={<>
          <div className="flex items-center justify-between"><span className="caps-sm text-green">{dict.common.subtotal}</span><Price amount={1250} locale={locale} className="text-lg text-green" /></div>
          <p className="mt-2 text-xs text-stone">{dict.bag.note}</p>
          <div className="mt-5 grid gap-3"><Button full onClick={() => setEnd(false)}>{dict.common.proceedToCheckout}</Button><Button variant="outline" full onClick={() => setEnd(false)}>{dict.common.viewBag}</Button></div>
        </>}
      >
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="display-sm text-green">{dict.bag.empty}</p>
          <p className="mt-3 max-w-xs text-sm text-stone">{dict.bag.emptyHint}</p>
          <Button variant="outline" className="mt-8" onClick={() => setEnd(false)}>{dict.common.continueShopping}</Button>
        </div>
      </Drawer>

      <Drawer open={start} onClose={() => setStart(false)} side="start" label={dict.shop.filters} closeLabel={dict.nav.close} title={dict.shop.filters} widthClass="w-full max-w-sm"
        footer={<div className="grid grid-cols-2 gap-3"><Button variant="ghost" onClick={() => setStart(false)}>{dict.shop.clearFilters}</Button><Button onClick={() => setStart(false)}>{dict.shop.apply}</Button></div>}>
        <dl className="space-y-6 text-sm">
          {[dict.shop.category, dict.shop.sizes, dict.shop.colours, dict.shop.priceRange].map((t) => (
            <div key={t} className="border-b border-line pb-4"><dt className="field-label">{t}</dt><dd className="text-stone">{dict.shop.emptyHint}</dd></div>
          ))}
        </dl>
      </Drawer>

      <Dialog open={dialog} onClose={() => setDialog(false)} label={dict.common.quickView} closeLabel={dict.nav.close} className="max-w-lg">
        <div className="p-8 sm:p-10">
          <p className="eyebrow">{dict.shop.allEyebrow}</p>
          <h3 className="display-md mt-3 text-green">{dict.common.quickView}</h3>
          <p className="prose-edel mt-4 text-stone">{dict.shop.allBody}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button onClick={() => setDialog(false)}>{dict.common.addToBag}</Button><Button variant="ghost" onClick={() => setDialog(false)}>{dict.common.cancel}</Button></div>
        </div>
      </Dialog>
    </>
  );
}

/* ── Feedback: toasts ──────────────────────────────────────────────────── */
export function ToastDemo({ dir }: { dir: "ltr" | "rtl" }) {
  const { dict } = useI18n();
  const push = useToast((s) => s.push);
  return (
    <Example dir={dir} name="useToast().push(message, tone) + <Toaster />" props='tone: "success" (default) · "info" · "danger"' note="One toast at a time; a new message replaces the last. Mounted once in the locale layout, dismisses after 2.8 s, polite live region; danger is role=alert.">
      <div className="flex flex-wrap gap-3">
        <Button size="sm" variant="outline" onClick={() => push(dict.product.added, "success")}>success</Button>
        <Button size="sm" variant="outline" onClick={() => push(dict.common.savedToWishlist, "info")}>info</Button>
        <Button size="sm" variant="outline" onClick={() => push(dict.checkout.errorStock, "danger")}>danger</Button>
      </div>
    </Example>
  );
}

/* ── Commerce: size and colour selectors ───────────────────────────────── */
export function SelectorDemo({ dir, product, soldOut, lowStock }: { dir: "ltr" | "rtl"; product: Product; soldOut: Product; lowStock: Product }) {
  const { dict } = useI18n();
  const [color, setColor] = useState(product.colorways[0].slug);
  const [size, setSize] = useState<Size | null>(null);
  const [error, setError] = useState<string | null>(null);
  const selectColor = (slug: string) => {
    setColor(slug);
    if (size && stockFor(product, slug, size) <= 0) { setSize(null); setError(dict.product.notInSizeHint.replace("{size}", size)); } else setError(null);
  };
  const [compactColor, setCompactColor] = useState(product.colorways[0].slug);
  const [errSize, setErrSize] = useState<Size | null>(null);
  return (
    <>
      <Example dir={dir} span name="ColorSelector + SizeSelector (linked)" props="ColorSelector: product · value · size · onChange · compact=false — SizeSelector: product · colorSlug · value · onChange · error" note="Live: pick a colour then a size. The colour name is written beside the label. Sizes with no stock in that colour are struck through; a Bordeaux dot marks one or two units left. Picking a colour that lacks the chosen size clears it and shows the hint.">
        <div className="grid gap-8 md:grid-cols-2">
          <ColorSelector product={product} value={color} size={size} onChange={selectColor} />
          <div>
            <span className="field-label">{dict.common.size}</span>
            <SizeSelector product={product} colorSlug={color} value={size} onChange={(s) => { setSize(s); setError(null); }} error={error} />
          </div>
        </div>
      </Example>
      <Example dir={dir} name="ColorSelector" props='compact · size="L"' note="Compact (no label). With size L fixed, colourways lacking L are struck.">
        <ColorSelector product={product} value={compactColor} size="L" onChange={setCompactColor} compact />
      </Example>
      <Example dir={dir} name="SizeSelector" props="error={dict.product.selectSize}" note="Validation error under the group, in Bordeaux.">
        <SizeSelector product={product} colorSlug={product.colorways[0].slug} value={errSize} onChange={setErrSize} error={errSize ? null : dict.product.selectSize} />
      </Example>
      <Example dir={dir} name="SizeSelector" props="product={lowStock}" note="Low stock: one unit of S and M, none of L.">
        <SizeSelector product={lowStock} colorSlug={lowStock.colorways[0].slug} value={null} onChange={() => undefined} />
      </Example>
      <Example dir={dir} name="SizeSelector" props="product={soldOut}" note="Every size out of stock: all buttons disabled and struck.">
        <SizeSelector product={soldOut} colorSlug={soldOut.colorways[0].slug} value={null} onChange={() => undefined} />
      </Example>
      <Example dir={dir} name="ColorSelector" props="product={soldOut}" note="No stock in any colourway: swatches struck and dimmed, still selectable.">
        <ColorSelector product={soldOut} value={soldOut.colorways[0].slug} size={null} onChange={() => undefined} />
      </Example>
    </>
  );
}
