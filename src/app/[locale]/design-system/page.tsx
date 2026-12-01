import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { Input, Textarea, Select, Checkbox } from "@/components/ui/Field";
import { Skeleton, ProductCardSkeleton, EmptyState, ErrorState, Badge, Tooltip } from "@/components/ui/States";
import { SectionHeading, Price, Eyebrow } from "@/components/ui/Typography";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Accordion } from "@/components/ui/Accordion";
import { LineItem, PriceSummary } from "@/components/commerce";
import { ProductCard } from "@/features/products/components/ProductCard";
import { LazyQuickView } from "@/features/products/components/LazyQuickView";
import { WishlistButton } from "@/features/wishlist/components/WishlistButton";
import { PageHeader } from "@/components/editorial/PageHeader";
import { Wordmark, Monogram } from "@/components/brand/Logo";
import { SnapCarousel } from "@/components/mobile/SnapCarousel";
import * as Icons from "@/components/icons";
import { getDictionary, href, localeMetadata, resolveLocale, dirOf } from "@/lib/i18n";
import { getProvider } from "@/services/data/provider";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/index";
import { Section, Group, Example, TokenTable, Swatch, Code } from "./primitives";
import { SectionIndex, ChoiceCardDemo, StepperDemo, OverlayDemo, ToastDemo, SelectorDemo } from "./Showcase";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, () => ({ path: "/design-system", title: "Design System", description: "Internal component preview", noindex: true }));

/* ── Token data, transcribed from src/styles/tokens.css ───────────────── */
const brandColours = [
  { token: "green", hex: "#1f3f34", cls: "bg-green", note: "Edel Green, Pantone 5535 C. The surface: primary button, footer, campaign band." },
  { token: "green-deep", hex: "#16302a", cls: "bg-green-deep", note: "hover on green" },
  { token: "green-soft", hex: "#2a5245", cls: "bg-green-soft", note: "tinted dark surfaces" },
  { token: "green-mist", hex: "#e9eeeb", cls: "bg-green-mist", note: "selection, light tints" },
  { token: "bordeaux", hex: "#6b2131", cls: "bg-bordeaux", note: "Pantone 7421 C. The state: hover, sold out, low stock, error." },
  { token: "bordeaux-deep", hex: "#521826", cls: "bg-bordeaux-deep" },
  { token: "bordeaux-soft", hex: "#8a3a4b", cls: "bg-bordeaux-soft" },
  { token: "gold", hex: "#c2a062", cls: "bg-gold", note: "The mark: wordmark on green, seal, tissue. Never a fill, rule or button." },
  { token: "gold-soft", hex: "#d9c293", cls: "bg-gold-soft", note: "wordmark on Bordeaux" },
  { token: "gold-deep", hex: "#a98849", cls: "bg-gold-deep" },
  { token: "gold-ink", hex: "#7f6230", cls: "bg-gold-ink", note: "a gold word on ivory (4.5:1 or better)" },
];
const neutralColours = [
  { token: "ivory", hex: "#f7f3ec", cls: "bg-ivory", note: "page canvas" },
  { token: "ivory-deep", hex: "#efe9df", cls: "bg-ivory-deep", note: "image placeholder, skeleton" },
  { token: "ivory-dark", hex: "#e5ddcf", cls: "bg-ivory-dark" },
  { token: "marble", hex: "#f4efe6", cls: "bg-marble", note: "flat tint only; textures are retired" },
  { token: "travertine", hex: "#e9e1d3", cls: "bg-travertine", note: "flat tint only" },
  { token: "white", hex: "#ffffff", cls: "bg-white", note: "fields, cards" },
  { token: "ink", hex: "#1e1e1c", cls: "bg-ink", note: "body text, never pure black" },
  { token: "stone", hex: "#655f57", cls: "bg-stone", note: "secondary text, 5:1 on ivory" },
  { token: "line", hex: "#ddd5c6", cls: "bg-line", note: "every hairline, about 12 % below the canvas" },
];
const semanticColours = [
  { token: "success", hex: "#2f6b4f", cls: "bg-success" },
  { token: "warning", hex: "#a98849", cls: "bg-warning" },
  { token: "danger", hex: "#8a2b3a", cls: "bg-danger" },
  { token: "info", hex: "#2a5245", cls: "bg-info" },
];

/** Spacing bar: a token drawn at its real size. */
function SpaceBar({ token, px, use }: { token: string; px: number; use: string }) {
  return (
    <div dir="ltr" className="flex items-center gap-4 font-latin">
      <div className="h-5 shrink-0 bg-green-mist" style={{ width: px }} />
      <p className="text-xs text-stone"><span className="numeral text-green">{token}</span> · {px} px · {use}</p>
    </div>
  );
}

/**
 * One type role in both scripts, side by side. The Latin column pins its own
 * face so it stays Latin on the Arabic page, where the RTL rules would
 * otherwise switch it to Amiri or Noto Kufi.
 */
