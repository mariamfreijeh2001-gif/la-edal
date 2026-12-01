import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { ProductCard } from "@/features/products/components/ProductCard";
import { getDictionary, href, fmt } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { TruckIcon, RulerIcon, GiftIcon, ExchangeIcon, ArrowRight } from "@/components/icons";
import type { Category, Locale, Product } from "@/types/index";

/* The home page is five short sections after the hero. Each one shows a thing
   (a dress, a collection, a box) with a line of copy, on a hairline grid; no
   watermarks, numbered chapters, gold rules or textured backgrounds. */

/** Section opener: a small caps label, a display title and, on wide screens, an optional line to the right. */
function Opener({ label, title, aside, href: to, linkLabel, tone = "light" }: { label?: string; title: string; aside?: string; href?: string; linkLabel?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className="sd-rise">
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">
          {label && <p className={cn("eyebrow", dark && "text-ivory/60")}>{label}</p>}
          <h2 className={cn("display-lg mt-2 md:mt-3", dark ? "text-ivory" : "text-green")}>{title}</h2>
        </div>
        {aside && <p className={cn("prose-edel hidden max-w-md md:block", dark ? "text-ivory/80" : "text-stone")}>{aside}</p>}
        {to && linkLabel && <Link href={to} className={cn("link-underline caps-sm mb-1 shrink-0", dark ? "text-ivory" : "text-green")}>{linkLabel}</Link>}
      </div>
      {aside && <p className={cn("prose-edel mt-4 md:hidden", dark ? "text-ivory/80" : "text-stone")}>{aside}</p>}
    </div>
  );
}

/* ── New arrivals: two by two on phones (all four in view, nothing cut off), four across on desktop ── */
export function NewArrivals({ locale, products }: { locale: Locale; products: Product[] }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-ivory">
      <div className="container-edel pt-10 md:pt-16 lg:pt-20">
        <Opener label={d.home.newEyebrow} title={d.home.newTitle} href={href(locale, "/new-arrivals")} linkLabel={d.common.viewAll} />
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 px-5 pb-16 sm:px-8 md:mt-10 md:grid-cols-4 md:gap-6 md:pb-24 lg:px-12 lg:pb-28">
        {products.slice(0, 4).map((p, i) => <li key={p.id}><ProductCard product={p} index={i} priority={i < 2} /></li>)}
      </ul>
    </section>
  );
}

const collectionPreviews: Record<string, string> = {
  "evening-dresses": "/assets/products/victoria/01.webp",
  "occasion-dresses": "/assets/products/rosalie/01.webp",
  "everyday-elegance": "/assets/products/sofia/01.webp",
};
const collectionBands: Record<string, string> = {
  "evening-dresses": "/assets/campaigns/collection-evening.webp",
  "occasion-dresses": "/assets/campaigns/collection-occasion.webp",
  "everyday-elegance": "/assets/campaigns/collection-day.webp",
};

/** One photograph per collection, art-directed: the landscape band on phones, the portrait in the arch from md. */
function CollectionPicture({ portrait, landscape, alt }: { portrait: string; landscape: string; alt: string }) {
  const p = getImageProps({ alt, fill: true, sizes: "33vw", src: portrait }).props;
  const l = getImageProps({ alt, fill: true, sizes: "100vw", src: landscape }).props;
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={l.srcSet} sizes="100vw" />
      <img src={p.src} srcSet={p.srcSet} sizes="33vw" alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.03]" />
    </picture>
  );
}

/* ── The three collections on Edel Green. Phones: three full-width landscape banners stacked, the title and
   the count set on the picture, a chevron. From md: three arches side by side, the middle one set higher, the
   title and a line below, then the link and the count on a hairline. ── */
