import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/features/products/components/ProductCard";
import { getDictionary, href } from "@/lib/i18n";
import { cn } from "@/lib/utils";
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
      <ul className="no-scrollbar -mx-0 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 scroll-pl-5 sm:px-8 md:mt-10 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible lg:px-12">
        {products.slice(0, 4).map((p, i) => <li key={p.id} className="w-[66vw] shrink-0 snap-start sm:w-[44vw] md:w-auto"><ProductCard product={p} index={i} priority={i < 2} /></li>)}
      </ul>
    </section>
  );
}

const collectionImages: Record<string, string> = {
  "evening-dresses": "/assets/products/victoria/01.webp",
  "occasion-dresses": "/assets/products/rosalie/01.webp",
  "everyday-elegance": "/assets/products/sofia/01.webp",
};

/* ── The three collections: an asymmetric 5/7 split, photographs with a caption, no cards ── */
export function Collections({ locale, categories }: { locale: Locale; categories: Category[] }) {
  const d = getDictionary(locale);
  const copy: Record<string, { title: string; body: string }> = {
    "evening-dresses": { title: d.home.eveningTitle, body: d.home.eveningBody },
    "occasion-dresses": { title: d.home.occasionTitle, body: d.home.occasionBody },
    "everyday-elegance": { title: d.home.everydayTitle, body: d.home.everydayBody },
  };
  const [first, ...rest] = categories;
  if (!first) return null;
  const text = (c: Category) => copy[c.slug] ?? { title: c.name[locale], body: c.description[locale] };
  return (
    <section className="bg-ivory">
      <div className="container-edel py-16 md:py-24 lg:py-32">
        <Opener label={d.home.collectionsEyebrow} title={d.nav.dresses} />
        <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-12 lg:gap-x-6">
          <Link href={href(locale, `/${first.slug}`)} className="group block lg:col-span-7">
            <div className="sd-clip sd-photo relative aspect-[4/5] overflow-hidden bg-ivory-deep lg:aspect-[5/6]" data-cursor={d.common.viewAll}>
              <Image src={collectionImages[first.slug] ?? first.image} alt={text(first).title} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-top" />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-6 border-t border-line pt-4">
              <h3 className="display-md text-green">{text(first).title}</h3>
              <span className="caps-sm shrink-0 text-stone group-hover:text-bordeaux">{d.common.viewAll}</span>
            </div>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-stone">{text(first).body}</p>
          </Link>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:self-end">
            {rest.map((c) => (
              <Link key={c.id} href={href(locale, `/${c.slug}`)} className="group block">
                <div className="flex items-end gap-5">
                  <div className="sd-clip relative aspect-[3/4] w-[42%] shrink-0 overflow-hidden bg-ivory-deep lg:w-[38%]">
                    <Image src={collectionImages[c.slug] ?? c.image} alt={text(c).title} fill sizes="(max-width: 640px) 42vw, 22vw" className="object-cover object-top" />
                  </div>
                  <div className="min-w-0 border-t border-line pt-4">
                    <h3 className="display-sm text-green">{text(c).title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone">{text(c).body}</p>
                    <span className="caps-xs mt-3 inline-block text-stone group-hover:text-bordeaux">{d.common.viewAll}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Occasions: four quiet rows, a photograph each, for the Doha calendar ── */
const momentImages = ["/assets/products/florence/01.webp", "/assets/products/elodie/01.webp", "/assets/products/valentina/01.webp", "/assets/products/camille/01.webp"];
export function Occasions({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="border-t border-line bg-ivory">
      <div className="container-edel py-16 md:py-24">
        <Opener label={d.home.momentsEyebrow} title={d.home.momentsTitle} aside={d.home.momentsBody} />
        <ul className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 scroll-pl-5 sm:-mx-8 sm:px-8 md:mt-12 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:px-0">
          {d.home.moments.map((m, i) => (
            <li key={m.title} className="w-[58vw] shrink-0 snap-start sm:w-[36vw] lg:w-auto">
              <Link href={href(locale, m.href)} className="group block">
                <div className="sd-clip relative aspect-[3/4] overflow-hidden bg-ivory-deep">
                  <Image src={momentImages[i]} alt={m.title} fill sizes="(max-width: 1024px) 58vw, 25vw" className="object-cover" />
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

/* ── Service: hairline rows, no icons, every line still hedged until confirmed ── */
export function Services({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="border-t border-line bg-ivory">
      <div className="container-edel py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{d.home.servicesEyebrow}</p>
            <h2 className="display-md mt-3 text-green">{d.home.servicesTitle}</h2>
          </div>
          <ul className="divide-y divide-line border-t border-line lg:col-span-8">
            {d.home.services.map((s) => (
              <li key={s.title} className="grid gap-1 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8">
                <h3 className="font-body text-[15px] font-normal normal-case tracking-normal text-green">{s.title}</h3>
                <p className="text-sm leading-relaxed text-stone">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
