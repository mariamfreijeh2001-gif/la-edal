import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Wordmark } from "@/components/brand/Logo";
import { ArrowRight } from "@/components/icons";
import { SIZE_CHART } from "@/config/size-chart";
import { getProvider } from "@/services/data/provider";
import { getDictionary, href, fmt, localeMetadata, resolveLocale } from "@/lib/i18n";
import { aboutPageJsonLd } from "@/lib/seo/jsonld";
import { jsonLdString } from "@/lib/url";
import { SIZES } from "@/types/index";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/about", title: d.about.seoTitle, description: d.about.seoDescription, image: "/assets/campaigns/dress-front.webp" }));

/* The photographs that stand for each shape, fabric, colour and occasion, by index into the dictionary lists.
   The fabric swatches and the colour stills under /assets/story were made for this page (sample imagery). */
const shapeImages = ["/assets/products/amelie/01.webp", "/assets/products/rosalie/01.webp", "/assets/products/valentina/01.webp", "/assets/products/celeste/01.webp"];
const fabricImages = ["/assets/story/silk-satin.webp", "/assets/story/pleated-chiffon.webp", "/assets/story/structured-crepe.webp", "/assets/story/linen-look.webp", "/assets/story/fine-knit.webp"];
const colourImages = ["/assets/story/colour-green.webp", "/assets/story/colour-bordeaux.webp", "/assets/story/colour-gold.webp"];
const momentImages = ["/assets/products/florence/01.webp", "/assets/products/elodie/01.webp", "/assets/products/valentina/01.webp", "/assets/products/camille/01.webp"];
const bands: Record<string, string> = {
  "evening-dresses": "/assets/campaigns/collection-evening.webp",
  "occasion-dresses": "/assets/campaigns/collection-occasion.webp",
  "everyday-elegance": "/assets/campaigns/collection-day.webp",
};

