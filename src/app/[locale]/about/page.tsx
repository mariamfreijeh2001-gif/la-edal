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
      <section className="relative overflow-hidden bg-green-deep text-ivory">
        <div className="sd-photo absolute inset-0">
          <Image src="/assets/campaigns/dress-profile.webp" alt="" fill priority sizes="100vw" className="object-cover object-[center_25%]" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-deep/85 via-green-deep/25 to-green-deep/10" aria-hidden />
        <div className="container-edel relative flex min-h-[70svh] flex-col justify-end pb-12 pt-28 md:min-h-[78vh] lg:pb-16">
          <Breadcrumbs light items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.ourStory }]} />
          <div className="mt-8 max-w-2xl">
            <p className="eyebrow text-ivory/65">{d.about.eyebrow}</p>
            <h1 className="display-xl mt-4 text-ivory">{d.about.title}</h1>
            <p className="lede mt-6 max-w-md text-ivory/85">{d.about.p1}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-edel grid gap-10 py-16 lg:grid-cols-12 lg:gap-6 lg:py-24">
          <div className="space-y-6 lg:col-span-6 lg:col-start-2">
            <p className="prose-edel">{d.about.p2}</p>
            <p className="prose-edel">{d.about.p3}</p>
          </div>
          <div className="sd-clip relative aspect-[3/4] overflow-hidden bg-ivory-deep lg:col-span-3 lg:col-start-9">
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
