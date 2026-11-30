import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { Input, Textarea, Select, Checkbox } from "@/components/ui/Field";
import { Skeleton, ProductCardSkeleton, EmptyState, ErrorState, Badge, Tooltip } from "@/components/ui/States";
import { SectionHeading, Price, GoldRule, Eyebrow } from "@/components/ui/Typography";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Accordion } from "@/components/ui/Accordion";
import { LineItem, PriceSummary } from "@/components/commerce";
import { ProductCard } from "@/features/products/components/ProductCard";
import { LazyQuickView } from "@/features/products/components/LazyQuickView";
import { WishlistButton } from "@/features/wishlist/components/WishlistButton";
import { PageHeader } from "@/components/editorial/PageHeader";
import { Wordmark, Monogram } from "@/components/brand/Logo";
import { MonogramLoader } from "@/components/brand/MonogramLoader";
import * as Icons from "@/components/icons";
import { getDictionary, href, localeMetadata, resolveLocale, dirOf } from "@/lib/i18n";
import { getProvider } from "@/services/data/provider";
import type { Product } from "@/types/index";
import { Section, Group, Example, TokenTable, Code } from "./primitives";
import { SnapCarousel } from "@/components/mobile/SnapCarousel";
import { SectionIndex, ChoiceCardDemo, StepperDemo, OverlayDemo, ToastDemo, SelectorDemo } from "./Showcase";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, () => ({ path: "/design-system", title: "Design System", description: "Internal component preview", noindex: true }));

/* ── Token data, transcribed from src/styles/tokens.css ───────────────── */
const brandColours = [
  { token: "green", hex: "#1f3f34", cls: "bg-green", note: "Edel Green — Pantone 5535 C" },
  { token: "green-deep", hex: "#16302a", cls: "bg-green-deep" },
  { token: "green-soft", hex: "#2a5245", cls: "bg-green-soft" },
  { token: "green-mist", hex: "#e9eeeb", cls: "bg-green-mist" },
  { token: "bordeaux", hex: "#6b2131", cls: "bg-bordeaux", note: "Bordeaux — Pantone 7421 C" },
  { token: "bordeaux-deep", hex: "#521826", cls: "bg-bordeaux-deep" },
  { token: "bordeaux-soft", hex: "#8a3a4b", cls: "bg-bordeaux-soft" },
  { token: "gold", hex: "#c2a062", cls: "bg-gold", note: "digital fallback for hot foil" },
  { token: "gold-soft", hex: "#d9c293", cls: "bg-gold-soft" },
  { token: "gold-deep", hex: "#a98849", cls: "bg-gold-deep" },
  { token: "gold-ink", hex: "#7f6230", cls: "bg-gold-ink", note: "small text on light surfaces (≥ 4.5:1)" },
];
const neutralColours = [
  { token: "ivory", hex: "#f7f3ec", cls: "bg-ivory", note: "page canvas" },
  { token: "ivory-deep", hex: "#efe9df", cls: "bg-ivory-deep" },
  { token: "ivory-dark", hex: "#e5ddcf", cls: "bg-ivory-dark" },
  { token: "marble", hex: "#f4efe6", cls: "bg-marble" },
  { token: "travertine", hex: "#e9e1d3", cls: "bg-travertine" },
  { token: "ink", hex: "#1e1e1c", cls: "bg-ink", note: "body text" },
  { token: "stone", hex: "#655f57", cls: "bg-stone", note: "secondary text, ≥ 5:1 on ivory" },
  { token: "line", hex: "#ddd5c6", cls: "bg-line", note: "hairline borders" },
];
const semanticColours = [
  { token: "success", hex: "#2f6b4f", cls: "bg-success" },
  { token: "warning", hex: "#a98849", cls: "bg-warning" },
  { token: "danger", hex: "#8a2b3a", cls: "bg-danger" },
  { token: "info", hex: "#2a5245", cls: "bg-info" },
];
const textScale: Array<[string, string, string]> = [
  ["2xs", "0.625rem", "10px · line-height 1.4 · hairline labels"], ["xs", "0.75rem", "12px"], ["sm", "0.875rem", "14px"], ["base", "1rem", "16px"], ["lg", "1.125rem", "18px"],
  ["xl", "1.25rem", "20px"], ["2xl", "1.5rem", "24px"], ["3xl", "1.875rem", "30px"], ["4xl", "2.25rem", "36px"], ["5xl", "3rem", "48px"], ["6xl", "3.75rem", "60px"], ["7xl", "4.5rem", "72px"], ["8xl", "5.25rem", "84px"],
];

function Swatch({ token, hex, cls, note }: { token: string; hex: string; cls: string; note?: string }) {
  return (
    <div dir="ltr" className="border border-line font-latin">
      <div className={`h-20 ${cls}`} />
      <div className="px-3 py-2.5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-green">{token}</p>
        <p className="text-xs text-stone">{hex}</p>
        {note && <p className="mt-1 text-[11px] leading-snug text-stone/80">{note}</p>}
      </div>
    </div>
  );
}