/**
 * The house, told in chapters, each one photographic: a split hero with the
 * whole gown in view; one statement; the house and what it makes; the shapes
 * and the fabrics shown on dresses; the three colours as photographs; the fit
 * as the chart; Doha's calendar as picture tiles; the box; a close.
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
  const overlay = "absolute inset-0 bg-gradient-to-t from-green-deep/85 via-green-deep/15 to-transparent";

  const jsonLd = aboutPageJsonLd(locale, { path: `/${locale}/about`, name: d.about.seoTitle, description: d.about.seoDescription, image: "/assets/campaigns/dress-portrait-profile.webp", home: d.common.home, crumb: d.nav.ourStory });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      {/* ── 1. The hero: the whole gown in a portrait frame beside the title, never cropped to fit ── */}
      <section className="bg-ivory">
        {/* From lg the photograph column is exactly one screen tall and the whole gown is contained in it, whatever the
            screen's proportions; below lg it is a 4:5 (phones) or 5:4 (tablets) frame above the words. */}
        <div className="grid lg:grid-cols-12">
          <div className="relative order-1 aspect-[4/5] overflow-hidden bg-ivory-deep sm:aspect-[5/4] lg:order-2 lg:col-span-7 lg:aspect-auto lg:h-[min(calc(100svh-72px),960px)] lg:bg-ivory">
            <Image src="/assets/campaigns/dress-portrait-profile.webp" alt={d.about.title} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-[center_20%] lg:object-contain lg:object-[100%_50%] rtl:lg:object-[0%_50%]" />
          </div>
          <div className="order-2 flex flex-col justify-end px-5 pb-12 pt-8 sm:px-8 lg:order-1 lg:col-span-5 lg:justify-center lg:px-12 lg:py-16 xl:px-16">
            <Breadcrumbs items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.ourStory }]} />
            <p className="eyebrow mt-8">{d.about.eyebrow}</p>
            <h1 className="display-xl mt-3 text-green">{d.about.title}</h1>
            <p className="lede mt-6 max-w-md text-stone">{d.about.p1}</p>
            <Link href={href(locale, "/shop")} className="btn-primary mt-8 self-start">{d.common.discoverCollection}</Link>
          </div>
        </div>
      </section>

      {/* ── 2. One statement ── */}
      <section className="border-t border-line bg-ivory">
        <div className="container-edel flex flex-col items-center py-16 text-center md:py-24">
          <p className="eyebrow">{d.about.houseEyebrow}</p>
          <h2 className="display-lg mt-4 max-w-3xl text-green md:text-[44px] lg:text-[56px]">{d.about.statement}</h2>
          <p className="prose-edel mt-6 max-w-2xl text-stone">{d.about.p2}</p>
          <p className="prose-edel mt-4 max-w-2xl text-stone">{d.about.p3}</p>
        </div>
        {/* The facts, as a list a reader or a search engine can lift in one glance. */}
        <div className="container-edel pb-16 md:pb-24">
          <h2 className="eyebrow">{d.about.briefTitle}</h2>
          <dl className="mt-3 grid border-t border-line md:grid-cols-2 md:gap-x-10">
            {d.about.brief.map((f) => (
              <div key={f.label} className="flex gap-6 border-b border-line py-3">
                <dt className="caps-xs w-28 shrink-0 pt-0.5 text-stone">{f.label}</dt>
                <dd className="text-sm text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 3. What we make: the three collections as wide photographs with the title on the picture ── */}
      <section className="bg-ivory">
        <div className="container-edel pb-16 md:pb-24">
          <h2 className="display-md text-green">{d.about.makeTitle}</h2>
          <ul className="mt-6 grid gap-3 md:mt-8 md:grid-cols-3 md:gap-6">
            {dresses.map((c) => (
              <li key={c.id}>
                <Link href={href(locale, `/${c.slug}`)} className="group relative block aspect-[16/9] overflow-hidden bg-green-deep text-ivory md:aspect-[4/5]">
                  <Image src={bands[c.slug] ?? c.image} alt={c.name[locale]} fill sizes="(max-width: 768px) 100vw, 33vw" className="sd-clip object-cover object-[70%_50%] transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.03]" />
                  <span aria-hidden className={overlay} />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <span>
                      <span className="font-display block text-[22px] uppercase leading-tight tracking-display md:text-[24px]">{c.name[locale]}</span>
                      <span className="caps-xs mt-1 block text-ivory/70">{countLabel(counts[c.slug] ?? 0)}</span>
                    </span>
                    <ArrowRight className="mb-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 4. The shapes and the fabrics, each shown on a dress ── */}
      <section className="border-t border-line bg-ivory-deep">
        <div className="container-edel py-14 md:py-24">
          <h2 className="display-md text-green">{d.about.shapesTitle}</h2>
          <p className="mt-2 text-sm text-stone">{d.about.lengths}</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:grid-cols-4 md:gap-6">
            {d.about.shapes.map((name, i) => (
              <li key={name}>
                <div className="sd-clip relative aspect-[3/4] overflow-hidden bg-ivory">
                  <Image src={shapeImages[i % shapeImages.length]} alt={name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover object-top" />
                </div>
                <p className="mt-3 flex items-baseline gap-3"><span className="numeral text-xs text-stone">0{i + 1}</span><span className="font-serif text-[19px] text-green md:text-[21px]">{name}</span></p>
              </li>
            ))}
          </ul>
          <h2 className="display-md mt-14 text-green md:mt-20">{d.about.fabricsTitle}</h2>
          <ul className="mt-6 grid grid-cols-3 gap-3 md:mt-8 md:grid-cols-5 md:gap-6">
            {d.about.fabrics.map((name, i) => (
              <li key={name}>
                <div className="sd-clip relative aspect-square overflow-hidden bg-ivory">
                  <Image src={fabricImages[i % fabricImages.length]} alt={name} fill sizes="(max-width: 768px) 33vw, 20vw" className="object-cover transition-transform duration-[900ms] ease-[var(--ease-luxe)] hover:scale-[1.04]" />
                </div>
                <p className="mt-3 flex items-baseline gap-3"><span className="numeral text-xs text-stone">0{i + 1}</span><span className="font-serif text-[17px] text-green md:text-[21px]">{name}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 5. The three colours, each as a photograph with its swatch ── */}
      <section className="border-t border-line bg-ivory">
        <div className="container-edel py-14 md:py-24">
          <h2 className="display-md text-green">{d.about.signatureTitle}</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-3 md:mt-8 md:gap-6">
            {d.about.colours.map((c, i) => (
              <li key={c.hex}>
                <div className="sd-clip relative aspect-[4/5] overflow-hidden bg-ivory-deep">
                  <Image src={colourImages[i % colourImages.length]} alt={`${c.name} — ${c.role}`} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="mt-4 flex items-start gap-4">
                  <span aria-hidden className="mt-1 block h-10 w-10 shrink-0 border border-line" style={{ backgroundColor: c.hex }} />
                  <div className="min-w-0">
                    <p className="display-sm text-green">{c.name}</p>
                    <p className="numeral mt-0.5 text-xs text-stone" dir="ltr">{c.hex}</p>
                    <p className="mt-2 text-sm leading-relaxed text-stone">{c.role}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 6. The fit: the chart itself ── */}
      <section className="border-t border-line bg-ivory">
        <div className="container-edel grid gap-8 py-14 md:grid-cols-12 md:gap-6 md:py-24">
          <div className="md:col-span-4">
            <h2 className="display-md text-green">{d.about.philosophyTitle}</h2>
            <p className="prose-edel mt-4 text-stone">{d.about.philosophyBody}</p>
            <h3 className="eyebrow mt-8">{d.about.howTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone">{d.about.howBody}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link href={href(locale, "/size-guide")} className="link-underline caps-sm text-green">{d.common.findYourSize}</Link>
              <Link href={href(locale, "/faq")} className="link-underline caps-sm text-green">{d.about.faqLink}</Link>
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <table className="w-full border-y border-line text-start">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="caps-xs py-3 pe-4 text-start font-normal text-stone">{d.sizeGuide.sizeHeader}</th>
                  {[d.sizeGuide.bust, d.sizeGuide.waist, d.sizeGuide.hips].map((h) => (
                    <th key={h} scope="col" className="caps-xs py-3 pe-4 text-start font-normal text-stone">{h} <span className="normal-case tracking-normal">({d.sizeGuide.cm})</span></th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {SIZES.map((z) => (
                  <tr key={z}>
                    <th scope="row" className="font-display py-4 pe-4 text-start text-[26px] font-normal leading-none text-green md:text-[32px]">{z}</th>
                    <td className="py-4 pe-4 font-latin text-sm text-ink">{SIZE_CHART[z].bust}</td>
                    <td className="py-4 pe-4 font-latin text-sm text-ink">{SIZE_CHART[z].waist}</td>
                    <td className="py-4 pe-4 font-latin text-sm text-ink">{SIZE_CHART[z].hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-stone">{d.sizeGuide.note}</p>
          </div>
        </div>
      </section>

      {/* ── 7. Doha's calendar as four wide picture tiles ── */}
      <section className="bg-green text-ivory">
        <div className="container-edel py-14 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="display-md text-ivory">{d.about.calendarTitle}</h2>
              <p className="prose-edel mt-3 text-ivory/80">{d.about.calendarBody}</p>
            </div>
          </div>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 md:gap-6">
            {d.home.moments.map((m, i) => (
              <li key={m.title}>
                <Link href={href(locale, m.href)} className="group relative block aspect-[16/9] overflow-hidden bg-green-deep">
                  <Image src={momentImages[i % momentImages.length]} alt={m.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="sd-clip object-cover object-[50%_30%] transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.03]" />
                  <span aria-hidden className={overlay} />
                  <span className="numeral absolute start-4 top-4 bg-green-deep/70 px-2 py-0.5 text-xs text-ivory">0{i + 1}</span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <span className="min-w-0">
                      <span className="font-display block text-[22px] uppercase leading-tight tracking-display md:text-[26px]">{m.title}</span>
                      <span className="mt-1 block text-sm text-ivory/80">{m.body}</span>
                    </span>
                    <ArrowRight className="mb-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 8. The box ── */}
      <section className="bg-ivory">
        <div className="container-edel grid gap-8 py-14 md:grid-cols-12 md:items-center md:gap-6 md:py-24">
          <div className="sd-clip relative aspect-[4/3] overflow-hidden bg-ivory-deep md:col-span-6">
            <Image src="/assets/packaging/collection.webp" alt={d.home.packagingTitle} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="eyebrow">{d.about.boxEyebrow}</p>
            <h2 className="display-md mt-3 text-green">{d.home.packagingTitle}</h2>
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
