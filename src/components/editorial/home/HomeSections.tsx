import Link from "next/link";
import Image from "next/image";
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

const collectionPreviews: Record<string, string> = {
  "evening-dresses": "/assets/products/victoria/01.webp",
  "occasion-dresses": "/assets/products/rosalie/01.webp",
  "everyday-elegance": "/assets/products/sofia/01.webp",
};

/* ── The three collections on Edel Green as three arches side by side, the middle one set higher, the
   way the first build had them: an arched photograph, the title and a line below in ivory, then the
   link and the number of dresses. A rail on phones. ── */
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
      <div className="container-edel py-16 md:py-24 lg:py-28">
        <div className="sd-rise flex flex-col items-center text-center">
          <p className="eyebrow text-ivory/60">{d.home.collectionsEyebrow}</p>
          <h2 className="display-lg mt-3 text-ivory">{d.nav.dresses}</h2>
        </div>
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 scroll-pl-5 sm:-mx-8 sm:px-8 md:mx-0 md:mt-20 md:grid md:grid-cols-3 md:items-start md:gap-8 md:overflow-visible md:px-0 lg:mt-24 lg:gap-10 xl:gap-12">
          {categories.map((c, i) => {
            const t = copy[c.slug] ?? { title: c.name[locale], body: c.description[locale] };
            const n = counts[c.slug] ?? 0;
            return (
              <li key={c.id} className={cn("w-[74vw] shrink-0 snap-start sm:w-[48vw] md:w-auto", i === 1 && "md:-mt-10 lg:-mt-14")}>
                <Link href={href(locale, `/${c.slug}`)} className="group block">
                  <div className="arch sd-clip relative aspect-[4/5] overflow-hidden bg-green-deep">
                    <Image src={collectionPreviews[c.slug] ?? c.image} alt={t.title} fill sizes="(max-width: 640px) 74vw, (max-width: 768px) 48vw, 33vw" className="object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.03]" />
                  </div>
                  <h3 className="display-sm mt-6 text-ivory">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">{t.body}</p>
                  <span className="mt-4 flex items-center justify-between gap-4 border-t border-ivory/20 pt-4">
                    <span className="caps-xs inline-flex items-center gap-2 text-ivory">
                      {d.common.viewAll}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </span>
                    <span className="caps-xs text-ivory/60">{countLabel(n)}</span>
                  </span>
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
        <ul className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 scroll-pl-5 sm:-mx-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-8 md:mt-12 lg:mx-0 lg:grid-cols-4 lg:gap-6 lg:px-0">
          {d.home.moments.map((m, i) => (
            <li key={m.title} className="w-[70vw] shrink-0 snap-start sm:w-auto">
              <Link href={href(locale, m.href)} className="group relative block aspect-[3/4] overflow-hidden bg-green-deep text-ivory">
                <Image src={momentImages[i % momentImages.length]} alt="" fill sizes="(max-width: 640px) 70vw, (max-width: 1024px) 46vw, 24vw" className="sd-clip object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]" />
                {/* The shade: dark at the foot for the title, clear above; a touch deeper on hover. */}
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-green-deep/85 via-green-deep/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <span className="numeral absolute start-4 top-4 bg-green-deep/70 px-2 py-0.5 text-xs text-ivory">0{i + 1}</span>
                <span className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                  <span className="font-display block text-[22px] uppercase leading-tight tracking-display lg:text-[24px]">{m.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-ivory/80">{m.body}</span>
                  <span className="caps-xs mt-4 inline-flex items-center gap-2 text-ivory">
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
