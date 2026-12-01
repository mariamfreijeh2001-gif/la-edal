import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/features/products/components/ProductCard";
import { getDictionary, href } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { TruckIcon, RulerIcon, GiftIcon, ExchangeIcon } from "@/components/icons";
import type { Category, Locale, Product } from "@/types/index";

/* The home page is five short sections after the hero. Each one shows a thing
   (a dress, a collection, a box) with a line of copy, on a hairline grid; no
   watermarks, numbered chapters, gold rules or textured backgrounds. */

/** Section opener: a small caps label, a display title and, on wide screens, an optional line to the right. */
function Opener({ label, title, aside, href: to, linkLabel, tone = "light" }: { label?: string; title: string; aside?: string; href?: string; linkLabel?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className="sd-rise flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {label && <p className={cn("eyebrow", dark && "text-ivory/60")}>{label}</p>}
        <h2 className={cn("display-lg mt-3", dark ? "text-ivory" : "text-green")}>{title}</h2>
      </div>
      {aside && <p className={cn("prose-edel max-w-md", dark ? "text-ivory/80" : "text-stone")}>{aside}</p>}
      {to && linkLabel && <Link href={to} className={cn("link-underline caps-sm shrink-0", dark ? "text-ivory" : "text-green")}>{linkLabel}</Link>}
    </div>
  );
}

/* ── New arrivals: a rail on phones, four across on desktop ─────────────── */
export function NewArrivals({ locale, products }: { locale: Locale; products: Product[] }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-ivory">
      <div className="container-edel pt-10 md:pt-16 lg:pt-20">
        <Opener label={d.home.newEyebrow} title={d.home.newTitle} href={href(locale, "/new-arrivals")} linkLabel={d.common.viewAll} />
      </div>
      <ul className="no-scrollbar -mx-0 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-16 scroll-pl-5 sm:px-8 md:mt-10 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:pb-24 lg:px-12 lg:pb-28">
        {products.slice(0, 4).map((p, i) => <li key={p.id} className="w-[66vw] shrink-0 snap-start sm:w-[44vw] md:w-auto"><ProductCard product={p} index={i} priority={i < 2} /></li>)}
      </ul>
    </section>
  );
}

const collectionBands: Record<string, { image: string; side: "start" | "end" }> = {
  "evening-dresses": { image: "/assets/campaigns/collection-evening.webp", side: "start" },
  "occasion-dresses": { image: "/assets/campaigns/collection-occasion.webp", side: "end" },
  "everyday-elegance": { image: "/assets/campaigns/collection-day.webp", side: "start" },
};

/* ── The three collections as editorial rows on ivory: photograph beside the text, alternating sides,
   a hairline between rows. Neither a grid nor a band. ── */