export function Collections({ locale, categories, counts }: { locale: Locale; categories: Category[]; counts: Record<string, number> }) {
  const d = getDictionary(locale);
  const copy: Record<string, { title: string; body: string }> = {
    "evening-dresses": { title: d.home.eveningTitle, body: d.home.eveningBody },
    "occasion-dresses": { title: d.home.occasionTitle, body: d.home.occasionBody },
    "everyday-elegance": { title: d.home.everydayTitle, body: d.home.everydayBody },
  };
  const countLabel = (n: number) => (n === 1 ? d.shop.result : n === 2 ? d.shop.resultsTwo : n <= 10 ? fmt(d.shop.resultsFew, { count: n }) : fmt(d.shop.results, { count: n }));
  return (
    <section className="bg-green text-ivory" aria-label={d.nav.dresses}>
      <div className="container-edel py-14 md:py-24 lg:py-28">
        <div className="sd-rise flex items-end justify-between gap-6 md:flex-col md:items-center md:text-center">
          <div>
            <p className="eyebrow text-ivory/60">{d.home.collectionsEyebrow}</p>
            <h2 className="display-lg mt-2 text-ivory md:mt-3">{d.nav.dresses}</h2>
          </div>
          <Link href={href(locale, "/shop")} className="link-underline caps-sm mb-1 shrink-0 text-ivory md:hidden">{d.nav.shopAll}</Link>
        </div>
        <ul className="mt-6 grid gap-3 md:mt-20 md:grid-cols-3 md:items-start md:gap-8 lg:mt-24 lg:gap-10 xl:gap-12">
          {categories.map((c, i) => {
            const t = copy[c.slug] ?? { title: c.name[locale], body: c.description[locale] };
            const n = counts[c.slug] ?? 0;
            return (
              <li key={c.id} className={cn(i === 1 && "md:-mt-10 lg:-mt-14")}>
                <Link href={href(locale, `/${c.slug}`)} className="group block">
                  <div className="arch-md sd-clip relative aspect-[16/9] overflow-hidden bg-green-deep md:aspect-[4/5]">
                    <CollectionPicture portrait={collectionPreviews[c.slug] ?? c.image} landscape={collectionBands[c.slug] ?? c.image} alt={t.title} />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-green-deep/85 via-green-deep/15 to-transparent md:hidden" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:hidden">
                      <span className="min-w-0">
                        <span className="font-display block text-[22px] uppercase leading-tight tracking-display text-ivory">{t.title}</span>
                        <span className="caps-xs mt-1 block text-ivory/70">{countLabel(n)}</span>
                      </span>
                      <ArrowRight className="mb-1 h-5 w-5 shrink-0 text-ivory rtl:rotate-180" />
                    </span>
                  </div>
                  <div className="hidden md:block">
                    <h3 className="display-sm mt-6 text-ivory">{t.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/70">{t.body}</p>
                    <span className="mt-4 flex items-center justify-between gap-4 border-t border-ivory/20 pt-4">
                      <span className="caps-xs inline-flex items-center gap-2 text-ivory">
                        {d.common.viewAll}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                      </span>
                      <span className="caps-xs text-ivory/60">{countLabel(n)}</span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Occasions: four cards, each a photograph with the title and the line set on its lower edge over
   a green shade, the number in the corner and "Shop" with an arrow. Four across on desktop, two on
   tablets, a rail on phones; the photographs are kept at 3:4 so the row stays a row. ── */
const momentImages = ["/assets/products/florence/01.webp", "/assets/products/elodie/01.webp", "/assets/products/valentina/01.webp", "/assets/products/camille/01.webp"];
export function Occasions({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-ivory">
      <div className="container-edel py-16 md:py-24 lg:py-28">
        <Opener label={d.home.momentsEyebrow} title={d.home.momentsTitle} aside={d.home.momentsBody} />
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:mt-12 lg:grid-cols-4 lg:gap-6">
          {d.home.moments.map((m, i) => (
            <li key={m.title}>
              <Link href={href(locale, m.href)} className="group relative block aspect-[3/4] overflow-hidden bg-green-deep text-ivory">
                <Image src={momentImages[i % momentImages.length]} alt="" fill sizes="(max-width: 1024px) 50vw, 24vw" className="sd-clip object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]" />
                {/* The shade: dark at the foot for the title, clear above; a touch deeper on hover. */}
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-green-deep/85 via-green-deep/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <span className="numeral absolute start-3 top-3 bg-green-deep/70 px-2 py-0.5 text-xs text-ivory sm:start-4 sm:top-4">0{i + 1}</span>
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5 lg:p-6">
                  <span className="font-display block text-[17px] uppercase leading-tight tracking-display sm:text-[22px] lg:text-[24px]">{m.title}</span>
                  <span className="mt-2 hidden text-sm leading-relaxed text-ivory/80 sm:block">{m.body}</span>
                  <span className="caps-xs mt-3 inline-flex items-center gap-2 text-ivory sm:mt-4">
                    {d.footer.discover}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </span>
                </span>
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

/* ── Services: the hairline grid from the first build, centred, a gold-ringed line icon, the title in the text serif;
   on phones the four stack as a compact list, icon beside the words ── */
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
        <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {d.home.services.map((s, i) => {
            const Icon = serviceIcons[i % serviceIcons.length];
            return (
              <li key={s.title} className="flex items-start gap-4 bg-ivory px-5 py-5 sm:block sm:px-8 sm:py-10 sm:text-center">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold text-gold-ink sm:mx-auto sm:h-12 sm:w-12"><Icon className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <h3 className="font-serif text-[18px] font-normal normal-case leading-snug tracking-normal text-green sm:mt-5 sm:text-[20px]">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone sm:mt-2">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
