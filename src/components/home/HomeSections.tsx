import Link from "next/link";
import Image from "next/image";
import { Reveal, ImageReveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Monogram } from "@/components/brand/Logo";
import { ProductCard } from "@/components/product/ProductCard";
import { getDictionary, href } from "@/lib/i18n";
import type { Category, Locale, Product } from "@/lib/types";
import { PackagingReveal } from "./PackagingReveal";

export function BrandIntro({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-ivory">
      <div className="container-edel py-20 text-center lg:py-28">
        <Reveal className="mx-auto max-w-2xl">
          <p className="eyebrow">{d.home.introEyebrow}</p>
          <h2 className="display-lg mt-5 text-green">{d.home.introTitle}</h2>
          <div className="gold-rule mx-auto mt-7" />
          <p className="lede mt-7">{d.home.introP1}</p>
          <p className="lede mt-4">{d.home.introP2}</p>
          <Link href={href(locale, "/about")} className="btn-outline mt-10">{d.common.discoverStory}</Link>
        </Reveal>
      </div>
    </section>
  );
}

const collectionImages: Record<string, string> = {
  "evening-dresses": "/campaign/campaign-gold.webp",
  "occasion-dresses": "/campaign/campaign-rose.webp",
  "everyday-elegance": "/products/sofia/01.webp",
};

export function ShopByCollection({ locale, categories }: { locale: Locale; categories: Category[] }) {
  const d = getDictionary(locale);
  const copy: Record<string, { title: string; body: string; cta: string }> = {
    "evening-dresses": { title: d.home.eveningTitle, body: d.home.eveningBody, cta: d.common.shopEvening },
    "occasion-dresses": { title: d.home.occasionTitle, body: d.home.occasionBody, cta: d.common.shopOccasion },
    "everyday-elegance": { title: d.home.everydayTitle, body: d.home.everydayBody, cta: d.common.exploreCollection },
  };
  return (
    <section className="bg-ivory-deep/60">
      <div className="container-edel py-16 lg:py-24">
        <Reveal className="mb-10 text-center lg:mb-14"><p className="eyebrow">{d.home.collectionsEyebrow}</p></Reveal>
        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {categories.map((c, i) => {
            const text = copy[c.slug] ?? { title: c.name[locale], body: c.description[locale], cta: d.common.exploreCollection };
            return (
              <Reveal key={c.id} delay={i * 0.12} as="div">
                <Link href={href(locale, `/${c.slug}`)} className="group block">
                  <ImageReveal className="relative aspect-[3/4] overflow-hidden bg-ivory-deep">
                    <Image src={collectionImages[c.slug] ?? c.image} alt={text.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-[center_15%] transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-green-deep/70 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 text-ivory">
                      <h3 className="font-display text-2xl">{text.title}</h3>
                    </div>
                  </ImageReveal>
                  <p className="mt-5 text-sm leading-relaxed text-stone">{text.body}</p>
                  <span className="link-underline mt-4 inline-block text-[11px] uppercase tracking-[0.2em] text-green [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm">{text.cta}</span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function NewArrivals({ locale, products }: { locale: Locale; products: Product[] }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-ivory">
      <div className="container-edel py-20 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{d.home.newEyebrow}</p>
          <h2 className="display-lg mt-5 text-green">{d.home.newTitle}</h2>
          <p className="lede mt-5">{d.home.newBody}</p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} priority={i < 2} />)}
        </div>
        <Reveal className="mt-14 text-center"><Link href={href(locale, "/shop")} className="btn-primary">{d.common.viewAll}</Link></Reveal>
      </div>
    </section>
  );
}

export function Campaign({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="grid bg-green text-ivory lg:min-h-[80vh] lg:grid-cols-2">
      <Parallax className="relative order-1 min-h-[60vh] overflow-hidden lg:order-2 lg:min-h-0" amount={50}>
        <Image src="/campaign/detail-bordeaux.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="scale-110 object-cover" />
      </Parallax>
      <div className="order-2 flex items-center lg:order-1">
        <Reveal className="px-6 py-20 sm:px-12 lg:px-20 xl:px-28">
          <Monogram className="h-10 w-10 text-gold" />
          <h2 className="display-lg mt-8 text-ivory">{d.home.campaignTitle}</h2>
          <div className="gold-rule mt-7" />
          <p className="mt-7 max-w-md text-base leading-relaxed text-ivory/80 sm:text-lg">{d.home.campaignBody}</p>
          <Link href={href(locale, "/shop")} className="btn-gold mt-10">{d.common.findYourDress}</Link>
        </Reveal>
      </div>
    </section>
  );
}

export function SignaturePackaging({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="texture-linen bg-green-deep text-ivory">
      <div className="container-edel py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">{d.home.packagingEyebrow}</p>
            <h2 className="display-lg mt-5 text-ivory">{d.home.packagingTitle}</h2>
            <div className="gold-rule mt-7" />
            <p className="mt-7 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">{d.home.packagingP1}</p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">{d.home.packagingP2}</p>
            <Link href={href(locale, "/experience")} className="btn-gold mt-10">{d.common.discoverExperience}</Link>
            <p className="mt-6 text-xs text-ivory/50">{d.home.packagingNote}</p>
          </Reveal>
          <Reveal delay={0.15} className="lg:px-6">
            <PackagingReveal />
          </Reveal>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {[["/packaging/collection.webp", "The LA EDEL packaging collection"], ["/packaging/reveal.webp", "The dress box opened: Bordeaux tissue, gold seal and thank-you card"], ["/packaging/paper-details.webp", "Monogram tissue, envelope, thank-you card, hang tag and velvet ribbon"]].map(([src, alt], i) => (
            <ImageReveal key={src} delay={i * 0.1} className={`relative aspect-[3/2] overflow-hidden ${i === 2 ? "col-span-2 md:col-span-1" : ""}`}>
              <Image src={src} alt={alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" />
            </ImageReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Philosophy({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-ivory">
      <div className="container-edel py-24 text-center lg:py-32">
        <Reveal className="mx-auto max-w-3xl">
          <div className="mx-auto h-10 w-px bg-gold" />
          <h2 className="display-lg mt-8 text-green">{d.home.philosophyTitle}</h2>
          <p className="lede mt-7 text-ink/80">{d.home.philosophyBody}</p>
          <div className="mx-auto mt-8 h-10 w-px bg-gold" />
        </Reveal>
      </div>
    </section>
  );
}
