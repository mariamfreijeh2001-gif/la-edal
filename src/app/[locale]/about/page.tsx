import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Wordmark } from "@/components/brand/Logo";
import { ArrowRight } from "@/components/icons";
import { getProvider } from "@/services/data/provider";
import { getDictionary, href, fmt, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/about", title: d.about.seoTitle, description: d.about.seoDescription, image: "/assets/campaigns/dress-front.webp" }));

/**
 * The house, told in chapters: a photograph and a title; one statement; the
 * house (a photograph, two paragraphs, what it makes); the shapes and the
 * fabrics as a specimen; the three colours as swatches; the fit; Doha's
 * calendar; the box; a close. Every chapter has a phone layout of its own.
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

  // The hero photograph, art-directed: the profile for wide screens, the portrait for phones.
  const wide = getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: "/assets/campaigns/dress-profile.webp" }).props;
  const tall = getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: "/assets/campaigns/dress-portrait-profile.webp" }).props;

  return (
    <>
      {/* ── 1. A photograph and a title ── */}
      <section className="relative overflow-hidden bg-green-deep text-ivory">
        <div className="sd-photo absolute inset-0">
          <picture>
            <source media="(max-width: 767px)" srcSet={tall.srcSet} sizes="100vw" />
            <img src={wide.src} srcSet={wide.srcSet} sizes="100vw" alt="" decoding="sync" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[center_25%] max-md:object-[center_20%]" />
          </picture>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-deep/85 via-green-deep/25 to-green-deep/10" aria-hidden />
        <div className="container-edel relative flex min-h-[72svh] flex-col justify-end pb-10 pt-28 md:min-h-[78vh] md:pb-16">
          <Breadcrumbs light items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.ourStory }]} />
          <div className="mt-8 max-w-2xl">
            <p className="eyebrow text-ivory/65">{d.about.eyebrow}</p>
            <h1 className="display-xl mt-4 text-ivory">{d.about.title}</h1>
          </div>
        </div>
      </section>

      {/* ── 2. One statement ── */}
      <section className="bg-ivory">
        <div className="container-edel flex flex-col items-center py-16 text-center md:py-24 lg:py-28">
          <p className="eyebrow">{d.about.houseEyebrow}</p>
          <h2 className="display-lg mt-4 max-w-3xl text-green md:text-[44px] lg:text-[56px]">{d.about.statement}</h2>
          <p className="lede mt-6 max-w-xl text-stone">{d.about.p1}</p>
        </div>
      </section>

      {/* ── 3. The house: a photograph, two paragraphs, what it makes ── */}
      <section className="border-t border-line bg-ivory">
        <div className="container-edel grid gap-10 py-14 md:py-24 lg:grid-cols-12 lg:gap-6">
          <div className="sd-clip relative aspect-[4/5] overflow-hidden bg-ivory-deep lg:col-span-5">
            <Image src="/assets/campaigns/dress-front.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover object-top" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
            <p className="prose-edel">{d.about.p2}</p>
            <p className="prose-edel mt-5">{d.about.p3}</p>
            <h3 className="eyebrow mt-10">{d.about.makeTitle}</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {dresses.map((c) => (
                <li key={c.id}>
                  <Link href={href(locale, `/${c.slug}`)} className="group flex items-center gap-4 py-4">
                    <span className="display-sm flex-1 text-green">{c.name[locale]}</span>
                    <span className="caps-xs text-stone">{countLabel(counts[c.slug] ?? 0)}</span>
                    <ArrowRight className="h-4 w-4 text-green transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 4. The shapes and the fabrics, as a specimen ── */}
      <section className="border-t border-line bg-ivory-deep">
        <div className="container-edel grid gap-12 py-14 md:grid-cols-2 md:gap-10 md:py-24 lg:gap-16">
          {[
            { title: d.about.shapesTitle, items: d.about.shapes, note: d.about.lengths },
            { title: d.about.fabricsTitle, items: d.about.fabrics },
          ].map((col) => (
            <div key={col.title}>
              <h2 className="display-md text-green">{col.title}</h2>
              <ol className="mt-6 divide-y divide-line border-y border-line">
                {col.items.map((it, i) => (
                  <li key={it} className="flex items-baseline gap-5 py-4 md:py-5">
                    <span className="numeral w-8 shrink-0 text-sm text-stone">0{i + 1}</span>
                    <span className="font-serif text-[20px] text-green md:text-[22px]">{it}</span>
                  </li>
                ))}
              </ol>
              {col.note && <p className="mt-4 text-sm text-stone">{col.note}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. The three colours ── */}
      <section className="border-t border-line bg-ivory">
        <div className="container-edel py-14 md:py-24">
          <h2 className="display-md text-green">{d.about.signatureTitle}</h2>
          <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
            {d.about.colours.map((c) => (
              <li key={c.hex} className="flex items-center gap-5 md:block">
                <span aria-hidden className="h-20 w-20 shrink-0 border border-line md:aspect-[4/3] md:h-auto md:w-full" style={{ backgroundColor: c.hex }} />
                <span className="md:mt-4 md:block">
                  <span className="display-sm block text-green">{c.name}</span>
                  <span className="numeral mt-1 block text-xs text-stone" dir="ltr">{c.hex}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-stone">{c.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 6. The fit ── */}
      <section className="border-t border-line bg-ivory">
        <div className="container-edel grid gap-8 py-14 md:grid-cols-12 md:gap-6 md:py-24">
          <div className="md:col-span-4">
            <h2 className="display-md text-green">{d.about.philosophyTitle}</h2>
            <p className="prose-edel mt-4 text-stone">{d.about.philosophyBody}</p>
            <Link href={href(locale, "/size-guide")} className="link-underline caps-sm mt-6 inline-block text-green">{d.common.findYourSize}</Link>
          </div>
          <ul className="grid grid-cols-3 divide-x divide-line border-y border-line md:col-span-7 md:col-start-6 rtl:divide-x-reverse">
            {["S", "M", "L"].map((z) => (
              <li key={z} className="flex flex-col items-center py-8 md:py-12">
                <span className="font-display text-[48px] leading-none text-green md:text-[72px]">{z}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-stone md:col-span-7 md:col-start-6">{d.about.fitMeasured}</p>
        </div>
      </section>

      {/* ── 7. Doha's calendar ── */}
      <section className="bg-green text-ivory">
        <div className="container-edel grid gap-8 py-14 md:grid-cols-12 md:gap-6 md:py-24">
          <div className="md:col-span-4">
            <h2 className="display-md text-ivory">{d.about.calendarTitle}</h2>
            <p className="prose-edel mt-4 text-ivory/80">{d.about.calendarBody}</p>
          </div>
          <ul className="divide-y divide-ivory/15 border-y border-ivory/15 md:col-span-7 md:col-start-6">
            {d.home.moments.map((m, i) => (
              <li key={m.title}>
                <Link href={href(locale, m.href)} className="group flex items-center gap-4 py-5">
                  <span className="numeral w-8 shrink-0 text-sm text-ivory/60">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="display-sm block text-ivory">{m.title}</span>
                    <span className="mt-1 block text-sm text-ivory/70">{m.body}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-ivory transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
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