export function Collections({ locale, categories }: { locale: Locale; categories: Category[] }) {
  const d = getDictionary(locale);
  const copy: Record<string, { title: string; body: string }> = {
    "evening-dresses": { title: d.home.eveningTitle, body: d.home.eveningBody },
    "occasion-dresses": { title: d.home.occasionTitle, body: d.home.occasionBody },
    "everyday-elegance": { title: d.home.everydayTitle, body: d.home.everydayBody },
  };
  const text = (c: Category) => copy[c.slug] ?? { title: c.name[locale], body: c.description[locale] };
  return (
    <section className="border-t border-line bg-ivory" aria-label={d.nav.dresses}>
      <div className="container-edel pt-16 md:pt-24">
        <p className="eyebrow">{d.home.collectionsEyebrow}</p>
        <h2 className="display-lg mt-3 text-green">{d.nav.dresses}</h2>
      </div>
      <ul className="container-edel mt-10 divide-y divide-line border-y border-line md:mt-14">
        {categories.map((c, i) => {
          const band = collectionBands[c.slug] ?? { image: c.image, side: i % 2 ? "end" : "start" };
          const flip = band.side === "end";
          return (
            <li key={c.id} className="py-8 md:py-10 lg:py-12">
              <Link href={href(locale, `/${c.slug}`)} className="group grid items-center gap-6 md:grid-cols-12 md:gap-8">
                <div className={cn("sd-clip relative aspect-[16/10] overflow-hidden bg-ivory-deep md:col-span-7", flip && "md:order-2 md:col-start-6")}>
                  <Image src={band.image} alt={text(c).title} fill sizes="(max-width: 768px) 100vw, 58vw" className="object-cover transition-opacity duration-500 group-hover:opacity-90" />
                </div>
                <div className={cn("md:col-span-4", flip ? "md:order-1 md:col-start-1" : "md:col-start-9")}>
                  <p className="numeral text-sm text-stone">0{i + 1}</p>
                  <h3 className="display-md mt-3 text-green">{text(c).title}</h3>
                  <p className="prose-edel mt-4 text-stone">{text(c).body}</p>
                  <span className="link-underline caps-sm mt-6 inline-block text-green group-hover:text-bordeaux">{d.common.viewAll}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ── Occasions: four photographs in a row, a title and a line each, for the Doha calendar ── */
const momentImages = ["/assets/products/florence/01.webp", "/assets/products/elodie/01.webp", "/assets/products/valentina/01.webp", "/assets/products/camille/01.webp"];
export function Occasions({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-ivory">
      <div className="container-edel py-16 md:py-24 lg:py-28">
        <Opener label={d.home.momentsEyebrow} title={d.home.momentsTitle} aside={d.home.momentsBody} />
        <ul className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 scroll-pl-5 sm:-mx-8 sm:px-8 md:mt-12 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:px-0">
          {d.home.moments.map((m, i) => (
            <li key={m.title} className="w-[58vw] shrink-0 snap-start sm:w-[36vw] lg:w-auto">
              <Link href={href(locale, m.href)} className="group block">
                <div className="sd-clip relative aspect-[3/4] overflow-hidden bg-ivory-deep">
                  <Image src={momentImages[i]} alt={m.title} fill sizes="(max-width: 1024px) 58vw, 25vw" className="object-cover transition-opacity duration-500 group-hover:opacity-90" />
                </div>
                <h3 className="display-sm mt-4 text-green">{m.title}</h3>
                <p className="mt-1 text-sm text-stone">{m.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Campaign: one photograph on green with two lines, no parallax ───────── */
export function Campaign({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="grid bg-green text-ivory lg:grid-cols-12">
      <div className="sd-photo relative order-1 aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[640px]">
        <Image src="/assets/campaigns/detail-bordeaux.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
      </div>
      <div className="order-2 flex items-center lg:order-1 lg:col-span-5">
        <div className="px-5 py-12 sm:px-8 lg:px-12 lg:py-24 xl:px-20">
          <p className="eyebrow text-ivory/60">{d.home.detailsEyebrow}</p>
          <h2 className="display-lg mt-3 text-ivory">{d.home.campaignTitle}</h2>
          <p className="prose-edel mt-6 max-w-md text-ivory/85">{d.home.campaignBody}</p>
          <Link href={href(locale, "/shop?color=bordeaux")} className="btn-outline-light mt-8">{d.common.findYourDress}</Link>
        </div>
      </div>
    </section>
  );
}

/* ── The green box: one still, one line, a link to the packaging page ────── */
export function Packaging({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-ivory">
      <div className="container-edel grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-32">
        <div className="relative aspect-[4/3] overflow-hidden bg-ivory-deep lg:col-span-5">
          <Image src="/assets/packaging/collection.webp" alt={d.home.packagingTitle} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow">{d.home.packagingEyebrow}</p>
          <h2 className="display-lg mt-3 text-green">{d.home.packagingTitle}</h2>
          <p className="prose-edel mt-6 max-w-md">{d.home.packagingP1}</p>
          <p className="mt-3 text-xs text-stone">{d.home.packagingNote}</p>
          <Link href={href(locale, "/experience")} className="link-underline caps-sm mt-8 inline-block text-green">{d.common.discoverExperience}</Link>
        </div>
      </div>
    </section>
  );
}

/* ── Services: four plain cards, an icon, the title and the note; every line still hedged until confirmed ── */
const serviceIcons = [TruckIcon, RulerIcon, GiftIcon, ExchangeIcon];
export function Services({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="border-t border-line bg-ivory">
      <div className="container-edel py-16 md:py-20 lg:py-24">
        <div className="sd-rise flex flex-col items-center text-center">
          <p className="eyebrow">{d.home.servicesEyebrow}</p>
          <h2 className="display-md mt-3 text-green">{d.home.servicesTitle}</h2>
        </div>
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 scroll-pl-5 sm:-mx-8 sm:px-8 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4 lg:gap-6">
          {d.home.services.map((s, i) => {
            const Icon = serviceIcons[i % serviceIcons.length];
            return (
              <li key={s.title} className="w-[72vw] shrink-0 snap-start border border-line bg-white px-7 pb-8 pt-7 transition-colors duration-150 hover:border-green sm:w-[44vw] md:w-auto">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-green"><Icon className="h-5 w-5" /></span>
                <h3 className="display-sm mt-6 text-green">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{s.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
