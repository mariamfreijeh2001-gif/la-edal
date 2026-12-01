import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Wordmark } from "@/components/brand/Logo";
import { getDictionary, href, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/about", title: d.about.seoTitle, description: d.about.seoDescription, image: "/assets/campaigns/dress-front.webp" }));

/**
 * The house, told plainly: a title, one photograph, three paragraphs in the
 * text serif, and three short entries on a hairline list. No colour blocks,
 * no numbered pillars, no monogram.
 */
export default async function AboutPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const entries = [
    { title: d.about.visionTitle, body: d.about.visionBody },
    { title: d.about.philosophyTitle, body: d.about.philosophyBody },
    { title: d.about.signatureTitle, body: d.about.signatureBody },
  ];
  return (
    <>
      <section className="container-edel pt-6 lg:pt-8">
        <Breadcrumbs items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.ourStory }]} />
        <div className="grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-6 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">{d.about.eyebrow}</p>
            <h1 className="display-xl mt-4 text-green">{d.about.title}</h1>
            <p className="lede mt-8 max-w-md">{d.about.p1}</p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-ivory-deep lg:col-span-6 lg:col-start-7">
            <Image src="/assets/campaigns/dress-portrait.webp" alt="" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-edel grid gap-10 py-16 lg:grid-cols-12 lg:gap-6 lg:py-24">
          <div className="space-y-6 lg:col-span-6 lg:col-start-2">
            <p className="prose-edel">{d.about.p2}</p>
            <p className="prose-edel">{d.about.p3}</p>
          </div>
          <div className="relative aspect-[3/4] overflow-hidden bg-ivory-deep lg:col-span-3 lg:col-start-9">
            <Image src="/assets/products/valentina/02.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 25vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-edel py-16 lg:py-24">
          <ul className="divide-y divide-line border-y border-line">
            {entries.map((e) => (
              <li key={e.title} className="grid gap-2 py-7 lg:grid-cols-12 lg:gap-6">
                <h2 className="display-sm text-green lg:col-span-4">{e.title}</h2>
                <p className="prose-edel text-stone lg:col-span-6">{e.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-16 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <Wordmark className="h-4 w-auto text-green" />
            <div className="flex flex-wrap gap-4">
              <Link href={href(locale, "/shop")} className="btn-primary">{d.common.discoverCollection}</Link>
              <Link href={href(locale, "/experience")} className="btn-outline">{d.common.discoverExperience}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