const latinFace: Record<"display" | "serif" | "italic" | "body", CSSProperties> = {
  display: { fontFamily: "var(--font-display)", textTransform: "uppercase", letterSpacing: "var(--tracking-display)" },
  serif: { fontFamily: "var(--font-serif)", fontStyle: "normal" },
  italic: { fontFamily: "var(--font-serif)", fontStyle: "italic" },
  body: { fontFamily: "var(--font-body)" },
};
function Specimen({ role, spec, cls, face, en, ar, as: Tag = "p" }: { role: string; spec: string; cls: string; face: keyof typeof latinFace; en: ReactNode; ar: ReactNode; as?: "p" | "h2" | "span" }) {
  return (
    <figure className="border border-line">
      <div className="grid divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div dir="ltr" lang="en" className="min-w-0 p-6"><Tag className={cn(cls, "text-green")} style={latinFace[face]}>{en}</Tag></div>
        <div dir="rtl" lang="ar" className="min-w-0 p-6"><Tag className={cn(cls, "text-green")}>{ar}</Tag></div>
      </div>
      <figcaption dir="ltr" className="border-t border-line bg-ivory-deep/50 px-4 py-3 font-latin">
        <span className="block text-[11px] uppercase tracking-[0.12em] text-green">{role}</span>
        <code className="mt-1 block whitespace-pre-wrap text-[11px] leading-relaxed text-stone">{spec}</code>
      </figcaption>
    </figure>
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
  const gallery = base.images.slice(0, 4);

  return (
    <div className="container-edel py-12 lg:py-16">
      <header dir="ltr" className="max-w-3xl font-latin">
        <p className="eyebrow">Internal · noindex · v2</p>
        <h1 className="display-lg font-latin-display mt-4 text-green">Design system</h1>
        <p className="lede mt-5" style={latinFace.serif}>
          Every token, type role and component of the LA EDEL storefront after the December 2026 research. Tokens live in <Code>src/styles/tokens.css</Code>, CSS components in <Code>src/app/globals.css</Code>, primitives in <Code>src/components/ui</Code>; the written specification is <Code>docs/DESIGN_SYSTEM.md</Code>.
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
          <Section id="colour" n="01" title="Colour" intro="Three brand colours in the proportion 70 / 20 / 10, each with one job: green is the surface, Bordeaux is a state, gold is a mark. Neutrals are digital additions on a warm ivory canvas." rules={[
            "One accent, used for state (hover, sale, error), never decoration. Cucinelli, Ounass and Valentino let the photography bring the colour. ANTI_GENERIC_DESIGN_RESEARCH §2.4",
            "Ink is off-black, never #000; secondary text at 5:1 or better. LUXURY_DESIGN_RESEARCH §3",
            "Gold appears on the wordmark on green, the seal and the tissue. It is not a fill, a rule under a heading or a button. DESIGN_SYSTEM §3",
          ]}>
            <Group title="Brand colours" cols={4}>{brandColours.map((c) => <Swatch key={c.token} {...c} />)}</Group>
            <Group title="Neutral canvas" cols={4}>{neutralColours.map((c) => <Swatch key={c.token} {...c} />)}</Group>
            <Group title="Semantic" cols={4}>{semanticColours.map((c) => <Swatch key={c.token} {...c} />)}</Group>
            <Group title="Text on surfaces" note="The pairings that pass contrast. Bordeaux text is used at 12 px and above only." cols={3}>
              <Example dir={dir} name="ink · stone on ivory" props="body · secondary"><p className="text-ink">{d.brand.statement}</p><p className="mt-2 text-stone">{d.home.newBody}</p></Example>
              <Example dir={dir} surface="green" name="ivory · ivory/80 on green" props="footer, campaign band"><p>{d.brand.statement}</p><p className="mt-2 text-ivory/80">{d.home.newBody}</p></Example>
              <Example dir={dir} surface="white" name="bordeaux on white" props="sold out · low stock · error"><p className="caps-xs text-bordeaux">{d.common.soldOut}</p><p className="mt-2 text-xs text-bordeaux">{d.checkout.fields.requiredField}</p></Example>
            </Group>
          </Section>

          {/* 02 ─────────────────────────────────────────────────────────── */}
          <Section id="type" n="02" title="Type" intro="Five faces: Castoro Titling for capitals, Castoro for editorial text and the italic, Jost for everything functional, Amiri for Arabic text and Noto Kufi Arabic for Arabic headings and labels. Every role below is shown in both scripts with the real class." rules={[
            "Two or three Latin faces at most; the serif light at display sizes; one sans for the interface. ANTI_GENERIC_DESIGN_RESEARCH §2.1, §3.2",
            "Castoro Titling at 20 px and above, never for sentences. ANTI_GENERIC_DESIGN_RESEARCH §3.2",
            "Tracking is opened on the wordmark and on 10 to 12 px caps labels only; body and Arabic are never tracked. ANTI_GENERIC_DESIGN_RESEARCH §2.4",
            "Body 14 px on desktop (The Row, Khaite, Toteme, Ounass measure 12 to 14 px), 15 px on phones. LUXURY_DESIGN_RESEARCH §2.1, MOBILE_UX_RESEARCH §6",
            "Arabic: Naskh for paragraphs at about 1.07 times the Latin size with line-height 1.8, Kufi for headings, real weights, no letter-spacing. ANTI_GENERIC_DESIGN_RESEARCH §3.4",
            "Prices and sizes in Western digits with tabular lining numerals in both languages. LUXURY_DESIGN_RESEARCH §2.3",
          ]}>
            <Group title="Display roles" note="Castoro Titling at one weight; Noto Kufi Arabic under dir=rtl. Sizes are phone · ≥ 640 · ≥ 1024 (· ≥ 1280)." cols={1}>
              <Specimen role=".display-xl" spec="28 · 36 · 48 · 56 px · line-height 1.1 · the hero" cls="display-xl" face="display" en={en.home.heroTitle} ar={ar.home.heroTitle} as="h2" />
              <Specimen role=".display-lg" spec="24 · 30 · 40 px · line-height 1.15 · page and section titles" cls="display-lg" face="display" en={en.shop.allTitle} ar={ar.shop.allTitle} as="h2" />
              <Specimen role=".display-md" spec="20 · 24 · 30 px · line-height 1.2 · product name, collection titles" cls="display-md" face="display" en={en.sizeGuide.title} ar={ar.sizeGuide.title} as="h2" />
              <Specimen role=".display-sm" spec="16 · 18 · 20 px · line-height 1.25 · drawer titles, row headings, occasion tiles" cls="display-sm" face="display" en={en.product.arrivesTitle} ar={ar.product.arrivesTitle} as="h2" />
            </Group>
            <Group title="Editorial text" note="Castoro, the text companion to the titling face. Amiri under dir=rtl." cols={1}>
              <Specimen role=".lede" spec="17 · 19 px · line-height 1.6 · the opening paragraph" cls="lede" face="serif" en={en.home.heroBody} ar={ar.home.heroBody} />
              <Specimen role=".prose-edel" spec="16 · 17 px · line-height 1.7 · editorial paragraphs" cls="prose-edel" face="serif" en={en.about.p2} ar={ar.about.p2} />
              <Specimen role=".accent" spec="Castoro italic · no tracking · a single phrase, never a paragraph" cls="accent text-2xl" face="italic" en={en.about.closing} ar={ar.about.closing} />
            </Group>
            <Group title="Interface text" note="Jost 400. Body is 15 px on phones and 14 px from 1024 px; Arabic body is Amiri at 16 px with line-height 1.8." cols={1}>
              <Specimen role="body" spec="15 px · 14 px ≥ 1024 · line-height 1.6 · tabular lining numerals" cls="" face="body" en={en.brand.statement} ar={ar.brand.statement} />
              <Specimen role=".eyebrow" spec="11 px · uppercase · tracking 0.12em · stone (RTL: Noto Kufi 12 px, no tracking)" cls="eyebrow" face="body" en={en.home.collectionsEyebrow} ar={ar.home.collectionsEyebrow} />
              <Specimen role=".caps-xs / .caps-sm / .caps-md" spec="10 / 11 / 12 px tracked capitals (RTL: 12 / 13 / 14 px, no transform)" cls="" face="body" as="span"
                en={<><span className="caps-xs block">{en.common.newBadge} · {en.common.soldOut}</span><span className="caps-sm mt-2 block">{en.common.subtotal}</span><span className="caps-md mt-2 block">{en.common.addToBag}</span></>}
                ar={<><span className="caps-xs block">{ar.common.newBadge} · {ar.common.soldOut}</span><span className="caps-sm mt-2 block">{ar.common.subtotal}</span><span className="caps-md mt-2 block">{ar.common.addToBag}</span></>} />
              <Specimen role=".nav-link · .field-label" spec="12 px · tracking 0.14em · green → bordeaux — 11 px · tracking 0.12em · stone" cls="" face="body" as="span"
                en={<><span className="nav-link block">{en.nav.newArrivals}</span><span className="field-label mt-3">{en.checkout.email}</span></>}
                ar={<><span className="nav-link block">{ar.nav.newArrivals}</span><span className="field-label mt-3">{ar.checkout.email}</span></>} />
              <Specimen role=".numeral · Price" spec="Castoro · tabular lining · tracking 0.04em — prices keep Latin digits in Arabic (.font-latin)" cls="" face="serif" as="span"
                en={<><span className="numeral block text-xl">01 · 02 · 03</span><Price amount={1250} locale="en" className="mt-2 block text-lg" /><Price amount={99.5} locale="en" className="block text-sm text-stone" /></>}
                ar={<><span className="numeral block text-xl">01 · 02 · 03</span><Price amount={1250} locale="ar" className="mt-2 block text-lg" /><Price amount={99.5} locale="ar" className="block text-sm text-stone" /></>} />
            </Group>
            <Group title="Weights and tracking" cols={2}>
              <Example dir="ltr" name="font-body" props="Jost 300 · 400 (body) · 500" className="font-latin"><p className="text-lg font-light">{en.brand.statement}</p><p className="text-lg font-normal">{en.brand.statement}</p><p className="text-lg font-medium">{en.brand.statement}</p></Example>
              <Example dir="rtl" name="font-arabic · font-arabic-display" props="Amiri 400 / 700 · Noto Kufi Arabic 400 / 500 · real weights, never faux bold"><p className="font-arabic text-lg">{ar.brand.statement}</p><p className="font-arabic text-lg font-bold">{ar.brand.statement}</p><p className="mt-3 font-arabic-display text-lg">{ar.nav.dresses} · {ar.nav.newArrivals}</p><p className="font-arabic-display text-lg font-medium">{ar.nav.dresses} · {ar.nav.newArrivals}</p></Example>
              <TokenTable caption="Letter-spacing and leading" head={["Token", "Value", "Use"]} rows={[["--tracking-brand", "0.3em", "wordmark only"], ["--tracking-display", "0.02em", "Castoro Titling at display sizes"], ["--tracking-label", "0.12em", "caps labels, eyebrows, buttons, field labels"], ["--tracking-nav", "0.14em", "navigation"], ["--leading-display", "1.1", "display headings"], ["--leading-arabic", "1.8", "Arabic body"]]} />
              <TokenTable caption="Type scale (--text-*)" head={["Step", "px", "Note"]} rows={[["2xs", "10", "hairline labels"], ["xs", "12", ""], ["sm", "14", "desktop body"], ["base", "16", ""], ["lg", "18", ""], ["xl", "20", "smallest Castoro Titling size"], ["2xl", "24", ""], ["3xl", "30", ""], ["4xl", "36", ""], ["5xl", "48", ""], ["6xl", "60", ""], ["7xl", "72", ""], ["8xl", "84", "unused; display tops out at 56"]]} />
            </Group>
          </Section>

          {/* 03 ─────────────────────────────────────────────────────────── */}
          <Section id="layout" n="03" title="Spacing and layout" intro="A 1440 px container on a twelve-column grid, split 5/7 or 7/5. Section rhythm follows the weight of the section: 4 rem for product rows, 6 rem for editorial, 8 rem for a campaign story. Phones are 390 px on two columns." rules={[
            "Asymmetric column splits and spacing scaled by section weight; equal thirds and uniform padding are the template sequence. ANTI_GENERIC_DESIGN_RESEARCH §1, §2.3",
            "Radius 0 everywhere; shadows at or under 4 % opacity; hairlines in line. LUXURY_DESIGN_RESEARCH §2.1, ANTI_GENERIC_DESIGN_RESEARCH §2.4",
            "No h-screen hero on phones; the hero is 78 svh. ANTI_GENERIC_DESIGN_RESEARCH §1",
          ]}>
            <Group title="Spacing tokens" note="Drawn at their real size." cols={1}>
              <div className="space-y-3 border border-line p-6">
                <SpaceBar token="--spacing-gutter" px={20} use="phone gutter (px-5); 32 px from sm, 48 px from lg" />
                <SpaceBar token="--spacing-section-sm" px={64} use="product rows" />
                <SpaceBar token="--spacing-section" px={96} use="editorial sections" />
                <SpaceBar token="--spacing-section-lg" px={128} use="a campaign story" />
              </div>
            </Group>
            <Group title="Twelve columns at 1440" note="The splits in use: 5/7 (campaign, packaging), 7/5 (collections), 7 + 4 with a spacer (product page), 4 + 8 (service rows)." cols={1}>
              <div dir="ltr" className="space-y-3 border border-line p-6 font-latin">
                <div className="grid grid-cols-12 gap-1.5">{Array.from({ length: 12 }, (_, i) => <div key={i} className="h-6 bg-ivory-deep" />)}</div>
                <div className="grid grid-cols-12 gap-1.5"><div className="col-span-5 flex h-10 items-center justify-center bg-green text-[10px] uppercase tracking-[0.12em] text-ivory">5</div><div className="col-span-7 flex h-10 items-center justify-center bg-green-mist text-[10px] uppercase tracking-[0.12em] text-green">7</div></div>
                <div className="grid grid-cols-12 gap-1.5"><div className="col-span-7 flex h-10 items-center justify-center bg-green-mist text-[10px] uppercase tracking-[0.12em] text-green">7</div><div className="col-span-5 flex h-10 items-center justify-center bg-green text-[10px] uppercase tracking-[0.12em] text-ivory">5</div></div>
                <div className="grid grid-cols-12 gap-1.5"><div className="col-span-7 flex h-10 items-center justify-center bg-green-mist text-[10px] uppercase tracking-[0.12em] text-green">7 · gallery</div><div className="col-span-1" /><div className="col-span-4 flex h-10 items-center justify-center bg-green text-[10px] uppercase tracking-[0.12em] text-ivory">4 · panel</div></div>
                <div className="grid grid-cols-12 gap-1.5"><div className="col-span-4 flex h-10 items-center justify-center bg-green text-[10px] uppercase tracking-[0.12em] text-ivory">4</div><div className="col-span-8 flex h-10 items-center justify-center bg-green-mist text-[10px] uppercase tracking-[0.12em] text-green">8 · rows</div></div>
              </div>
            </Group>
            <Group title="Phone grid at 390" note="Two columns of 3:4 photographs, 20 px gutter, 16 px gap. Rails show 66 vw of the first card so the next one peeks." cols={2}>
              <div dir="ltr" className="border border-line p-6 font-latin">
                <div className="mx-auto w-[390px] max-w-full border border-line bg-ivory px-5 py-4">
                  <div className="grid grid-cols-2 gap-4">{[0, 1, 2, 3].map((i) => <div key={i} className="aspect-[3/4] bg-ivory-deep" />)}</div>
                </div>
              </div>
              <TokenTable caption="Container and breakpoints" head={["Token", "Value", "Note"]} rows={[
                ["--container-edel", "1440px", <><Code>.container-edel</Code> · px-5 / sm:px-8 / lg:px-12</>],
                ["--breakpoint-xs", "390px", "phone reference width"], ["--breakpoint-sm", "640px", ""], ["--breakpoint-md", "768px", "three listing columns"], ["--breakpoint-lg", "1024px", "sidebars, desktop body, desktop gallery"], ["--breakpoint-xl", "1280px", "display-xl at 56 px"], ["--breakpoint-2xl", "1536px", "four listing columns"],
              ]} />
            </Group>
            <Group title="Radius, shadows, layers" cols={3}>
              <TokenTable caption="Radius" head={["Token", "Value", "Use"]} rows={[["--radius-none", "0", "everything"], ["--radius-hairline", "1px", "optical softening only"], ["--radius-pill", "999px", "colour swatches"], [".arch / .arch-sm", "mask", "editorial imagery, the one curve"]]} />
              <TokenTable caption="Shadows (≤ 4 % except sheets)" head={["Token", "Value"]} rows={[["--shadow-hairline", "0 2px 4px rgb(0 0 0 / 0.04)"], ["--shadow-card", "0 2px 4px rgb(0 0 0 / 0.04)"], ["--shadow-drawer", "1px ring at 6 % + 0 12px 32px at 8 %"], ["--shadow-stage", "packaging scene only"]]} />
              <TokenTable caption="Z-index" head={["Token", "Value", "Use"]} rows={[["--z-header", "40", "sticky header, StickyBar"], ["--z-drawer", "50", "Drawer, search"], ["--z-modal", "50", "Dialog"], ["--z-lightbox", "60", "gallery zoom, Toaster"], ["--z-loader", "100", "skip link"]]} />
            </Group>
            <Group title="Hairlines" cols={3}>
              <Example dir={dir} name=".rule" props="border-top 1px line" note="Replaces boxes, gold rules and card chrome."><div className="rule pt-4 text-sm text-stone">{d.home.servicesTitle}</div></Example>
              <Example dir={dir} surface="green" name=".rule-on-green" props="ivory at 18 %"><div className="rule-on-green pt-4 text-sm text-ivory/80">{d.home.servicesTitle}</div></Example>
              <Example dir={dir} name=".card-surface" props="white · 1px line · no shadow" note="The only card: a white field with a hairline, used for choice cards and order summaries."><div className="card-surface p-4 text-sm text-stone">{d.bag.summary}</div></Example>
            </Group>
          </Section>

          {/* 04 ─────────────────────────────────────────────────────────── */}
          <Section id="buttons" n="04" title="Buttons and links" intro="One height, 48 px, a 12 px tracked label and no radius. Primary is green; outline is the secondary; outline-light sits on green; ghost is text. Button renders a <button>, or a Next <Link> when href is given; the variants map 1:1 to the .btn-* classes." rules={[
            "Primary full width 48 px, 12 px uppercase label with 1 px tracking; sentence-case labels in full words: Add to bag, not Shop now. LUXURY_DESIGN_RESEARCH §3",
            "Gold and Bordeaux fills are retired: gold is a mark, Bordeaux is a state. The old variant names map to primary. ANTI_GENERIC_DESIGN_RESEARCH §2.4",
            "Hover is a colour change at 150 ms; nothing moves or lifts. LUXURY_DESIGN_RESEARCH §3",
            "Buttons are verbs; links inside copy take a hairline underline. ANTI_GENERIC_DESIGN_RESEARCH §4",
          ]}>
            <Group title="Variants · default / disabled / loading" cols={3}>
              {(["primary", "outline", "ghost"] as const).map((v) => (
                <Example key={v} dir={dir} name="Button" props={`variant="${v}"`} note="default · disabled (50 %) · loading (aria-busy, pointer events off)">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant={v}>{d.common.addToBag}</Button>
                    <Button variant={v} disabled>{d.common.addToBag}</Button>
                    <Button variant={v} loading>{d.checkout.placing}</Button>
                  </div>
                </Example>
              ))}
              <Example dir={dir} surface="green" name="Button" props='variant="outline-light"' note="On green and Bordeaux surfaces: the hero and the campaign band.">
                <div className="flex flex-wrap items-center gap-3"><Button variant="outline-light">{d.common.discoverCollection}</Button><Button variant="outline-light" disabled>{d.common.discoverCollection}</Button><Button variant="outline-light" loading>{d.common.loading}</Button></div>
              </Example>
              <Example dir={dir} name="Button" props='variant="ghost" · disabled' note="A ghost button that is disabled reads struck through at full opacity: the sold-out size pattern.">
                <div className="flex flex-wrap items-center gap-3"><Button variant="ghost">{d.common.remove}</Button><Button variant="ghost" disabled>{d.common.soldOut}</Button></div>
              </Example>
              <Example dir={dir} name="Button" props='variant="gold" · "bordeaux"' note="Still accepted by the type for older call sites; both render as primary. Do not use in new work.">
                <div className="flex flex-wrap items-center gap-3"><Button variant="gold">{d.common.save}</Button><Button variant="bordeaux">{d.common.save}</Button></div>
              </Example>
            </Group>
            <Group title="Sizes, width and links" cols={3}>
              <Example dir={dir} name="Button" props='size="sm" · "md" · "lg"' note="sm is for toolbars; md is the 48 px default."><div className="flex flex-wrap items-center gap-3"><Button size="sm">{d.common.save}</Button><Button size="md">{d.common.save}</Button><Button size="lg">{d.common.save}</Button></div></Example>
              <Example dir={dir} name="Button" props="full" note="The product page and sheet footer."><Button full>{d.common.addToBag}</Button></Example>
              <Example dir={dir} name="Button" props='href={href(locale, "/shop")} · variant="outline"' note="Renders a Next Link with identical styling."><Button href={href(locale, "/shop")} variant="outline">{d.common.viewAll}</Button></Example>
              <Example dir={dir} name="Button" props='type="submit" · className="min-w-48"' note="Native attributes pass through. Focus is the global 1 px green outline, offset 3 px (Tab to see it)."><Button type="submit" className="min-w-48">{d.checkout.placeOrder}</Button></Example>
              <Example dir={dir} name="<Link className=&quot;btn-primary&quot;>" props=".btn-primary / .btn-outline / .btn-outline-light / .btn-ghost" note="The classes used directly on anchors in editorial pages."><div className="flex flex-wrap gap-3"><Link href={href(locale, "/shop")} className="btn-primary">{d.common.discoverCollection}</Link><Link href={href(locale, "/experience")} className="btn-outline">{d.common.discoverExperience}</Link></div></Example>
            </Group>
            <Group title="Text links" cols={3}>
              <Example dir={dir} name="TextLink" props='href · tone="green"' note="Small caps with a hairline underline that draws from the start on hover."><TextLink href={href(locale, "/about")}>{d.common.discoverStory}</TextLink></Example>
              <Example dir={dir} surface="green" name="TextLink" props='tone="ivory"'><TextLink href={href(locale, "/about")} tone="ivory">{d.common.discoverStory}</TextLink></Example>
              <Example dir={dir} name=".link-underline · .nav-link" props="on any inline element" note="The raw utilities behind TextLink and the header."><div className="flex flex-wrap gap-6"><a href="#buttons" className="link-underline text-sm text-green">{d.common.learnMore}</a><span className="nav-link link-underline">{d.nav.newArrivals}</span></div></Example>
              <Example dir={dir} name="Inline text link" props="underline underline-offset-4 hover:text-bordeaux" note="Links inside running copy (policies, size guide)."><p className="text-sm text-stone">{d.sizeGuide.help} <Link href={href(locale, "/contact")} className="text-green underline underline-offset-4 hover:text-bordeaux">{d.footer.contact}</Link></p></Example>
              <Example dir={dir} name="WishlistButton" props="productId · labelled" note="The wishlist is a text link on the product page, not a disc; active fills the heart in Bordeaux."><div className="flex gap-8"><WishlistButton productId={base.id} labelled /><WishlistButton productId={single.id} /></div></Example>
            </Group>
          </Section>

          {/* 05 ─────────────────────────────────────────────────────────── */}
          <Section id="fields" n="05" title="Fields" intro="48 px controls with a hairline border on white, a green border on focus and a Bordeaux border with role=alert on error. Labels sit above the field in 11 px caps; inputs are 16 px on phones so iOS does not zoom." rules={[
            "Labels above fields, never inline; one field each for name and phone; required and optional marked consistently; adaptive inline errors; data kept after an error. MOBILE_UX_RESEARCH §5",
            "Correct type and inputmode on every control; phone and email forced LTR in both locales. MOBILE_UX_RESEARCH §5",
            "Buttons, not drop-downs, for choices with fewer than four options (sizes, payment). MOBILE_UX_RESEARCH §4, §5",
          ]}>
            <Group title="Input" cols={3}>
              <Example dir={dir} name="Input" props='id · label · hint · type="email" · required'><Input id="ds-email" label={d.checkout.email} hint={d.checkout.guest} type="email" required placeholder="name@example.com" dir="ltr" /></Example>
              <Example dir={dir} name="Input" props="error={…}" note="aria-invalid + aria-describedby → error id; the border turns Bordeaux."><Input id="ds-email-err" label={d.checkout.email} error={d.checkout.fields.invalidEmail} type="email" defaultValue="name@" dir="ltr" /></Example>
              <Example dir={dir} name="Input" props="disabled"><Input id="ds-disabled" label={d.checkout.fullName} disabled defaultValue="LA EDEL" /></Example>
              <Example dir={dir} name="Input" props="optionalLabel={dict.common.optional}" note="The optional tag shows only when the field is not required."><Input id="ds-apartment" label={d.checkout.apartment} optionalLabel={d.common.optional} /></Example>
              <Example dir={dir} name="Input" props='type="tel" · inputMode="numeric" · dir="ltr"' note="Phone and email are LTR in both locales."><Input id="ds-phone" label={d.checkout.phone} hint={d.checkout.phoneHint} type="tel" inputMode="numeric" dir="ltr" /></Example>
              <Example dir={dir} name="Input" props="required · error={requiredField}"><Input id="ds-required" label={d.checkout.area} placeholder={d.checkout.areaPlaceholder} required error={d.checkout.fields.requiredField} /></Example>
            </Group>
            <Group title="Textarea, Select, Checkbox" cols={3}>
              <Example dir={dir} name="Textarea" props="rows={4} · optionalLabel"><Textarea id="ds-notes" label={d.checkout.notes} optionalLabel={d.common.optional} rows={4} /></Example>
              <Example dir={dir} name="Select" props="children: <option>" note="Sort only; sizes and payment methods are buttons."><Select id="ds-sort" label={d.shop.sort} defaultValue="featured"><option value="featured">{d.shop.sortFeatured}</option><option value="newest">{d.shop.sortNewest}</option><option value="price-asc">{d.shop.sortPriceAsc}</option><option value="price-desc">{d.shop.sortPriceDesc}</option></Select></Example>
              <Example dir={dir} name="Select" props="error · disabled"><Select id="ds-sort-err" label={d.shop.sort} error={d.checkout.fields.requiredField} className="mb-4"><option value="">…</option></Select><Select id="ds-sort-dis" label={d.shop.sort} disabled><option>{d.shop.sortFeatured}</option></Select></Example>
              <Example dir={dir} name="Checkbox" props="id · label (ReactNode) · defaultChecked · disabled"><div className="space-y-3"><Checkbox id="ds-agree" label={d.checkout.agree} /><Checkbox id="ds-agree-on" label={d.checkout.agree} defaultChecked /><Checkbox id="ds-agree-dis" label={d.checkout.agree} disabled /></div></Example>
              <Example dir={dir} name=".field" props="raw utility on <input>" note="Newsletter and search use the bare class without a label."><input className="field" placeholder={d.common.emailPlaceholder} aria-label={d.common.emailPlaceholder} /></Example>
              <Example dir={dir} name="Input" props="focus (CSS)" note="Click into the field: the border turns green in 150 ms; :focus-visible adds the outline."><Input id="ds-focus" label={d.checkout.street} /></Example>
            </Group>
            <Group title="Choice cards" cols={1}>
              <ChoiceCardDemo dir={dir} />
            </Group>
          </Section>

          {/* 06 ─────────────────────────────────────────────────────────── */}
          <Section id="rows" n="06" title="Rows and headings" intro="Information sits in hairline rows: accordions on the product page, service rows on the home page, link groups in the footer. Section openers are an eyebrow, a display title and, at most, one line of text." rules={[
            "Vertically collapsed sections with conventional titles for product information; no sub-pages, no horizontal tabs. MOBILE_UX_RESEARCH §4",
            "Accordions, not tabs: Details · Size and fit · Material and care · Delivery and returns. LUXURY_DESIGN_RESEARCH §2.1",
            "No gold rule, watermark or numbered chapter under a heading. MOBILE_UX_RESEARCH §9 item 15",
          ]}>
            <Group title="Accordion and rows" cols={2}>
              <Example dir={dir} name="Accordion" props="items[{title, content}] · defaultOpen={0}" note="Hairline rows, one panel open at a time, the plus turns to a cross."><Accordion items={[{ title: d.product.details, content: <ul className="list-disc ps-5">{base.details.map((x) => <li key={x.en}>{x[locale]}</li>)}</ul> }, { title: d.product.care, content: d.product.careNote }, { title: d.product.delivery, content: d.product.deliveryNote }]} /></Example>
              <Example dir={dir} name="Accordion" props="defaultOpen={null}" note="All closed."><Accordion defaultOpen={null} items={[{ title: d.faq.title, content: d.faq.body }, { title: d.product.care, content: d.product.careNote }]} /></Example>
              <Example dir={dir} name="Service rows" props="ul.divide-y.divide-line · grid 1fr / 2fr" note="The home-page pattern: a title in Jost 15 px and a line in stone, no icons.">
                <ul className="divide-y divide-line border-t border-line">
                  {d.home.services.slice(0, 3).map((s) => <li key={s.title} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6"><h4 className="font-body text-[15px] font-normal normal-case tracking-normal text-green">{s.title}</h4><p className="text-sm leading-relaxed text-stone">{s.body}</p></li>)}
                </ul>
              </Example>
              <Example dir={dir} name="Definition rows" props="dl · hairline · caps label" note="Order summaries and the confirmation page.">
                <dl className="divide-y divide-line border-y border-line text-sm">
                  {[[d.confirmation.orderNumber, "LE-240113"], [d.confirmation.deliveringTo, d.checkout.areaPlaceholder], [d.confirmation.payment, d.checkout.cod]].map(([k, v]) => <div key={k} className="flex justify-between gap-6 py-3"><dt className="caps-xs text-stone">{k}</dt><dd className="text-green">{v}</dd></div>)}
                </dl>
              </Example>
            </Group>
            <Group title="Headings and breadcrumbs" cols={2}>
              <Example dir={dir} name="SectionHeading" props='eyebrow · title · lede · align="center" · tone="light"'><SectionHeading eyebrow={d.shop.allEyebrow} title={d.shop.allTitle} lede={d.shop.allBody} /></Example>
              <Example dir={dir} surface="green" name="SectionHeading" props='tone="dark" · align="start" · as="h3"'><SectionHeading eyebrow={d.home.detailsEyebrow} title={d.home.campaignTitle} lede={d.home.campaignBody} tone="dark" align="start" as="h3" /></Example>
              <Example dir={dir} name="Opener (home)" props="eyebrow · display-lg · line to the right" note="HomeSections.tsx: the section opener with an optional aside and link.">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">{d.home.newEyebrow}</p><h4 className="display-lg mt-3 text-green">{d.home.newTitle}</h4></div><span className="link-underline caps-sm shrink-0 text-green">{d.common.viewAll}</span></div>
              </Example>
              <Example dir={dir} name="Eyebrow" props='tone="light" · "dark"'><Eyebrow>{d.shop.allEyebrow}</Eyebrow><div className="mt-4 bg-green p-4"><Eyebrow tone="dark">{d.shop.allEyebrow}</Eyebrow></div></Example>
              <Example dir={dir} name="Breadcrumbs" props="items[{label, href?}]" note="Full trail from md; only the parent link on phones. Chevron flips under RTL; last item is aria-current."><Breadcrumbs items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.dresses, href: href(locale, "/shop") }, { label: base.name[locale] }]} /></Example>
              <Example dir={dir} surface="green" name="Breadcrumbs" props="light"><Breadcrumbs light items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.ourStory }]} /></Example>
              <Example dir={dir} span name="PageHeader" props='eyebrow · title · body · crumbs · tone="ivory"' className="p-0"><PageHeader eyebrow={d.sizeGuide.eyebrow} title={d.sizeGuide.title} body={d.sizeGuide.body} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.footer.sizeGuide }]} /></Example>
            </Group>
          </Section>

          {/* 07 ─────────────────────────────────────────────────────────── */}
          <Section id="commerce" n="07" title="Product and commerce" intro="A product card is a photograph, a name and a price. Stock is held per colour × size; selectors, cards and labels derive their state from the variants. Prices keep Latin digits in both languages." rules={[
            "Card: 3:4 photograph, name and price on one line at 12 to 14 px and one weight, a second photograph on hover, the colour count as text. No pills, discs, dot rows or permanent add-to-bag. LUXURY_DESIGN_RESEARCH §3, MOBILE_UX_RESEARCH §8 item 4",
            "Price formatted QAR 1,250, no decimals on whole amounts, never larger than the name. LUXURY_DESIGN_RESEARCH §2.1 item 10, §2.3",
            "Size buttons 44 px tall with an obvious selected state; out-of-stock sizes visible but struck; low stock marked in Bordeaux. MOBILE_UX_RESEARCH §4",
            "One primary action on the product page; quantity lives in the bag. MOBILE_AUDIT §1, §3",
          ]}>
            <Group title="Price and labels" cols={3}>
              <Example dir={dir} name="Price" props='amount={1250} locale="en"'><Price amount={1250} locale="en" className="text-xl text-green" /></Example>
              <Example dir={dir} name="Price" props='amount={1250} locale="ar"' note="Latin digits, ر.ق suffix."><Price amount={1250} locale="ar" className="text-xl text-green" /></Example>
              <Example dir={dir} name="Price" props="amount={99.5} · fractional"><Price amount={99.5} locale={locale} className="text-xl text-green" /></Example>
              <Example dir={dir} name="Card labels" props=".caps-xs · stone / bordeaux" note="The 10 px label above a product name: New in stone, Sold out in Bordeaux, low stock after the colour."><p className="caps-xs text-stone">{d.common.newBadge}</p><p className="caps-xs mt-2 text-bordeaux">{d.common.soldOut}</p><p className="mt-2 text-xs text-stone">3 {d.product.colours} <span className="text-bordeaux">· {d.common.lowStock}</span></p></Example>
              <Example dir={dir} name="Badge" props='tone="ivory" · "bordeaux" · "green"' note="Over photography only (order status, sample note). The gold tone is a fill and is not used." surface="white"><div className="flex flex-wrap gap-2"><Badge>{d.common.newBadge}</Badge><Badge tone="bordeaux">{d.common.soldOut}</Badge><Badge tone="green">{d.common.inStock}</Badge></div></Example>
              <Example dir={dir} name="Tooltip" props="text · children" note="CSS only: hover or focus the heart. Positioned above, centred."><div className="pt-10"><Tooltip text={d.common.addToWishlist}><WishlistButton productId="ds-tooltip" className="border border-line p-2" /></Tooltip></div></Example>
            </Group>
            <Group title="Product card" note="Hover reveals the second photograph and the quick view bar (pointer devices only). Quick view opens the real dialog." cols={4}>
              <Example dir={dir} name="ProductCard" props="product (3 colourways) · index · priority" note="New label, colour count as text."><ProductCard product={base} priority /></Example>
              <Example dir={dir} name="ProductCard" props="single colourway" note="The colour name instead of a count."><ProductCard product={single} /></Example>
              <Example dir={dir} name="ProductCard" props="low stock (≤ 3 units)" note="Bordeaux note after the colour."><ProductCard product={lowStock} /></Example>
              <Example dir={dir} name="ProductCard" props="sold out (all stock 0)" note="Sold out label in Bordeaux above the name."><ProductCard product={soldOut} /></Example>
              <Example dir={dir} name="ProductCardSkeleton" props="loading grid" note="Flat ivory-deep blocks, no shimmer."><ProductCardSkeleton /></Example>
            </Group>
            <Group title="Size and colour selectors" cols={3}>
              <SelectorDemo dir={dir} product={base} soldOut={soldOut} lowStock={lowStock} />
            </Group>
            <Group title="Bag" cols={3}>
              <StepperDemo dir={dir} />
              <Example dir={dir} name="LineItem" props='density="sm" · href · controls' note="Drawer density: 56 px thumbnail, quantity and remove link in the controls row."><ul><LineItem {...line} href={href(locale, `/products/${base.slug}`)} className="first:pt-0" controls={<><span className="caps-xs text-stone">{d.common.quantity}: <span className="font-latin">2</span></span><button type="button" className="caps-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline">{d.common.remove}</button></>} /></ul></Example>
              <Example dir={dir} span name="LineItem" props='density="md" · no href' note="Bag page density; read-only (order confirmation) when href is omitted."><ul><LineItem {...line} density="md" /></ul></Example>
              <Example dir={dir} name="PriceSummary" props="shipping={null} · shippingNote" note="Delivery not yet known."><PriceSummary locale={locale} subtotal={base.price * 2} shipping={null} shippingNote={d.common.calculatedAtCheckout} total={base.price * 2} labels={summaryLabels} /></Example>
              <Example dir={dir} name="PriceSummary" props="shipping={0}" note="Zero fee renders labels.free."><PriceSummary locale={locale} subtotal={base.price * 2} shipping={0} total={base.price * 2} labels={summaryLabels} /></Example>
              <Example dir={dir} name="PriceSummary" props="shipping={25} · children" note="Extra rows (a discount, a zone) slot in before the total."><PriceSummary locale={locale} subtotal={base.price * 2} shipping={25} total={base.price * 2 + 25} labels={summaryLabels}><div className="flex justify-between"><dt className="text-stone">{d.common.zone}</dt><dd className="font-latin">25</dd></div></PriceSummary></Example>
            </Group>
          </Section>

          {/* 08 ─────────────────────────────────────────────────────────── */}
          <Section id="overlays" n="08" title="Overlays and feedback" intro="Drawer and Dialog stay mounted and animate with CSS (translate and visibility, 300 to 350 ms on ease-luxe). Both lock body scroll, trap focus, restore focus on close and close on Escape, backdrop click or the hardware Back button. Loading is a flat block; empty and error states are a sentence and a link." rules={[
            "Overlays push a history entry so Back closes the menu, filter sheet, size sheet, bag drawer and zoom. MOBILE_UX_RESEARCH §2, §9 item 13",
            "Skeletons only for waits over one second; never a full-page spinner; nothing shimmers. MOBILE_UX_RESEARCH §7",
            "Empty states and errors in plain language, without a placeholder mark. ANTI_GENERIC_DESIGN_RESEARCH §4, MOBILE_UX_RESEARCH §8 item 11",
          ]}>
            <Group title="Drawer and Dialog" cols={3}>
              <OverlayDemo dir={dir} />
            </Group>
            <Group title="Loading, empty, error" cols={3}>
              <Example dir={dir} name="Skeleton" props='className="h-4 w-2/3"' note="aria-hidden ivory-deep block."><div className="space-y-3"><Skeleton className="h-6 w-1/2" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></div></Example>
              <Example dir={dir} name="EmptyState" props="title · hint · action" note="display-md title, lede hint, one link."><EmptyState title={d.wishlist.empty} hint={d.wishlist.emptyHint} action={<Button href={href(locale, "/shop")} variant="outline">{d.common.discoverCollection}</Button>} className="py-10" /></Example>
              <Example dir={dir} name="ErrorState" props="title · hint · action" note="Used by error.tsx boundaries; Bordeaux as the state colour."><ErrorState title={d.errors.somethingWrong} hint={d.errors.notFoundBody} action={<Button variant="outline">{d.errors.tryAgain}</Button>} /></Example>
            </Group>
            <Group title="Toasts" cols={1}>
              <ToastDemo dir={dir} />
            </Group>
          </Section>

          {/* 09 ─────────────────────────────────────────────────────────── */}
          <Section id="phone" n="09" title="Phone" intro="One header, no tab bar, one contextual sticky action, sheets instead of modals, a counter instead of dots. Resize the window below 1024 px to see the sticky bar and the sheet in situ on a product page." rules={[
            "One sticky header (menu, wordmark, search, bag with count, language); no bottom tab bar on the web. The research also asks for no announcement bar on phones; AnnouncementBar still renders at every width. MOBILE_UX_RESEARCH §2, §9 item 1",
            "One sticky buy bar, shown only once the panel has scrolled out, holding price, chosen size and the single primary button; never a second size control. MOBILE_UX_RESEARCH §9 item 4, MOBILE_AUDIT §1",
            "Filters and the size choice as a bottom sheet with a grabber, Show N dresses to apply, Back to close. MOBILE_UX_RESEARCH §3, §9 item 7",
            "44 px minimum for rows, icons and buttons; 48 px size buttons with 8 px gaps. MOBILE_UX_RESEARCH §6",
            "Swipe gallery with a 2 / 6 counter; dots are poorly noticed on phones. MOBILE_UX_RESEARCH §4, §9 item 11",
            "Body 15 px, meta 13 px, H1 28 px, labels 11 px; Arabic body 16 px at 1.8; inputs 16 px. MOBILE_UX_RESEARCH §6, §9 item 9",
          ]}>
            <Group title="Header anatomy" note="Static preview of layout/Header.tsx at phone width: 56 px, hairline below, wordmark centred, 40 px icon targets." cols={1}>
              <Example dir={dir} name="Header (static preview)" props="menu · wordmark · search · bag with count" surface="white">
                <div className="mx-auto flex h-14 w-[390px] max-w-full items-center justify-between border-b border-line bg-ivory px-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center text-green"><Icons.MenuIcon className="h-6 w-6" /></span>
                  <Wordmark className="h-[14px] w-auto text-green" />
                  <span className="flex items-center"><span className="inline-flex h-10 w-10 items-center justify-center text-green"><Icons.SearchIcon className="h-5 w-5" /></span><span className="relative inline-flex h-10 w-10 items-center justify-center text-green"><Icons.BagIcon className="h-5 w-5" /><span className="absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-bordeaux px-1 font-body text-[10px] leading-none text-ivory">2</span></span></span>
                </div>
              </Example>
            </Group>
            <Group title="Gallery and rails" note="components/mobile/SnapCarousel: native scroll-snap, the active index from an IntersectionObserver. The product gallery uses counter; home rails use peek." cols={1}>
              <Example dir={dir} name="SnapCarousel" props="items · counter · label" note="The product gallery on phones: full-width 3:4 views with a 1 / 4 counter. Swipe or scroll horizontally." surface="white">
                <div className="mx-auto w-[390px] max-w-full"><SnapCarousel label={d.product.zoom} counter items={gallery.map((i) => <div key={i.id} className="relative aspect-[3/4] w-full overflow-hidden bg-ivory-deep"><Image src={i.url} alt={i.alt[locale]} fill sizes="390px" className="object-cover" /></div>)} /></div>
              </Example>
              <Example dir={dir} name="SnapCarousel" props="items · peek · label" note="A home rail: 78 vw items, the next one peeking at the gutter; no dots." surface="white">
                <SnapCarousel label={d.home.newEyebrow} peek items={all.slice(0, 4).map((p) => <div key={p.id} className="relative aspect-[3/4] overflow-hidden bg-ivory-deep"><Image src={p.images[0]?.url ?? ""} alt="" fill sizes="78vw" className="object-cover" /></div>)} />
              </Example>
            </Group>
            <Group title="Sticky action and sheets" note="components/mobile/StickyBar shows once the watched control is off screen and hides from lg; Drawer side=&quot;bottom&quot; is the sheet (open it under Overlays)." cols={2}>
              <Example dir={dir} name="StickyBar (static preview)" props='watch={ref} · when="passed" · suspended' note="Name, price and chosen size on the left, the same 44 px button on the right; safe-area padding below. The size sheet rises if the button is pressed without a size.">
                <div className="flex items-center gap-4 border-t border-line bg-ivory px-5 py-3"><div className="min-w-0 flex-1"><p className="truncate font-display text-[13px] text-green">{base.name[locale]}</p><p className="text-xs text-stone"><Price amount={base.price} locale={locale} className="text-ink" /> · <span className="font-latin">M</span></p></div><span className="btn-primary min-h-11 px-6 py-2.5">{d.common.addToBag}</span></div>
              </Example>
              <Example dir={dir} name="Touch targets" props="min-h-11 (44 px) · min-h-12 (48 px)" note="Rows, icons and chips at 44 px; size buttons, fields and primary buttons at 48 px, with 8 px gaps.">
                <div className="flex flex-wrap items-end gap-2"><span className="flex h-11 w-11 items-center justify-center border border-line font-latin text-xs text-stone">44</span><span className="flex h-12 w-12 items-center justify-center border border-green bg-green font-latin text-xs text-ivory">48</span><span className="flex min-h-11 min-w-12 items-center justify-center border border-line px-4 font-latin text-sm text-green">M</span><span className="btn-outline">{d.shop.filters}</span></div>
              </Example>
            </Group>
          </Section>

          {/* 10 ─────────────────────────────────────────────────────────── */}
          <Section id="motion" n="10" title="Motion" intro="Feedback at 150 ms, drawers at 300 to 350 ms, reveals at 600 ms on ease-luxe. The hero cross-fades its three views on desktop and stops when a view is chosen; nothing else runs on a timer and nothing loops. Reduced motion removes movement rather than slowing it." rules={[
            "UI feedback 120 to 200 ms; image reveals 500 to 700 ms on cubic-bezier(0.2, 0.6, 0.2, 1); nothing loops. ANTI_GENERIC_DESIGN_RESEARCH §2.5",
            "Allowed: opacity, underline colour, transform on drawers and sheets. Forbidden: image scale on hover, shadow lift, parallax, springs. LUXURY_DESIGN_RESEARCH §3",
            "prefers-reduced-motion: reduce removes reveals and the hero cross-fade. ANTI_GENERIC_DESIGN_RESEARCH §6",
          ]}>
            <Group title="Tokens" cols={2}>
              <TokenTable caption="Easing and duration" head={["Token", "Value", "Use"]} rows={[
                ["--ease-luxe", "cubic-bezier(0.2, 0.6, 0.2, 1)", "reveals, drawers, sheets"], ["--ease-soft", "cubic-bezier(0.4, 0, 0.2, 1)", "colour changes"],
                ["--duration-fast", "150ms", "hover colour, borders, focus"], ["--duration-base", "300ms", "dropdowns, quick view bar"], ["--duration-slow", "600ms", "scroll reveals"], ["--duration-cinematic", "900ms", "reserved; the hero cross-fade is 1.2 s"],
              ]} />
              <TokenTable caption="Animations (each runs once)" head={["Token", "Definition", "Preview"]} rows={[
                ["--animate-fade-up", "fade-up 0.6s ease-luxe both", <span key="a" className="inline-block animate-fade-up bg-green px-3 py-1 text-xs text-ivory">fade-up</span>],
                ["--animate-fade-in", "fade-in 0.3s ease both", <span key="b" className="inline-block animate-fade-in border border-line px-3 py-1 text-xs text-green">fade-in</span>],
                ["--animate-page-enter", "fade-in 0.4s ease backwards", "template.tsx page transitions"],
                [".reveal / Reveal", "opacity + 8 px rise, 0.6s", "IntersectionObserver, once per element; visible at once under reduced motion"],
                [".reveal-img / ImageReveal", "opacity 0.7s, no scale", "editorial photographs"],
              ]} />
            </Group>
          </Section>

          {/* 11 ─────────────────────────────────────────────────────────── */}
          <Section id="marks" n="11" title="Marks and icons" intro="The wordmark and monogram are CSS masks over currentColor: green on light surfaces, gold on green. Icons are 24 px, 1.25 stroke, currentColor, aria-hidden." rules={[
            "The wordmark stays Latin; gold on green or Bordeaux, green on ivory. The monogram is the seal and the tissue, not a watermark or a loader. DESIGN_SYSTEM §3, §11",
            "One icon system: line icons at 24 px; no emoji, no mixed styles. ANTI_GENERIC_DESIGN_RESEARCH §1",
          ]}>
            <Group title="Wordmark and monogram" cols={3}>
              <Example dir={dir} name="Wordmark" props='className="h-6 w-auto text-green"' note="role=img, aria-label defaults to LA EDEL. The header shows it at 14 to 18 px high."><Wordmark className="h-6 w-auto text-green" /></Example>
              <Example dir={dir} surface="green" name="Wordmark" props='className="h-6 w-auto text-gold"' note="The footer."><Wordmark className="h-6 w-auto text-gold" /></Example>
              <Example dir={dir} surface="bordeaux" name="Wordmark" props='className="h-6 w-auto text-gold-soft"'><Wordmark className="h-6 w-auto text-gold-soft" /></Example>
              <Example dir={dir} name="Monogram" props='className="h-14 w-14 text-green"' note="The seal, on packaging pages only."><Monogram className="h-14 w-14 text-green" /></Example>
              <Example dir={dir} surface="green" name="Monogram" props='className="h-14 w-14 text-gold"'><Monogram className="h-14 w-14 text-gold" /></Example>
            </Group>
            <Group title="Icons" note="src/components/icons: every export, at 24 px in green." cols={1}>
              <div dir="ltr" className="grid grid-cols-3 border-s border-t border-line font-latin sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9">
                {icons.map(([name, Icon]) => (
                  <div key={name} className="flex flex-col items-center gap-3 border-b border-e border-line bg-white/40 px-2 py-5">
                    <Icon className="h-6 w-6 text-green" />
                    <span className="text-[10px] text-stone">{name}</span>
                  </div>
                ))}
              </div>
              <Example dir={dir} name="HeartIcon" props="filled" note="The only icon with a fill prop; filled in Bordeaux when saved."><div className="flex gap-4 text-bordeaux"><Icons.HeartIcon className="h-6 w-6" /><Icons.HeartIcon className="h-6 w-6" filled /></div></Example>
            </Group>
          </Section>
        </div>
      </div>
      <LazyQuickView />
    </div>
  );
}
