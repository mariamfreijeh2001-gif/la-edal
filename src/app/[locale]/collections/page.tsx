import Image from "next/image";
import { CollectionPicture } from "@/components/editorial/CollectionPicture";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowRight } from "@/components/icons";
import { getProvider } from "@/services/data/provider";
import { getDictionary, href, fmt, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/collections", title: d.collectionsPage.seoTitle, description: d.collectionsPage.seoDescription, image: "/assets/campaigns/banner-collections.webp" }));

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

/**
 * The collections, as an index: the three collections as wide photographs
 * with the title, the count and a line, then new arrivals and the packaging.
 * Stacked on phones, three across from md.
 */
export default async function CollectionsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const provider = await getProvider();
  const [categories, products] = await Promise.all([provider.listCategories(), provider.listProducts()]);
  const counts: Record<string, number> = {};
  for (const p of products) counts[p.categorySlug] = (counts[p.categorySlug] ?? 0) + 1;
  const countLabel = (n: number) => (n === 1 ? d.shop.result : n === 2 ? d.shop.resultsTwo : n <= 10 ? fmt(d.shop.resultsFew, { count: n }) : fmt(d.shop.results, { count: n }));
  const copy: Record<string, string> = { "evening-dresses": d.home.eveningBody, "occasion-dresses": d.home.occasionBody, "everyday-elegance": d.home.everydayBody };
  const dresses = categories.filter((c) => c.kind === "dresses");
  const more = [
    { title: d.collectionsPage.newTitle, body: d.collectionsPage.newBody, to: "/new-arrivals", image: "/assets/campaigns/dress-back.webp" },
    { title: d.collectionsPage.boxTitle, body: d.collectionsPage.boxBody, to: "/experience", image: "/assets/packaging/collection.webp" },
  ];
  return (
    <>
      <section className="bg-ivory">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-ivory-deep md:aspect-auto md:h-[clamp(300px,42vh,480px)]">
          <Image src="/assets/campaigns/banner-collections.webp" alt="" fill priority sizes="100vw" className="object-cover object-[50%_12%]" />
        </div>
        <div className="container-edel border-b border-line pb-8 pt-6 md:pb-10 md:pt-8">
          <div className="max-md:hidden"><Breadcrumbs items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.collections }]} /></div>
          <div className="md:mt-6 md:flex md:items-end md:justify-between md:gap-10">
            <div>
              <p className="eyebrow">{d.collectionsPage.eyebrow}</p>
              <h1 className="display-lg mt-2 text-green">{d.collectionsPage.title}</h1>
            </div>
            <p className="prose-edel mt-3 max-w-md text-stone md:mt-0">{d.collectionsPage.body}</p>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="container-edel py-10 md:py-16">
          <ul className="grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
            {dresses.map((c, i) => {
              return (
                <li key={c.id}>
                  <Link href={href(locale, `/${c.slug}`)} className="group block">
                    <div className="sd-clip relative aspect-[16/9] overflow-hidden bg-ivory-deep md:aspect-[4/5]">
                      <CollectionPicture portrait={portraits[c.slug] ?? c.image} landscape={bands[c.slug] ?? c.image} alt={c.name[locale]} priority={i === 0} className="transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.03]" />
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <h2 className="display-sm text-green">{c.name[locale]}</h2>
                      <span className="caps-xs shrink-0 text-stone">{countLabel(counts[c.slug] ?? 0)}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone">{copy[c.slug] ?? c.description[locale]}</p>
                    <span className="caps-xs mt-4 inline-flex items-center gap-2 text-green transition-colors group-hover:text-bordeaux">
                      {d.common.viewAll}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-ivory">
        <div className="container-edel py-10 md:py-16">
          <ul className="grid gap-6 sm:grid-cols-2 md:gap-8">
            {more.map((m) => (
              <li key={m.to}>
                <Link href={href(locale, m.to)} className="group flex items-center gap-5 border border-line p-3 transition-colors hover:border-green/40 md:p-4">
                  <span className="relative h-24 w-20 shrink-0 overflow-hidden bg-ivory-deep md:h-32 md:w-28">
                    <Image src={m.image} alt="" fill sizes="112px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="display-sm block text-green">{m.title}</span>
                    <span className="mt-1 block text-sm text-stone">{m.body}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-green transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