/** Derived catalogue fixtures so every stock state is visible without touching the demo store. */
function fixtures(products: Product[]) {
  const base = products.find((p) => p.colorways.length > 1) ?? products[0];
  const single = products.find((p) => p.colorways.length === 1 && p.newArrival) ?? products[0];
  const soldOut: Product = { ...single, id: `${single.id}-sold-out`, variants: single.variants.map((v) => ({ ...v, stock: 0 })) };
  const lowStock: Product = { ...single, id: `${single.id}-low-stock`, variants: single.variants.map((v) => ({ ...v, stock: v.size === "L" ? 0 : 1 })) };
  return { base, single, soldOut, lowStock };
}

export default async function DesignSystemPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dir = dirOf(locale);
  const d = getDictionary(locale);
  const en = getDictionary("en");
  const ar = getDictionary("ar");
  const provider = await getProvider();
  const all = await provider.listProducts();
  const { base, single, soldOut, lowStock } = fixtures(all);
  const line = { locale, image: base.images[0].url, name: base.name, colorName: base.colorways[0].name, colorHex: base.colorways[0].hex, size: "M", sizeLabel: d.common.size, quantity: 2, total: base.price * 2 };
  const summaryLabels = { subtotal: d.common.subtotal, shipping: d.common.shipping, total: d.common.total, free: d.common.free };
  const icons = Object.entries(Icons);

  return (
    <div className="container-edel py-12 lg:py-16">
      <header dir="ltr" className="max-w-3xl font-latin">
        <p className="eyebrow">Internal · noindex</p>
        <h1 className="display-lg font-latin-display mt-4 text-green">Design System</h1>
        <p className="lede mt-5">
          Every token, utility and component of the LA EDEL storefront in one place. Tokens live in <Code>src/styles/tokens.css</Code>, utilities in <Code>src/app/globals.css</Code>, primitives in <Code>src/components/ui</Code>.
          Captions stay in English; component strings come from the <Code>{locale}</Code> dictionary, so the Arabic page shows every piece in RTL. Hover states are CSS and not reproduced here.
        </p>
        <div className="mt-6 flex gap-4">
          <TextLink href="/en/design-system">English</TextLink>
          <TextLink href="/ar/design-system">العربية</TextLink>
        </div>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-16">
        <aside className="hidden lg:block"><div className="sticky top-28"><SectionIndex /></div></aside>

        <div className="min-w-0">
          {/* 01 ─────────────────────────────────────────────────────────── */}
          <Section id="foundations" n="01" title="Foundations" intro="Colour is 70 % Edel Green, 20 % Bordeaux, 10 % gold on a warm ivory canvas. The brand is rectilinear: hairline borders, no rounded cards, no gradients, soft green-tinted shadows only.">
            <Group title="Brand colours" cols={4}>{brandColours.map((c) => <Swatch key={c.token} {...c} />)}</Group>
            <Group title="Neutral canvas" cols={4}>{neutralColours.map((c) => <Swatch key={c.token} {...c} />)}</Group>
            <Group title="Semantic" cols={4}>{semanticColours.map((c) => <Swatch key={c.token} {...c} />)}</Group>
            <Group title="Surfaces" note="Utilities from globals.css for textured or framed areas." cols={3}>
              <Example dir={dir} name=".texture-marble" surface="marble" className="min-h-32" note="Marble canvas: radial highlights over a turbulence tile." ><span className="caps-sm text-green">{d.shop.allEyebrow}</span></Example>
              <Example dir={dir} name=".gold-frame" className="min-h-32" note="Inner hairline frame inset 0.75rem (used by Dialog and the hero)."><div className="gold-frame h-24 bg-ivory-deep" /></Example>
              <Example dir={dir} name=".arch / .arch-sm" note="The only curve in the system: image arches."><div className="flex gap-4"><div className="arch h-24 w-16 bg-green" /><div className="arch-sm h-24 w-16 bg-bordeaux" /></div></Example>
            </Group>
            <Group title="Layout" cols={2}>
              <TokenTable caption="Container & breakpoints" head={["Token", "Value", "Note"]} rows={[
                ["--container-edel", "1440px", <><Code>.container-edel</Code> = max-w 1440 · px-5 / sm:px-8 / lg:px-12</>],
                ["--breakpoint-xs", "390px", "iPhone-width guard"], ["--breakpoint-sm", "640px", ""], ["--breakpoint-md", "768px", ""], ["--breakpoint-lg", "1024px", "sidebar layouts switch on"], ["--breakpoint-xl", "1280px", ""], ["--breakpoint-2xl", "1536px", ""],
              ]} />
              <TokenTable caption="Spacing additions" head={["Token", "Value", "Use"]} rows={[
                ["--spacing-gutter", "1.25rem", "page gutter on phones (p-gutter)"], ["--spacing-section", "5rem", "vertical rhythm between sections (py-section)"], ["--spacing-section-lg", "7rem", "desktop section rhythm"],
                ["Tailwind scale", "0.25rem × n", "default spacing scale remains available"],
              ]} />
            </Group>
            <Group title="Borders, shadows, layers" cols={3}>
              <TokenTable caption="Radius" head={["Token", "Value", "Use"]} rows={[["--radius-none", "0", "everything"], ["--radius-hairline", "1px", "optical softening only"], ["--radius-pill", "999px", "colour dots and swatches"]]} />
              <TokenTable caption="Shadows" head={["Token", "Value"]} rows={[["--shadow-card", "0 30px 60px -30px rgb(31 63 52 / 0.45)"], ["--shadow-drawer", "0 20px 40px -20px rgb(31 63 52 / 0.35)"], ["--shadow-stage", "0 40px 80px -30px rgb(0 0 0 / 0.6)"]]} />
              <TokenTable caption="Z-index" head={["Token", "Value", "Use"]} rows={[["--z-header", "40", "sticky header"], ["--z-drawer", "50", "Drawer"], ["--z-modal", "50", "Dialog"], ["--z-lightbox", "60", "gallery zoom, Toaster"], ["--z-loader", "100", "entrance curtain, skip link"]]} />
            </Group>
            <Group title="Motion" cols={2}>
              <TokenTable caption="Easing & duration" head={["Token", "Value", "Use"]} rows={[
                ["--ease-luxe", "cubic-bezier(0.22, 1, 0.36, 1)", "every reveal, button and drawer"], ["--ease-soft", "cubic-bezier(0.4, 0, 0.2, 1)", "colour changes"],
                ["--duration-fast", "200ms", "hover colour"], ["--duration-base", "500ms", "buttons, drawers"], ["--duration-slow", "900ms", "scroll reveals"], ["--duration-cinematic", "1400ms", "image reveals"],
              ]} />
              <TokenTable caption="Animations" head={["Token", "Definition", "Preview"]} rows={[
                ["--animate-fade-up", "fade-up 0.9s ease-luxe both", <span key="a" className="inline-block animate-fade-up bg-green px-3 py-1 text-xs text-ivory">fade-up</span>],
                ["--animate-page-enter", "fade-up 0.6s ease-luxe backwards", "template.tsx page transitions"],
                ["--animate-fade-in", "fade-in 0.5s ease both", <span key="b" className="inline-block animate-fade-in bg-bordeaux px-3 py-1 text-xs text-ivory">fade-in</span>],
                ["--animate-shimmer", "shimmer 2.4s linear infinite", <span key="c" className="skeleton inline-block h-4 w-24 align-middle" />],
                ["--animate-hero-zoom", "hero-zoom 2.4s ease-luxe both", "hero photography settle"],
                ["--animate-breathe", "breathe 2.2s ease-in-out infinite", <span key="d" className="inline-block animate-breathe text-gold"><Monogram className="h-5 w-5" /></span>],
              ]} />
            </Group>
          </Section>

          {/* 02 ─────────────────────────────────────────────────────────── */}
          <Section id="typography" n="02" title="Typography" intro="Castoro Titling for display, Jost (300/400/500) for body and interface, Amiri for Arabic, Cormorant Garamond italic for accent phrases and numerals. Headings and body switch to Amiri automatically under dir=rtl; .font-latin and .font-latin-display keep the wordmark and prices in their Latin faces.">
            <Group title="Typefaces" cols={2}>
              <Example dir="ltr" name="font-display" props="Castoro Titling 400 · letter-spacing 0.02em · line-height 1.15"><p className="font-display text-4xl text-green">{en.brand.tagline}</p><p className="font-display mt-2 text-sm uppercase tracking-brand text-green">LA EDEL</p></Example>
              <Example dir="rtl" name="font-arabic" props="Amiri 400 / 700 · line-height 1.85"><p className="font-arabic text-4xl leading-arabic text-green">{ar.brand.tagline}</p><p className="font-arabic mt-2 text-base leading-arabic text-stone">{ar.brand.statement}</p></Example>
              <Example dir="ltr" name="font-body" props="Jost 300 (default) · 400 · 500"><p className="font-body text-lg font-light">{en.brand.statement}</p><p className="font-body text-lg font-normal">{en.brand.statement}</p><p className="font-body text-lg font-medium">{en.brand.statement}</p></Example>
              <Example dir="ltr" name=".accent / .numeral" props="Cormorant Garamond italic 400 / 500" note="Accent falls back to Amiri upright under RTL."><p className="accent text-3xl text-gold-ink">{en.about.eyebrow}</p><p className="numeral mt-3 text-2xl text-gold">01 · 02 · 03 — 1 250</p></Example>
            </Group>
            <Group title="Display utilities" note="Responsive sizes; each adopts the Arabic face and 1.4 line-height in RTL." cols={1}>
              <Example dir={dir} name=".display-xl" props="2.4rem → 5xl → 6xl → 4.25rem"><p className="display-xl text-green">{d.about.title}</p></Example>
              <Example dir={dir} name=".display-lg" props="3xl → 4xl → 5xl"><p className="display-lg text-green">{d.shop.allTitle}</p></Example>
              <Example dir={dir} name=".display-md" props="2xl → 3xl → 4xl"><p className="display-md text-green">{d.sizeGuide.title}</p></Example>
            </Group>
            <Group title="Text utilities" cols={3}>
              <Example dir={dir} name=".eyebrow" props="Jost 11px · uppercase · tracking 0.22em · gold-ink (RTL: 13px, no tracking)"><p className="eyebrow">{d.shop.allEyebrow}</p></Example>
              <Example dir={dir} name=".lede" props="base → lg · leading-relaxed · stone"><p className="lede">{d.shop.allBody}</p></Example>
              <Example dir={dir} name=".caps-xs / .caps-sm / .caps-md" props="10 / 11 / 12px tracked capitals (RTL: 12 / 13 / 14px, no transform)"><p className="caps-xs text-green">{d.common.newBadge} · {d.common.soldOut}</p><p className="caps-sm mt-2 text-green">{d.common.subtotal}</p><p className="caps-md mt-2 text-green">{d.common.addToBag}</p></Example>
              <Example dir={dir} name=".nav-link" props="12px · uppercase · tracking 0.2em · green → bordeaux"><span className="nav-link">{d.nav.newArrivals}</span></Example>
              <Example dir={dir} name=".field-label" props="11px · uppercase · tracking 0.18em · green"><span className="field-label">{d.checkout.email}</span></Example>
              <Example dir={dir} name=".gold-rule / GoldRule" props="h-px w-16 bg-gold · center"><div className="gold-rule" /><GoldRule center className="mt-4" /></Example>
            </Group>
            <Group title="Tracking & leading" cols={2}>
              <TokenTable caption="Letter-spacing" head={["Token", "Value", "Use"]} rows={[["--tracking-brand", "0.3em", "wordmark (+300)"], ["--tracking-eyebrow", "0.22em", ".eyebrow"], ["--tracking-nav", "0.2em", "navigation, buttons"], ["--tracking-label", "0.18em", "field labels, badges"], ["--leading-display", "1.1", "display headings"], ["--leading-arabic", "1.85", "Arabic body"]]} />
              <TokenTable caption="Type scale (--text-*)" head={["Step", "rem", "Note"]} rows={textScale} />
            </Group>
          </Section>

          {/* 03 ─────────────────────────────────────────────────────────── */}
          <Section id="buttons" n="03" title="Buttons & links" intro="Button renders a <button>, or a Next <Link> when href is given. Variants map 1:1 to the .btn-* utilities, so raw anchors can use the same classes. Loading shows the breathing ring and blocks interaction; disabled uses opacity 50.">
            <Group title="Button variants · default / disabled / loading" cols={3}>
              {(["primary", "gold", "bordeaux", "outline", "ghost"] as const).map((v) => (
                <Example key={v} dir={dir} name="Button" props={`variant="${v}"`} note="default · disabled · loading">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant={v}>{d.common.addToBag}</Button>
                    <Button variant={v} disabled>{d.common.addToBag}</Button>
                    <Button variant={v} loading>{d.checkout.placing}</Button>
                  </div>
                </Example>
              ))}
              <Example dir={dir} surface="green" name="Button" props='variant="outline-light"' note="For green and Bordeaux surfaces.">
                <div className="flex flex-wrap items-center gap-3"><Button variant="outline-light">{d.common.discoverCollection}</Button><Button variant="outline-light" disabled>{d.common.discoverCollection}</Button><Button variant="outline-light" loading>{d.common.loading}</Button></div>
              </Example>
            </Group>
            <Group title="Sizes, width and links" cols={3}>
              <Example dir={dir} name="Button" props='size="sm" · "md" · "lg"'><div className="flex flex-wrap items-center gap-3"><Button size="sm">{d.common.save}</Button><Button size="md">{d.common.save}</Button><Button size="lg">{d.common.save}</Button></div></Example>
              <Example dir={dir} name="Button" props="full"><Button full variant="gold">{d.common.proceedToCheckout}</Button></Example>
              <Example dir={dir} name="Button" props='href={href(locale, "/shop")} · variant="outline"' note="Renders a Next Link with identical styling."><Button href={href(locale, "/shop")} variant="outline">{d.common.viewAll}</Button></Example>
              <Example dir={dir} name="Button" props='type="submit" · className="…"' note="Native button attributes pass through; focus ring is the global 2px gold outline (Tab to see it)."><Button type="submit" variant="bordeaux" className="min-w-48">{d.checkout.placeOrder}</Button></Example>
              <Example dir={dir} name="<Link className=&quot;btn-primary&quot;>" props=".btn-primary / .btn-gold / .btn-bordeaux / .btn-outline / .btn-ghost" note="Utility classes used directly on anchors in editorial pages."><div className="flex flex-wrap gap-3"><Link href={href(locale, "/shop")} className="btn-primary">{d.common.discoverCollection}</Link><Link href={href(locale, "/experience")} className="btn-outline">{d.common.discoverExperience}</Link></div></Example>
            </Group>
            <Group title="Text links" cols={3}>
              <Example dir={dir} name="TextLink" props='href · tone="green"' note="Hairline underline draws in from the start on hover."><TextLink href={href(locale, "/about")}>{d.common.discoverStory}</TextLink></Example>
              <Example dir={dir} surface="green" name="TextLink" props='tone="gold"'><TextLink href={href(locale, "/about")} tone="gold">{d.common.discoverStory}</TextLink></Example>
              <Example dir={dir} surface="bordeaux" name="TextLink" props='tone="ivory"'><TextLink href={href(locale, "/about")} tone="ivory">{d.common.discoverStory}</TextLink></Example>
              <Example dir={dir} name=".link-underline" props="on any inline element" note="The raw utility behind TextLink."><a href="#buttons" className="link-underline text-sm text-green">{d.common.learnMore}</a></Example>
              <Example dir={dir} name="Inline text link" props="underline underline-offset-4 hover:text-bordeaux" note="Pattern for links inside running copy (policies, size guide)."><p className="text-sm text-stone">{d.sizeGuide.help} <Link href={href(locale, "/contact")} className="text-green underline underline-offset-4 hover:text-bordeaux">{d.footer.contact}</Link></p></Example>
            </Group>
          </Section>

          {/* 04 ─────────────────────────────────────────────────────────── */}
          <Section id="forms" n="04" title="Forms" intro="Field primitives wrap a label, control and hint or error. Every control takes the .field utility (hairline border, white-70 fill, green focus border). Errors switch the border to Bordeaux and announce via role=alert.">
            <Group title="Input" cols={3}>
              <Example dir={dir} name="Input" props='id · label · hint · type="email" · required'><Input id="ds-email" label={d.checkout.email} hint={d.checkout.guest} type="email" required placeholder="name@example.com" dir="ltr" /></Example>
              <Example dir={dir} name="Input" props="error={…}" note="aria-invalid + aria-describedby → error id"><Input id="ds-email-err" label={d.checkout.email} error={d.checkout.fields.invalidEmail} type="email" defaultValue="name@" dir="ltr" /></Example>
              <Example dir={dir} name="Input" props="disabled"><Input id="ds-disabled" label={d.checkout.fullName} disabled defaultValue="LA EDEL" /></Example>
              <Example dir={dir} name="Input" props="optionalLabel={dict.common.optional}" note="Optional tag shows only when the field is not required."><Input id="ds-apartment" label={d.checkout.apartment} optionalLabel={d.common.optional} /></Example>
              <Example dir={dir} name="Input" props='type="tel" · inputMode="numeric" · dir="ltr"' note="Phone and email are forced LTR in both locales."><Input id="ds-phone" label={d.checkout.phone} hint={d.checkout.phoneHint} type="tel" inputMode="numeric" dir="ltr" /></Example>
              <Example dir={dir} name="Input" props="required · error={requiredField}"><Input id="ds-required" label={d.checkout.area} placeholder={d.checkout.areaPlaceholder} required error={d.checkout.fields.requiredField} /></Example>
            </Group>
            <Group title="Textarea, Select, Checkbox" cols={3}>
              <Example dir={dir} name="Textarea" props="rows={4} · optionalLabel"><Textarea id="ds-notes" label={d.checkout.notes} optionalLabel={d.common.optional} rows={4} /></Example>
              <Example dir={dir} name="Select" props="children: <option>"><Select id="ds-sort" label={d.shop.sort} defaultValue="featured"><option value="featured">{d.shop.sortFeatured}</option><option value="newest">{d.shop.sortNewest}</option><option value="price-asc">{d.shop.sortPriceAsc}</option><option value="price-desc">{d.shop.sortPriceDesc}</option></Select></Example>
              <Example dir={dir} name="Select" props="error · disabled"><Select id="ds-sort-err" label={d.shop.sort} error={d.checkout.fields.requiredField} className="mb-4"><option value="">—</option></Select><Select id="ds-sort-dis" label={d.shop.sort} disabled><option>{d.shop.sortFeatured}</option></Select></Example>
              <Example dir={dir} name="Checkbox" props="id · label (ReactNode) · defaultChecked · disabled"><div className="space-y-3"><Checkbox id="ds-agree" label={d.checkout.agree} /><Checkbox id="ds-agree-on" label={d.checkout.agree} defaultChecked /><Checkbox id="ds-agree-dis" label={d.checkout.agree} disabled /></div></Example>
              <Example dir={dir} name=".field" props="raw utility on <input>" note="Newsletter and search use the bare class without a label."><input className="field" placeholder={d.common.emailPlaceholder} aria-label={d.common.emailPlaceholder} /></Example>
              <Example dir={dir} name="Input" props="focus (CSS)" note="Click into the field: border and background shift to green and white; :focus-visible adds the gold outline."><Input id="ds-focus" label={d.checkout.street} /></Example>
            </Group>
            <Group title="Choice cards" cols={1}>
              <ChoiceCardDemo dir={dir} />
            </Group>
          </Section>

          {/* 05 ─────────────────────────────────────────────────────────── */}
          <Section id="feedback" n="05" title="Feedback & states" intro="Loading is the ivory shimmer; empty and error states are built around the monogram; badges are tracked hairline labels; toasts are quiet and self-dismissing.">
            <Group title="Loading" cols={3}>
              <Example dir={dir} name="Skeleton" props='className="h-4 w-2/3"' note="aria-hidden shimmer block."><div className="space-y-3"><Skeleton className="h-6 w-1/2" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></div></Example>
              <Example dir={dir} name="ProductCardSkeleton" props="—"><div className="max-w-56"><ProductCardSkeleton /></div></Example>
              <Example dir={dir} name="MonogramLoader" props="label={dict.loader.label}" note="role=status; min-height 60vh in situ (reduced here)." className="[&>[role=status]]:min-h-40"><MonogramLoader label={d.loader.label} /></Example>
            </Group>
            <Group title="Empty & error" cols={2}>
              <Example dir={dir} name="EmptyState" props="title · hint · action" note="Monogram in gold, display-md title, lede hint."><EmptyState title={d.wishlist.empty} hint={d.wishlist.emptyHint} action={<Button href={href(locale, "/shop")} variant="outline">{d.common.discoverCollection}</Button>} className="py-10" /></Example>
              <Example dir={dir} name="ErrorState" props="title · hint · action" note="Used by error.tsx boundaries."><ErrorState title={d.errors.somethingWrong} hint={d.errors.notFoundBody} action={<Button variant="bordeaux">{d.errors.tryAgain}</Button>} /></Example>
              <Example dir={dir} name="EmptyState" props="title only"><EmptyState title={d.shop.empty} className="py-10" /></Example>
              <Example dir={dir} name="ErrorState" props="title only"><ErrorState title={d.errors.notFoundTitle} /></Example>
            </Group>
            <Group title="Badges & tooltip" cols={3}>
              <Example dir={dir} name="Badge" props='tone="ivory" · "gold" · "bordeaux" · "green"' surface="white"><div className="flex flex-wrap gap-2"><Badge>{d.common.newBadge}</Badge><Badge tone="gold">{d.common.sampleBadge}</Badge><Badge tone="bordeaux">{d.common.soldOut}</Badge><Badge tone="green">{d.common.inStock}</Badge></div></Example>
              <Example dir={dir} name="Badge" props="on photography" note="Ivory and Bordeaux tones sit over product images." className="bg-green-soft"><div className="flex flex-wrap gap-2"><Badge>{d.common.newBadge}</Badge><Badge tone="bordeaux">{d.common.soldOut}</Badge><Badge tone="gold">{d.common.lowStock}</Badge></div></Example>
              <Example dir={dir} name="Tooltip" props="text · children" note="CSS only: hover or focus the heart. Positioned above, centred."><div className="pt-10"><Tooltip text={d.common.addToWishlist}><WishlistButton productId="ds-tooltip" className="border border-line p-2" /></Tooltip></div></Example>
            </Group>
            <Group title="Toasts" cols={1}>
              <ToastDemo dir={dir} />
            </Group>
          </Section>

          {/* 06 ─────────────────────────────────────────────────────────── */}
          <Section id="overlays" n="06" title="Overlays" intro="Drawer and Dialog stay mounted and animate with CSS (translate + visibility). Both lock body scroll, trap focus, restore focus on close and close on Escape or backdrop click. The backdrop is green-deep at 60 % with a 2px blur.">
            <Group title="Drawer & Dialog" cols={3}>
              <OverlayDemo dir={dir} />
            </Group>
          </Section>

          {/* 07 ─────────────────────────────────────────────────────────── */}
          <Section id="commerce" n="07" title="Commerce" intro="Prices keep Latin digits in both languages. Stock is held per colour × size; selectors, cards and badges all derive their state from the variants.">
            <Group title="Price" cols={3}>
              <Example dir={dir} name="Price" props='amount={1250} locale="en"'><Price amount={1250} locale="en" className="text-xl text-green" /></Example>
              <Example dir={dir} name="Price" props='amount={1250} locale="ar"' note="Latin digits, ر.ق suffix."><Price amount={1250} locale="ar" className="text-xl text-green" /></Example>
              <Example dir={dir} name="Price" props="amount={99.5} · fractional"><Price amount={99.5} locale={locale} className="text-xl text-green" /></Example>
            </Group>
            <Group title="Quantity" cols={3}>
              <StepperDemo dir={dir} />
            </Group>
            <Group title="Line items" cols={2}>
              <Example dir={dir} name="LineItem" props='density="sm" · href · controls' note="Drawer density: 56px thumbnail, stepper and remove link in the controls row."><ul><LineItem {...line} href={href(locale, `/products/${base.slug}`)} className="first:pt-0" controls={<><span className="caps-xs text-stone">{d.common.quantity}: <span className="font-latin">2</span></span><button type="button" className="caps-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline">{d.common.remove}</button></>} /></ul></Example>
              <Example dir={dir} name="LineItem" props='density="md" · no href' note="Bag page density; read-only (order confirmation) when href is omitted."><ul><LineItem {...line} density="md" /></ul></Example>
            </Group>
            <Group title="Price summary" cols={3}>
              <Example dir={dir} name="PriceSummary" props="shipping={null} · shippingNote" note="Delivery not yet known."><PriceSummary locale={locale} subtotal={base.price * 2} shipping={null} shippingNote={d.common.calculatedAtCheckout} total={base.price * 2} labels={summaryLabels} /></Example>
              <Example dir={dir} name="PriceSummary" props="shipping={0}" note="Zero fee renders labels.free."><PriceSummary locale={locale} subtotal={base.price * 2} shipping={0} total={base.price * 2} labels={summaryLabels} /></Example>
              <Example dir={dir} name="PriceSummary" props="shipping={25} · children" note="Extra rows (e.g. discount) slot in before the rule."><PriceSummary locale={locale} subtotal={base.price * 2} shipping={25} total={base.price * 2 + 25} labels={summaryLabels}><div className="flex justify-between"><dt className="text-stone">{d.common.zone}</dt><dd className="font-latin">25</dd></div></PriceSummary></Example>
            </Group>
            <Group title="Size & colour selectors" cols={3}>
              <SelectorDemo dir={dir} product={base} soldOut={soldOut} lowStock={lowStock} />
            </Group>
            <Group title="Product card" note="Hover reveals the second image and the quick-view bar; the colour dots preview a colourway. Quick view opens the real dialog." cols={4}>
              <Example dir={dir} name="ProductCard" props="product (3 colourways) · index · priority" note="New badge, colour count, dots."><ProductCard product={base} priority /></Example>
              <Example dir={dir} name="ProductCard" props="single colourway" note="No colour count."><ProductCard product={single} /></Example>
              <Example dir={dir} name="ProductCard" props="low stock (≤ 3 units)" note="Bordeaux note after the colour."><ProductCard product={lowStock} /></Example>
              <Example dir={dir} name="ProductCard" props="sold out (all stock 0)" note="Bordeaux badge; dots dimmed."><ProductCard product={soldOut} /></Example>
              <Example dir={dir} name="ProductCardSkeleton" props="loading grid"><ProductCardSkeleton /></Example>
            </Group>
            <Group title="Wishlist" cols={3}>
              <Example dir={dir} name="WishlistButton" props="productId · className" note="Icon only; toggles, persists in localStorage and toasts."><WishlistButton productId={base.id} /></Example>
              <Example dir={dir} name="WishlistButton" props="labelled" note="Active state fills the heart in Bordeaux."><WishlistButton productId={base.id} labelled /></Example>
              <Example dir={dir} name="WishlistButton" props='className="h-9 w-9 justify-center rounded-full bg-ivory/80"' note="As placed over product photography." className="bg-green-soft"><WishlistButton productId={single.id} className="h-9 w-9 justify-center rounded-full bg-ivory/80 backdrop-blur-sm" /></Example>
            </Group>
            <Group title="Navigation & editorial" cols={2}>
              <Example dir={dir} name="Breadcrumbs" props="items[{label, href?}]" note="Chevron flips under RTL; last item is aria-current."><Breadcrumbs items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.dresses, href: href(locale, "/shop") }, { label: base.name[locale] }]} /></Example>
              <Example dir={dir} surface="green" name="Breadcrumbs" props="light"><Breadcrumbs light items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.ourStory }]} /></Example>
              <Example dir={dir} name="Accordion" props="items[{title, content}] · defaultOpen={0}" note="One panel open at a time; grid-rows transition."><Accordion items={[{ title: d.product.details, content: <ul className="list-disc ps-5">{base.details.map((x) => <li key={x.en}>{x[locale]}</li>)}</ul> }, { title: d.product.care, content: d.product.careNote }, { title: d.product.delivery, content: d.product.deliveryNote }]} /></Example>
              <Example dir={dir} name="Accordion" props="defaultOpen={null}" note="All closed."><Accordion defaultOpen={null} items={[{ title: d.faq.title, content: d.faq.body }]} /></Example>
              <Example dir={dir} span name="PageHeader" props='eyebrow · title · body · crumbs · tone="ivory"' className="p-0"><PageHeader eyebrow={d.sizeGuide.eyebrow} title={d.sizeGuide.title} body={d.sizeGuide.body} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.footer.sizeGuide }]} /></Example>
              <Example dir={dir} span name="PageHeader" props='tone="green"' className="p-0"><PageHeader eyebrow={d.shop.newEyebrow} title={d.shop.newTitle} body={d.shop.allBody} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.newArrivals }]} tone="green" /></Example>
              <Example dir={dir} name="SectionHeading" props='eyebrow · title · lede · align="center" · tone="light"'><SectionHeading eyebrow={d.shop.allEyebrow} title={d.shop.allTitle} lede={d.shop.allBody} /></Example>
              <Example dir={dir} surface="green" name="SectionHeading" props='accent · tone="dark" · align="start" · as="h3"'><SectionHeading accent={d.about.eyebrow} title={d.about.title} lede={d.about.p1} tone="dark" align="start" as="h3" /></Example>
              <Example dir={dir} name="Eyebrow" props='tone="light"'><Eyebrow>{d.shop.allEyebrow}</Eyebrow></Example>
              <Example dir={dir} surface="bordeaux" name="Eyebrow" props='tone="dark"'><Eyebrow tone="dark">{d.shop.allEyebrow}</Eyebrow></Example>
            </Group>
          </Section>

          {/* 08 ─────────────────────────────────────────────────────────── */}
          <Section id="brand" n="08" title="Brand & icons" intro="The wordmark and monogram are CSS masks over currentColor: gold on green or Bordeaux, green on light surfaces. Icons are 24px, 1.25 stroke, currentColor, aria-hidden.">
            <Group title="Wordmark & monogram" cols={3}>
              <Example dir={dir} name="Wordmark" props='className="h-6 w-auto text-green"' note="role=img, aria-label defaults to LA EDEL."><Wordmark className="h-6 w-auto text-green" /></Example>
              <Example dir={dir} surface="green" name="Wordmark" props='className="h-6 w-auto text-gold"'><Wordmark className="h-6 w-auto text-gold" /></Example>
              <Example dir={dir} surface="bordeaux" name="Wordmark" props='className="h-6 w-auto text-gold-soft"'><Wordmark className="h-6 w-auto text-gold-soft" /></Example>
              <Example dir={dir} name="Monogram" props='className="h-14 w-14 text-green"'><Monogram className="h-14 w-14 text-green" /></Example>
              <Example dir={dir} surface="green" name="Monogram" props='className="h-14 w-14 text-gold"'><Monogram className="h-14 w-14 text-gold" /></Example>
              <Example dir={dir} name="Monogram" props='className="animate-breathe text-gold"' note="The loading pulse (see MonogramLoader)."><div className="animate-breathe inline-block text-gold"><Monogram className="h-14 w-14" /></div></Example>
            </Group>
            <Group title="Icons" note="src/components/icons — every export, at 24px in green." cols={1}>
              <div dir="ltr" className="grid grid-cols-3 border-s border-t border-line font-latin sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9">
                {icons.map(([name, Icon]) => (
                  <div key={name} className="flex flex-col items-center gap-3 border-b border-e border-line bg-white/40 px-2 py-5">
                    <Icon className="h-6 w-6 text-green" />
                    <span className="text-[10px] text-stone">{name}</span>
                  </div>
                ))}
              </div>
              <Example dir={dir} name="HeartIcon" props="filled" note="The only icon with a fill prop."><div className="flex gap-4 text-bordeaux"><Icons.HeartIcon className="h-6 w-6" /><Icons.HeartIcon className="h-6 w-6" filled /></div></Example>
            </Group>
          </Section>
          <Section id="mobile" n="09" title="Mobile" intro="Phones get an app-like shell: a bottom tab bar (home, shop, search, wishlist, bag) with the safe-area inset, bottom sheets instead of side drawers, sticky action bars that follow the in-flow control, and horizontal snap rails for editorial chapters. Resize the window below 1024px to see the tab bar; see docs/MOBILE_STUDY.md.">
            <Group title="Snap rail" note="components/mobile/SnapCarousel — scroll-snap, momentum, dots driven by an IntersectionObserver. Used for the product gallery and home rails on phones." cols={1}>
              <Example dir={dir} name="SnapCarousel" props="items · peek · dots · label" surface="white">
                <SnapCarousel label="Demo" peek items={all.slice(0, 4).map((p) => <div key={p.id} className="relative aspect-[3/4] overflow-hidden bg-ivory-deep"><Image src={p.images[0]?.url ?? ""} alt="" fill sizes="78vw" className="object-cover" /></div>)} />
              </Example>
            </Group>
            <Group title="Sticky bars and sheets" note="components/mobile/StickyBar duplicates the primary action (add to bag, place order, checkout) once the in-flow control is off screen; the size picker and filters open as bottom sheets (see Overlays).">
              <Example dir={dir} name="StickyBar (static preview)" props="watch · above · children">
                <div className="flex items-center gap-3 border border-line bg-ivory/95 px-4 py-3"><div className="min-w-0 flex-1"><p className="truncate font-display text-sm text-green">{base.name[locale]}</p><p className="text-xs text-stone">QAR 100</p></div><span className="btn-outline px-4 py-2.5 text-[11px]">{d.common.size}</span><span className="btn-primary px-5 py-2.5 text-[11px]">{d.common.addToBag}</span></div>
              </Example>
              <Example dir={dir} name="TabBar (static preview)" props="— reads cart, wishlist and overlay state">
                <div className="flex border-t border-line bg-ivory">{[d.nav.home, d.nav.shop, d.nav.search, d.nav.wishlist, d.nav.bagShort].map((l) => <span key={l} className="flex h-14 flex-1 flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-[0.12em] text-stone"><span className="h-5 w-5 rounded-sm border border-line" />{l}</span>)}</div>
              </Example>
            </Group>
          </Section>
        </div>
      </div>
      <LazyQuickView />
    </div>
  );
}
