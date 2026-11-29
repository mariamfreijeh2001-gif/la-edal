import Link from "next/link";
import Image from "next/image";
import { Reveal, ImageReveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Monogram } from "@/components/brand/Logo";
import { ProductCard } from "@/components/product/ProductCard";
import { TruckIcon, UserIcon, CheckIcon, HeartIcon } from "@/components/icons";
import { getDictionary, href } from "@/lib/i18n";
import { formatPrice } from "@/lib/utils";
import type { Category, Locale, Product } from "@/lib/types";
import { PackagingReveal } from "./PackagingReveal";

/* ── Signature marquee: a hairline band of brand phrases ──────────────── */
export function SignatureMarquee({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const items = [...d.home.marquee, ...d.home.marquee];
  return (
    <div className="marquee overflow-hidden border-y border-gold/40 bg-ivory py-3" aria-hidden>
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {items.map((t, i) => (
              <span key={`${k}-${i}`} className={`flex items-center gap-8 px-8 text-green ${i % 2 ? "accent text-lg normal-case tracking-normal" : "font-display text-[12px] uppercase tracking-[0.3em] [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm"}`}>
                {t}<Monogram className="h-3.5 w-3.5 text-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Brand introduction with watermark and floating detail stamps ──────── */
export function BrandIntro({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="texture-marble relative overflow-hidden">
      <Monogram className="watermark -start-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 text-green" />
      <div className="container-edel relative py-24 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,2fr)_1fr]">
          <ImageReveal className="float-stamp hidden lg:block">
            <div className="arch relative mx-auto aspect-[3/4] w-44 overflow-hidden border-[6px] border-white shadow-[0_30px_60px_-30px_rgba(31,63,52,0.45)]">
              <Image src="/products/amelie/02.webp" alt="" fill sizes="176px" className="object-cover" />
            </div>
          </ImageReveal>
          <Reveal className="text-center">
            <p className="eyebrow">{d.home.introEyebrow}</p>
            <h2 className="display-lg mt-5 text-green">{d.home.introTitle}</h2>
            <div className="mx-auto mt-7 flex items-center justify-center gap-3"><span className="h-px w-10 bg-gold" /><Monogram className="h-5 w-5 text-gold" /><span className="h-px w-10 bg-gold" /></div>
            <p className="lede mx-auto mt-7 max-w-xl">{d.home.introP1}</p>
            <p className="lede mx-auto mt-4 max-w-xl">{d.home.introP2}</p>
            <Link href={href(locale, "/about")} className="btn-outline mt-10">{d.common.discoverStory}</Link>
          </Reveal>
          <ImageReveal delay={0.15} className="float-stamp hidden lg:block [animation-delay:-3s]">
            <div className="arch relative mx-auto aspect-[3/4] w-44 translate-y-10 overflow-hidden border-[6px] border-white shadow-[0_30px_60px_-30px_rgba(31,63,52,0.45)]">
              <Image src="/products/valentina/02.webp" alt="" fill sizes="176px" className="object-cover" />
            </div>
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}

const collectionImages: Record<string, string> = {
  "evening-dresses": "/campaign/campaign-gold.webp",
  "occasion-dresses": "/campaign/campaign-rose.webp",
  "everyday-elegance": "/products/sofia/01.webp",
};

/* ── Shop by collection: numbered editorial cards on deep green ─────────── */
export function ShopByCollection({ locale, categories }: { locale: Locale; categories: Category[] }) {
  const d = getDictionary(locale);
  const copy: Record<string, { title: string; body: string; cta: string }> = {
    "evening-dresses": { title: d.home.eveningTitle, body: d.home.eveningBody, cta: d.common.shopEvening },
    "occasion-dresses": { title: d.home.occasionTitle, body: d.home.occasionBody, cta: d.common.shopOccasion },
    "everyday-elegance": { title: d.home.everydayTitle, body: d.home.everydayBody, cta: d.common.exploreCollection },
  };
  return (
    <section className="texture-linen bg-green text-ivory">
      <div className="container-edel py-20 lg:py-28">
        <Reveal className="mb-12 flex flex-col items-center text-center lg:mb-16">
          <p className="eyebrow text-gold-soft">{d.home.collectionsEyebrow}</p>
          <h2 className="display-md mt-4 text-ivory">{d.nav.dresses}</h2>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
          {categories.map((c, i) => {
            const text = copy[c.slug] ?? { title: c.name[locale], body: c.description[locale], cta: d.common.exploreCollection };
            return (
              <Reveal key={c.id} delay={i * 0.12} as="div" className={i === 1 ? "md:-mt-10" : i === 2 ? "md:mt-10" : ""}>
                <Link href={href(locale, `/${c.slug}`)} className="group block">
                  <ImageReveal className="arch relative aspect-[4/5] overflow-hidden bg-green-deep">
                    <Image src={collectionImages[c.slug] ?? c.image} alt={text.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-[center_15%] transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-[1.05]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-green-deep/80 via-green-deep/10 to-transparent" />
                    <span className="numeral absolute start-1/2 top-8 -translate-x-1/2 text-xl text-gold-soft">{["I", "II", "III"][i]}</span>
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <h3 className="gold-line-draw inline-block font-display text-2xl text-ivory">{text.title}</h3>
                    </div>
                  </ImageReveal>
                  <p className="mt-6 text-sm leading-relaxed text-ivory/75">{text.body}</p>
                  <span className="link-underline mt-4 inline-block text-[11px] uppercase tracking-[0.2em] text-gold-soft [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm">{text.cta}</span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Dress for the moment: occasion-led navigation for the Doha calendar ── */
const momentImages = ["/products/florence/01.webp", "/products/elodie/01.webp", "/products/valentina/01.webp", "/products/camille/01.webp"];
export function DressForTheMoment({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-travertine/40">
      <div className="container-edel py-20 lg:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="accent text-xl text-gold-ink">{d.home.momentsEyebrow}</p>
            <h2 className="display-lg mt-3 text-green">{d.home.momentsTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}><p className="lede max-w-lg lg:ms-auto">{d.home.momentsBody}</p></Reveal>
        </div>
        <ul className="mt-12 flex snap-x gap-5 overflow-x-auto pb-4 no-scrollbar lg:grid lg:grid-cols-4 lg:gap-6">
          {d.home.moments.map((m, i) => (
            <Reveal key={m.title} as="li" delay={i * 0.08} className="w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto">
              <Link href={href(locale, m.href)} className="group block">
                <div className="arch-sm relative aspect-[3/4] overflow-hidden bg-ivory-deep">
                  <Image src={momentImages[i]} alt={m.title} fill sizes="(max-width: 1024px) 72vw, 25vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.05]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-deep/75 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                    <p className="numeral text-lg text-gold-soft">{["I", "II", "III", "IV"][i]}</p>
                    <h3 className="mt-2 font-display text-xl">{m.title}</h3>
                    <p className="mt-1 text-xs text-ivory/80">{m.body}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── New arrivals: editorial grid with one signature piece ─────────────── */
export function NewArrivals({ locale, products }: { locale: Locale; products: Product[] }) {
  const d = getDictionary(locale);
  const [featured, ...rest] = products;
  return (
    <section className="bg-ivory-deep/50">
      <div className="container-edel py-20 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{d.home.newEyebrow}</p>
          <h2 className="display-lg mt-5 text-green">{d.home.newTitle}</h2>
          <p className="lede mt-5">{d.home.newBody}</p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {featured && (
            <Reveal className="group col-span-2 lg:row-span-2">
              <Link href={href(locale, `/products/${featured.slug}`)} className="block lg:h-full">
                <ImageReveal className="gold-frame relative aspect-[4/5] overflow-hidden bg-ivory-deep lg:aspect-auto lg:h-full lg:min-h-[640px]">
                  <Image src={featured.images[0]?.url ?? ""} alt={featured.images[0]?.alt[locale] ?? ""} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-green-deep/90 via-green-deep/55 to-transparent p-8 pt-28 text-ivory">
                    <p className="eyebrow text-gold-soft">{d.home.featuredLabel}</p>
                    <h3 className="mt-2 font-display text-3xl">{featured.name[locale]}</h3>
                    <p className="mt-1 text-sm text-ivory/80">{featured.color.name[locale]} · <span className="font-latin">{formatPrice(featured.price, locale)}</span></p>
                  </div>
                </ImageReveal>
              </Link>
            </Reveal>
          )}
          {rest.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        <Reveal className="mt-14 text-center"><Link href={href(locale, "/shop")} className="btn-primary">{d.common.viewAll}</Link></Reveal>
      </div>
    </section>
  );
}

/* ── Campaign split with parallax ──────────────────────────────────────── */
export function Campaign({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="grid bg-green text-ivory lg:min-h-[85vh] lg:grid-cols-2">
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

/* ── The details: a slow reel of close-ups ─────────────────────────────── */
const detailImages = ["/products/elodie/02.webp", "/products/aurora/03.webp", "/products/rosalie/02.webp", "/products/victoria/02.webp", "/products/amelie/03.webp", "/products/margot/02.webp"];
export function DetailsReel({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const items = d.home.details.map((t, i) => ({ t, img: detailImages[i % detailImages.length] }));
  return (
    <section className="overflow-hidden bg-ivory">
      <div className="container-edel pt-20 lg:pt-28">
        <Reveal className="max-w-xl">
          <p className="accent text-xl text-gold-ink">{d.home.detailsEyebrow}</p>
          <h2 className="display-lg mt-3 text-green">{d.home.detailsTitle}</h2>
          <p className="lede mt-4">{d.home.detailsBody}</p>
        </Reveal>
      </div>
      <div className="marquee mt-12 pb-20 lg:pb-28" aria-hidden>
        <div className="marquee-track [animation-duration:70s]">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 gap-5 pe-5">
              {items.map((it, i) => (
                <figure key={`${k}-${i}`} className={`relative w-[260px] shrink-0 overflow-hidden ${i % 2 ? "mt-10 aspect-[3/4]" : "aspect-[4/5]"}`}>
                  <Image src={it.img} alt="" fill sizes="260px" className="object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-green-deep/70 to-transparent p-4 font-display text-sm text-ivory">{it.t}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Signature packaging ───────────────────────────────────────────────── */
export function SignaturePackaging({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="texture-linen bg-green-deep text-ivory">
      <div className="container-edel py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold-soft">{d.home.packagingEyebrow}</p>
            <h2 className="display-lg mt-5 text-ivory">{d.home.packagingTitle}</h2>
            <div className="gold-rule mt-7" />
            <p className="mt-7 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">{d.home.packagingP1}</p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">{d.home.packagingP2}</p>
            <Link href={href(locale, "/experience")} className="btn-gold mt-10">{d.common.discoverExperience}</Link>
            <p className="mt-6 text-xs text-ivory/60">{d.home.packagingNote}</p>
          </Reveal>
          <Reveal delay={0.15} className="lg:px-6"><PackagingReveal /></Reveal>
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

/* ── Services: at your service in Doha ─────────────────────────────────── */
const serviceIcons = [TruckIcon, UserIcon, HeartIcon, CheckIcon];
export function Services({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="bg-ivory">
      <div className="container-edel py-20 lg:py-24">
        <Reveal className="text-center">
          <p className="eyebrow">{d.home.servicesEyebrow}</p>
          <h2 className="display-md mt-4 text-green">{d.home.servicesTitle}</h2>
        </Reveal>
        <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {d.home.services.map((s, i) => {
            const Icon = serviceIcons[i];
            return (
              <Reveal key={s.title} as="li" delay={i * 0.08} className="bg-ivory p-8 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold"><Icon className="h-5 w-5" /></span>
                <span className="numeral mt-3 block text-sm text-gold-ink">{["I", "II", "III", "IV"][i]}</span>
                <h3 className="mt-5 font-display text-lg text-green">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{s.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Philosophy ────────────────────────────────────────────────────────── */
export function Philosophy({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className="texture-marble relative overflow-hidden">
      <Monogram className="watermark -end-32 -top-20 h-[460px] w-[460px] text-green" />
      <div className="container-edel relative py-24 text-center lg:py-32">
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
