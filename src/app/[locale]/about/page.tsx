import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal, ImageReveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Monogram, Wordmark } from "@/components/brand/Logo";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata({ locale, path: "/about", title: locale === "ar" ? "قصّتنا — عالم من الأناقة الخالدة" : "Our Story — A World of Timeless Elegance", description: d.about.p1, image: "/campaign/campaign-rose.webp" });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  const pillars = [
    { title: d.about.visionTitle, body: d.about.visionBody, tone: "bg-green text-ivory" },
    { title: d.about.philosophyTitle, body: d.about.philosophyBody, tone: "bg-bordeaux text-ivory" },
    { title: d.about.signatureTitle, body: d.about.signatureBody, tone: "bg-ivory-deep text-green" },
  ];
  return (
    <>
      <section className="relative overflow-hidden bg-green-deep text-ivory">
        <Parallax className="absolute inset-0" amount={60}>
          <Image src="/campaign/campaign-rose.webp" alt="" fill priority sizes="100vw" className="scale-110 object-cover object-[center_20%] opacity-60" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep via-green-deep/50 to-green-deep/20" />
        <div className="container-edel relative flex min-h-[70vh] flex-col justify-end py-16 lg:py-24">
          <Breadcrumbs light items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.nav.ourStory }]} />
          <Reveal className="mt-10 max-w-3xl">
            <p className="eyebrow text-gold-soft">{d.about.eyebrow}</p>
            <h1 className="display-xl mt-5 text-ivory">{d.about.title}</h1>
          </Reveal>
        </div>
      </section>

      <section className="container-edel grid gap-12 py-20 lg:grid-cols-[1fr_1fr] lg:gap-24 lg:py-28">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Monogram className="h-14 w-14 text-gold" />
          <p className="mt-8 font-display text-2xl leading-snug text-green sm:text-3xl">{d.about.p1}</p>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6">
          <p className="lede">{d.about.p2}</p>
          <p className="lede">{d.about.p3}</p>
          <div className="gold-rule" />
          <ImageReveal className="relative aspect-[4/5] overflow-hidden">
            <Image src="/campaign/campaign-gold.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top" />
          </ImageReveal>
        </Reveal>
      </section>

      <section className="grid md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1} className={`${p.tone} flex flex-col justify-between px-8 py-14 lg:px-12 lg:py-20`}>
            <span className={`font-latin text-xs tracking-[0.3em] ${p.tone.includes("ivory-deep") ? "text-gold-deep" : "text-gold-soft"}`}>0{i + 1}</span>
            <div className="mt-12">
              <h2 className="font-display text-2xl">{p.title}</h2>
              <p className={`mt-4 text-sm leading-relaxed ${p.tone.includes("ivory-deep") ? "text-ink/75" : "text-ivory/80"}`}>{p.body}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="bg-ivory">
        <div className="container-edel py-24 text-center lg:py-32">
          <Reveal>
            <Wordmark className="mx-auto h-6 w-auto text-green" />
            <p className="mt-6 font-display text-xl text-green">{d.about.closing}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href={href(locale, "/shop")} className="btn-primary">{d.common.discoverCollection}</Link>
              <Link href={href(locale, "/experience")} className="btn-outline">{d.common.discoverExperience}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
