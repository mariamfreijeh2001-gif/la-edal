import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal, ImageReveal } from "@/components/motion/Reveal";
import { Monogram } from "@/components/brand/Logo";
import { PackagingExperience } from "@/components/three/PackagingExperience";
import { getDictionary, href, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/experience", title: d.experience.seoTitle, description: d.experience.seoDescription, image: "/assets/packaging/collection.webp" }));

export default async function ExperiencePage({ params }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const pieces = [
    { img: "/assets/packaging/reveal.webp", title: d.experience.pBox, body: d.experience.pBoxBody, span: "md:col-span-2" },
    { img: "/assets/packaging/bags.webp", title: d.experience.pBag, body: d.experience.pBagBody },
    { img: "/assets/packaging/paper-details.webp", title: d.experience.pTissue, body: d.experience.pTissueBody },
    { img: "/assets/packaging/wax-seals.webp", title: d.experience.pCard, body: d.experience.pCardBody },
    { img: "/assets/packaging/garment-bag.webp", title: d.experience.pGarment, body: d.experience.pGarmentBody },
  ];
  const elements = [d.experience.e1, d.experience.e2, d.experience.e3, d.experience.e4, d.experience.e5, d.experience.e6];
  return (
    <>
      <section className="texture-linen bg-green-deep text-ivory">
        <div className="container-edel py-16 lg:py-24">
          <Breadcrumbs light items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.experience }]} />
          <div className="mt-12 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <p className="eyebrow text-gold-soft">{d.experience.eyebrow}</p>
              <h1 className="display-xl mt-5 text-ivory">{d.experience.title}</h1>
              <p className="mt-8 font-display text-xl leading-snug text-gold-soft">{d.experience.intro}</p>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/80">{d.experience.body}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <ImageReveal className="gold-frame relative aspect-[4/3] overflow-hidden bg-green">
                <Image src="/assets/packaging/collection.webp" alt={d.experience.pieces} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </ImageReveal>
            </Reveal>
          </div>
        </div>
      </section>

      <PackagingExperience showExperienceLink={false} title={d.experience.stageTitle} />

      <section className="container-edel py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-20">
          <Reveal>
            <Monogram className="h-12 w-12 text-gold" />
            <h2 className="display-md mt-6 text-green">{d.experience.elements}</h2>
          </Reveal>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {elements.map((e, i) => (
              <Reveal key={i} as="li" delay={i * 0.05} className="flex gap-5 border-t border-line py-6">
                <span className="font-latin text-xs text-gold">0{i + 1}</span>
                <p className="text-sm leading-relaxed text-ink/80">{e}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ivory-deep/60">
        <div className="container-edel py-20 lg:py-28">
          <Reveal className="mb-12 text-center"><p className="eyebrow">{d.experience.pieces}</p></Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {pieces.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className={`${p.span ?? ""} group`}>
                <ImageReveal className="relative aspect-[3/2] overflow-hidden">
                  <Image src={p.img} alt={p.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.03]" />
                </ImageReveal>
                <h3 className="mt-5 font-display text-lg text-green">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{p.body}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-12 text-center text-xs text-stone">{d.experience.note}</p>
          <div className="mt-10 text-center"><Link href={href(locale, "/shop")} className="btn-primary">{d.common.discoverCollection}</Link></div>
        </div>
      </section>
    </>
  );
}
