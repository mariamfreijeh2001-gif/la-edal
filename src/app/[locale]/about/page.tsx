import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Wordmark } from "@/components/brand/Logo";
import { CollectionPicture } from "@/components/editorial/CollectionPicture";
import { CalendarYear } from "@/components/editorial/CalendarYear";
import { CalendarTimeline } from "@/components/editorial/CalendarTimeline";
import { cn } from "@/lib/utils";
import { getProvider } from "@/services/data/provider";
import { getDictionary, href, fmt, localeMetadata, resolveLocale } from "@/lib/i18n";
import { aboutPageJsonLd } from "@/lib/seo/jsonld";
import { jsonLdString } from "@/lib/url";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/about", title: d.about.seoTitle, description: d.about.seoDescription, image: "/assets/campaigns/dress-front.webp" }));

/* The photographs that stand for each shape, fabric, colour and occasion, by index into the dictionary lists.
   The fabric swatches and two of the colour stills under /assets/story were made for this page (sample imagery). */
const shapeImages = ["/assets/products/amelie/01.webp", "/assets/products/rosalie/01.webp", "/assets/products/valentina/01.webp", "/assets/products/celeste/01.webp"];
const fabricImages = ["/assets/story/silk-satin.webp", "/assets/story/pleated-chiffon.webp", "/assets/story/structured-crepe.webp", "/assets/story/linen-look.webp", "/assets/story/fine-knit.webp"];
const colourImages = ["/assets/packaging/reveal.webp", "/assets/story/colour-bordeaux.webp", "/assets/story/colour-gold.webp"];
const colourFocus = ["object-[28%_45%]", "object-center", "object-center"];
/* Where each occasion falls in the year (months 1–12); Ramadan and Eid shown for 2027, where they fall in February and March. */
const momentSpans: Array<{ start: number; end: number; kind: "span" | "day" | "weekly"; row?: 1 | 2 }> = [{ start: 10, end: 4, kind: "span", row: 1 }, { start: 2, end: 3, kind: "span", row: 2 }, { start: 12, end: 12, kind: "day", row: 2 }, { start: 1, end: 12, kind: "weekly" }];
/* Where each card hangs on the season line (0 = October, 1 = end of September), and the wedding months as a solid stretch. */
const momentTimeline: Array<{ at: number; stretch?: [number, number]; side: "above" | "below" }> = [{ at: 0.16, stretch: [0, 7 / 12], side: "above" }, { at: 0.40, stretch: [4.25 / 12, 5.3 / 12], side: "above" }, { at: 0.215, side: "below" }, { at: 0.8, side: "below" }];
const momentImages = ["/assets/products/florence/01.webp", "/assets/products/elodie/01.webp", "/assets/products/valentina/01.webp", "/assets/products/camille/01.webp"];
const bands: Record<string, string> = {
  "evening-dresses": "/assets/campaigns/collection-evening.webp",
  "occasion-dresses": "/assets/campaigns/collection-occasion.webp",
  "everyday-elegance": "/assets/campaigns/collection-day.webp",
};
const portraits: Record<string, string> = {
  "evening-dresses": "/assets/products/victoria/01.webp",
  "occasion-dresses": "/assets/products/rosalie/01.webp",
  "everyday-elegance": "/assets/products/sofia/01.webp",
};

/* One heading system for every chapter: an eyebrow, a left-aligned title, generous air above. The house statement is the one centred moment. */
const chapter = "container-edel py-20 md:py-32";
function ChapterTitle({ eyebrow, title, aside }: { eyebrow?: string; title: string; aside?: string }) {
  return (
    <div className="md:flex md:items-end md:justify-between md:gap-10">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="display-lg mt-2 text-green">{title}</h2>
      </div>
      {aside && <p className="prose-edel mt-3 max-w-md text-stone md:mt-0">{aside}</p>}
    </div>
  );
}

/**
 * The house, told in chapters, each one photographic and each with its own
 * phone layout: a split hero with the whole gown in view; the house (one
 * statement, the facts, what it makes); the shapes and the fabrics shown as
 * themselves; the three colours; Doha's calendar; the fit with how to shop;
 * the box; a close.
 */
