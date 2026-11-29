import Link from "next/link";
import { getImageProps } from "next/image";
import { getDictionary, href } from "@/lib/i18n";
import { Monogram } from "@/components/brand/Logo";
import type { HomepageBanner, Locale } from "@/lib/types";

/**
 * Full-bleed campaign hero. Landscape and portrait crops are both served
 * through the Next image optimiser via <picture> and preloaded per
 * breakpoint. The headline rises word by word (CSS only); a hairline gold
 * frame and a vertical location mark give it the feel of a printed campaign.
 */
export function Hero({ banner, locale }: { banner: HomepageBanner; locale: Locale }) {
  const dict = getDictionary(locale);
  const { props: landscape } = getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.image });
  const portrait = banner.imagePortrait ? getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.imagePortrait }).props : null;
  const title = banner.title[locale] || dict.home.heroTitle;
  const words = title.split(" ");
  const delay = (s: number) => ({ animationDelay: `${s}s` });

  return (
    <section className="relative min-h-[92svh] overflow-hidden bg-green-deep text-ivory lg:min-h-[94vh]">
      {portrait && <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet={portrait.srcSet} imageSizes="100vw" fetchPriority="high" />}
      <link rel="preload" as="image" media="(min-width: 768px)" imageSrcSet={landscape.srcSet} imageSizes="100vw" fetchPriority="high" />
      <div className="absolute inset-0 animate-hero-zoom motion-reduce:animate-none">
        <picture>
          {portrait && <source media="(max-width: 767px)" srcSet={portrait.srcSet} sizes="100vw" />}
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img {...landscape} className="object-cover object-[65%_center] md:object-center" />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep/90 via-green-deep/30 to-green-deep/10 md:bg-gradient-to-r md:from-green-deep/85 md:via-green-deep/35 md:to-transparent [dir=rtl]_&:md:bg-gradient-to-l" />
      </div>
      <div className="hero-frame hidden md:block" aria-hidden />

      {/* vertical location mark */}
      <div className="absolute end-10 top-1/2 hidden -translate-y-1/2 items-center gap-4 lg:flex" aria-hidden>
        <span className="h-16 w-px bg-gold/60" />
        <span className="font-body text-[10px] uppercase tracking-[0.35em] text-gold-soft [writing-mode:vertical-rl] [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.home.heroLocation}</span>
        <span className="h-16 w-px bg-gold/60" />
      </div>

      <div className="container-edel relative flex min-h-[92svh] items-end pb-20 pt-28 md:items-center md:pb-24 lg:min-h-[94vh]">
        <div className="max-w-2xl">
          <p className="flex animate-fade-up items-center gap-4 motion-reduce:animate-none" style={delay(0.3)}>
            <Monogram className="h-7 w-7 text-gold" />
            <span className="eyebrow text-gold-soft">{banner.eyebrow[locale] || dict.home.heroEyebrow}</span>
          </p>
          <h1 className="display-xl mt-7 text-ivory xl:text-[5.25rem]">
            {words.map((w, i) => (
              <span key={i} className="word-rise me-[0.28em] last:me-0">
                <span style={delay(0.45 + i * 0.09)}>{w}</span>
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-md animate-fade-up text-base leading-relaxed text-ivory/85 motion-reduce:animate-none sm:text-lg" style={delay(0.95)}>{banner.body[locale] || dict.home.heroBody}</p>
          <div className="mt-10 flex animate-fade-up flex-wrap gap-4 motion-reduce:animate-none" style={delay(1.1)}>
            <Link href={href(locale, banner.ctaHref || "/shop")} className="btn-gold">{banner.ctaLabel[locale] || dict.common.discoverCollection}</Link>
            <Link href={href(locale, "/new-arrivals")} className="btn-outline-light">{dict.common.exploreNew}</Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex [dir=rtl]_&:translate-x-1/2" aria-hidden>
        <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/60">{dict.home.scroll}</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-gold/0" />
      </div>
    </section>
  );
}
