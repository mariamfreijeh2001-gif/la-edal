import Link from "next/link";
import { getImageProps } from "next/image";
import { getDictionary, href } from "@/lib/i18n";
import type { HomepageBanner, Locale } from "@/lib/types";

/**
 * Full-bleed campaign hero. The landscape and portrait images are served
 * through the Next image optimiser via <picture>, so phones download the
 * portrait crop only. Text and image motion are CSS keyframes (no JS).
 */
export function Hero({ banner, locale }: { banner: HomepageBanner; locale: Locale }) {
  const dict = getDictionary(locale);
  const { props: landscape } = getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.image });
  const portrait = banner.imagePortrait ? getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.imagePortrait }).props : null;
  const delay = (s: number) => ({ animationDelay: `${s}s` });

  return (
    <section className="relative min-h-[88svh] overflow-hidden bg-green-deep text-ivory lg:min-h-[92vh]">
      {/* React hoists these to <head>: the LCP image starts downloading before CSS and JS, per breakpoint. */}
      {portrait && <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet={portrait.srcSet} imageSizes="100vw" fetchPriority="high" />}
      <link rel="preload" as="image" media="(min-width: 768px)" imageSrcSet={landscape.srcSet} imageSizes="100vw" fetchPriority="high" />
      <div className="absolute inset-0 animate-hero-zoom motion-reduce:animate-none">
        <picture>
          {portrait && <source media="(max-width: 767px)" srcSet={portrait.srcSet} sizes="100vw" />}
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img {...landscape} className="object-cover object-[65%_center] md:object-center" />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep/85 via-green-deep/25 to-green-deep/10 md:bg-gradient-to-r md:from-green-deep/80 md:via-green-deep/30 md:to-transparent [dir=rtl]_&:md:bg-gradient-to-l" />
      </div>

      <div className="container-edel relative flex min-h-[88svh] items-end pb-16 pt-24 md:items-center md:pb-24 lg:min-h-[92vh]">
        <div className="max-w-xl">
          <p className="eyebrow animate-fade-up text-gold-soft motion-reduce:animate-none" style={delay(0.4)}>{banner.eyebrow[locale] || dict.home.heroEyebrow}</p>
          <h1 className="display-xl mt-5 animate-fade-up text-ivory motion-reduce:animate-none" style={delay(0.55)}>{banner.title[locale] || dict.home.heroTitle}</h1>
          <p className="mt-6 max-w-md animate-fade-up text-base leading-relaxed text-ivory/85 motion-reduce:animate-none sm:text-lg" style={delay(0.7)}>{banner.body[locale] || dict.home.heroBody}</p>
          <div className="mt-10 flex animate-fade-up flex-wrap gap-4 motion-reduce:animate-none" style={delay(0.85)}>
            <Link href={href(locale, banner.ctaHref || "/shop")} className="btn-gold">{banner.ctaLabel[locale] || dict.common.discoverCollection}</Link>
            <Link href={href(locale, "/new-arrivals")} className="btn-outline-light">{dict.common.exploreNew}</Link>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute bottom-6 left-1/2 hidden h-12 w-px -translate-x-1/2 animate-pulse bg-gradient-to-b from-gold/0 via-gold to-gold/0 md:block" />
    </section>
  );
}