export default async function AboutPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const provider = await getProvider();
  const [categories, products] = await Promise.all([provider.listCategories(), provider.listProducts()]);
  const counts: Record<string, number> = {};
  for (const p of products) counts[p.categorySlug] = (counts[p.categorySlug] ?? 0) + 1;
  const countLabel = (n: number) => (n === 1 ? d.shop.result : n === 2 ? d.shop.resultsTwo : n <= 10 ? fmt(d.shop.resultsFew, { count: n }) : fmt(d.shop.results, { count: n }));
  const dresses = categories.filter((c) => c.kind === "dresses");
  const jsonLd = aboutPageJsonLd(locale, { path: `/${locale}/about`, name: d.about.seoTitle, description: d.about.seoDescription, image: "/assets/campaigns/dress-portrait-profile.webp", home: d.common.home, crumb: d.nav.ourStory });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      {/* ── 1. The hero: the whole gown in a screen-tall frame beside the title, never cropped to fit ── */}
      <section className="bg-ivory">
        <div className="grid lg:grid-cols-12">
          <div className="relative order-1 aspect-[4/5] overflow-hidden bg-ivory-deep sm:aspect-[5/4] lg:order-2 lg:col-span-7 lg:aspect-auto lg:h-[min(calc(100svh-72px),960px)] lg:bg-ivory">
            <Image src="/assets/campaigns/dress-portrait-profile.webp" alt={d.about.title} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-[center_20%] lg:object-contain lg:object-[100%_50%] rtl:lg:object-[0%_50%]" />
          </div>
          <div className="order-2 flex flex-col justify-end px-5 pb-12 pt-8 sm:px-8 lg:order-1 lg:col-span-5 lg:justify-center lg:px-12 lg:py-16 xl:px-16">
            <Breadcrumbs items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.ourStory }]} />
            <p className="eyebrow mt-8">{d.about.eyebrow}</p>
            <h1 className="display-xl mt-3 max-w-[11ch] text-green lg:text-[64px] lg:leading-[1.02] xl:text-[72px]">{d.about.title}</h1>
            <p className="mt-6 max-w-[38ch] font-serif text-[17px] leading-relaxed text-stone lg:text-[18px]">{d.about.p1}</p>
            <Link href={href(locale, "/shop")} className="btn-primary mt-8 self-start">{d.common.discoverCollection}</Link>
          </div>
        </div>
      </section>

      {/* ── 2. The house: one statement, the facts, what it makes ── */}
      <section className="border-t border-line bg-ivory">
        <div className={cn(chapter, "flex flex-col items-center text-center")}>
          <p className="eyebrow">{d.about.houseEyebrow}</p>
          <h2 className="display-lg mt-4 max-w-3xl text-green lg:text-[56px] lg:leading-[1.08]">{d.about.statement}</h2>
          <p className="prose-edel mt-8 max-w-2xl text-stone">{d.about.p2}</p>
          <p className="prose-edel mt-4 max-w-2xl text-stone">{d.about.p3}</p>
        </div>
        {/* What matters: four short promises in the text serif, each a link to the page that keeps it. No grid lines. */}
        <div className="container-edel pb-20 md:pb-32">
          <h3 className="eyebrow">{d.about.mattersTitle}</h3>
          <ul className="mt-6 grid gap-8 sm:grid-cols-2 md:mt-8 md:gap-x-12 md:gap-y-10 lg:grid-cols-4">
            {d.about.matters.map((m) => (
              <li key={m.title}>
                <Link href={href(locale, m.href)} className="group block">
                  <h4 className="font-serif text-[22px] font-normal normal-case leading-snug tracking-normal text-green transition-colors group-hover:text-bordeaux lg:text-[24px]">{m.title}</h4>
                  <p className="mt-3 text-[15px] leading-[1.6] text-stone">{m.body}</p>
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="eyebrow mt-16 md:mt-24">{d.about.makeTitle}</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-3 md:gap-8">
            {dresses.map((c) => (
              <li key={c.id}>
                <Link href={href(locale, `/${c.slug}`)} className="group block">
                  <div className="sd-clip relative aspect-[16/9] overflow-hidden bg-ivory-deep md:aspect-[4/5]">
                    <CollectionPicture portrait={portraits[c.slug] ?? c.image} landscape={bands[c.slug] ?? c.image} alt={c.name[locale]} className="transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <span className="display-sm text-green">{c.name[locale]}</span>
                    <span className="caps-xs shrink-0 text-stone">{countLabel(counts[c.slug] ?? 0)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 3. The shapes, each on a dress ── */}
      <section className="border-t border-line bg-ivory-deep">
        <div className={chapter}>
          <ChapterTitle title={d.about.shapesTitle} aside={`${d.about.p2.split(".")[0]}. ${d.about.lengths}`} />
          <ul className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:grid-cols-4 md:gap-8">
            {d.about.shapes.map((name, i) => (
              <li key={name}>
                <div className="sd-clip relative aspect-[3/4] overflow-hidden bg-ivory">
                  <Image src={shapeImages[i % shapeImages.length]} alt={name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover object-top" />
                </div>
                <p className="mt-3 font-serif text-[18px] italic leading-snug text-green">{name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 4. The fabrics, as cloth: five squares on desktop, a list with a swatch on phones ── */}
      <section className="border-t border-line bg-ivory">
        <div className={chapter}>
          <ChapterTitle title={d.about.fabricsTitle} aside={d.about.p2.split(". ")[1]} />
          <ul className="mt-10 hidden gap-8 md:mt-14 md:grid md:grid-cols-5">
            {d.about.fabrics.map((name, i) => (
              <li key={name}>
                <div className="sd-clip group relative aspect-square overflow-hidden bg-ivory-deep">
                  <Image src={fabricImages[i % fabricImages.length]} alt={name} fill sizes="20vw" className="object-cover transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]" />
                </div>
                <p className="mt-3 font-serif text-[18px] italic leading-snug text-green">{name}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-8 divide-y divide-line border-y border-line md:hidden">
            {d.about.fabrics.map((name, i) => (
              <li key={name} className="flex items-center gap-5 py-3">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden bg-ivory-deep">
                  <Image src={fabricImages[i % fabricImages.length]} alt={name} fill sizes="64px" className="object-cover" />
                </span>
                <span className="font-serif text-[18px] italic text-green">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 5. The three colours, each as a photograph, on the page grid ── */}
      <section className="border-t border-line bg-ivory-deep">
        <div className={chapter}>
          <ChapterTitle title={d.about.signatureTitle} aside={d.about.p3} />
          <ul className="mt-10 grid gap-8 sm:grid-cols-3 md:mt-14">
            {d.about.colours.map((c, i) => (
              <li key={c.hex}>
                <div className="sd-clip relative aspect-square overflow-hidden bg-ivory">
                  <Image src={colourImages[i % colourImages.length]} alt={`${c.name} — ${c.role}`} fill sizes="(max-width: 640px) 100vw, 33vw" className={cn("object-cover", colourFocus[i % colourFocus.length])} />
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <span aria-hidden className="block h-3.5 w-3.5 shrink-0 border border-line" style={{ backgroundColor: c.hex }} />
                  <p className="display-sm text-green">{c.name}</p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone">{c.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 6. Doha's calendar: four panels in one screen-high strip, the one under the pointer opens; two-by-two on phones.
             No shade on the pictures: the date and the title sit below each one, and the whole panel is the link. ── */}
      <section className="bg-green text-ivory">
        <div className={chapter}>
          <div className="md:flex md:items-end md:justify-between md:gap-10">
            <h2 className="display-lg text-ivory">{d.about.calendarTitle}</h2>
            <p className="prose-edel mt-3 max-w-md text-ivory/80 md:mt-0">{d.about.calendarBody}</p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:flex md:h-[min(60vh,560px)] md:gap-3">
            {d.home.moments.map((m, i) => (
              <li key={m.title} className="group min-w-0 transition-[flex] duration-700 ease-[var(--ease-luxe)] md:flex-1 md:hover:flex-[2.2] md:focus-within:flex-[2.2]">
                <Link href={href(locale, m.href)} className="flex h-full flex-col">
                  <span className="relative block aspect-[3/4] overflow-hidden bg-green-deep md:aspect-auto md:min-h-0 md:flex-1">
                    <Image src={momentImages[i % momentImages.length]} alt={m.title} fill sizes="(max-width: 768px) 50vw, 40vw" className="object-cover object-[50%_18%] transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-[1.03]" />
                  </span>
                  <span className="block pt-3 md:h-[104px] md:pt-4">
                    <span className="caps-xs block text-ivory/60">{m.when}</span>
                    <span className="font-display mt-1 line-clamp-2 block text-[16px] uppercase leading-tight tracking-display md:text-[18px] lg:text-[20px]">{m.title}</span>
                    <span className="mt-1 hidden truncate text-sm text-ivory/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 md:block">{m.body}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 6b. The calendar, version B: the year itself with the occasions laid on it; kept under version A for the owner to choose ── */}
      <section className="border-t border-ivory/15 bg-green text-ivory">
        <div className={chapter}>
          <div className="md:flex md:items-end md:justify-between md:gap-10">
            <div>
              <p className="eyebrow text-ivory/60">{d.about.calendarVersion}</p>
              <h2 className="display-lg mt-2 text-ivory">{d.about.calendarTitle}</h2>
            </div>
            <p className="prose-edel mt-3 max-w-md text-ivory/80 md:mt-0">{d.about.calendarBody}</p>
          </div>
          <div className="mt-10 md:mt-14">
            <CalendarYear locale={locale} months={d.about.months} note={d.about.calendarNote} shopLabel={d.footer.discover} events={d.home.moments.map((m, i) => ({ title: m.title, body: m.body, href: m.href, image: momentImages[i % momentImages.length], span: d.about.spans[i] ?? m.when, ...momentSpans[i % momentSpans.length] }))} />
          </div>
        </div>
      </section>

      {/* ── 6c. The calendar, version C: the season as a timeline; kept under A and B for the owner to choose ── */}
      <section className="border-t border-ivory/15 bg-green text-ivory">
        <div className={chapter}>
          <div className="md:flex md:items-end md:justify-between md:gap-10">
            <div>
              <p className="eyebrow text-ivory/60">{d.about.calendarVersionC}</p>
              <h2 className="display-lg mt-2 text-ivory">{d.about.calendarTitle}</h2>
            </div>
            <p className="prose-edel mt-3 max-w-md text-ivory/80 md:mt-0">{d.about.calendarBody}</p>
          </div>
          <div className="mt-10 md:mt-14">
            <CalendarTimeline locale={locale} months={d.about.months} note={d.about.calendarNote} events={d.home.moments.map((m, i) => ({ title: m.title, body: m.body, href: m.href, image: momentImages[i % momentImages.length], span: d.about.spans[i] ?? m.when, ...momentTimeline[i % momentTimeline.length] }))} />
          </div>
        </div>
      </section>

      {/* ── 7. The fit: three ways to be fitted, as columns under one hairline; then how to shop ── */}
      <section className="bg-ivory">
        <div className={chapter}>
          <ChapterTitle title={d.about.philosophyTitle} aside={d.about.fitIntro} />
          <ul className="mt-10 grid border-t border-line md:mt-14 md:grid-cols-3 md:gap-10">
            {d.about.fitCards.map((card) => (
              <li key={card.title} className="border-b border-line py-6 md:border-b-0 md:pt-8">
                <h3 className="font-serif text-[24px] font-normal normal-case italic leading-tight tracking-normal text-green md:text-[26px]">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-stone">{card.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="eyebrow">{d.about.howTitle}</h3>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-stone">{d.about.howBody}</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-5 md:justify-end md:self-end">
              <Link href={href(locale, "/size-guide")} className="link-underline caps-sm text-green">{d.common.findYourSize}</Link>
              <Link href={href(locale, "/faq")} className="link-underline caps-sm text-green">{d.about.faqLink}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. The box ── */}
      <section className="border-t border-line bg-ivory-deep">
        <div className={cn(chapter, "grid gap-8 md:grid-cols-12 md:items-center md:gap-6")}>
          <div className="sd-clip relative aspect-[4/3] overflow-hidden bg-ivory md:col-span-6">
            <Image src="/assets/packaging/collection.webp" alt={d.home.packagingTitle} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="eyebrow">{d.about.boxEyebrow}</p>
            <h2 className="display-lg mt-2 text-green">{d.home.packagingTitle}</h2>
            <p className="prose-edel mt-5">{d.home.packagingP1}</p>
            <p className="mt-3 text-xs text-stone">{d.home.packagingNote}</p>
            <Link href={href(locale, "/experience")} className="link-underline caps-sm mt-6 inline-block text-green">{d.common.discoverExperience}</Link>
          </div>
        </div>
      </section>

      {/* ── 9. The close ── */}
      <section className="border-t border-line bg-ivory">
        <div className="container-edel flex flex-col items-start gap-6 py-12 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <Wordmark className="h-4 w-auto text-green" />
            <p className="mt-3 text-sm text-stone">{d.about.closing}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={href(locale, "/shop")} className="btn-primary">{d.common.discoverCollection}</Link>
            <Link href={href(locale, "/contact")} className="btn-outline">{d.footer.contact}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
