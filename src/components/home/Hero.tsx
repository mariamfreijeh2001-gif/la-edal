import Link from "next/link";
import { getImageProps } from "next/image";
import { getDictionary, href } from "@/lib/i18n";
import { Monogram } from "@/components/brand/Logo";
import type { HomepageBanner, Locale } from "@/lib/types";
import { HeroDepth } from "./HeroDepth";

/**
 * Campaign hero as a 3D diorama: photograph, atmospheric light, gold frame,
 * floating monogram seal and headline live on separate depth planes that
 * respond to the cursor (see HeroDepth). Images are served through the Next
 * optimiser via <picture> and preloaded per breakpoint; the headline rises
 * word by word with CSS only.
 */
export function Hero({ banner, locale }: { banner: HomepageBanner; locale: Locale }) {
  const dict = getDictionary(locale);
  const { props: landscape } = getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.image });
  const portrait = banner.imagePortrait ? getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.imagePortrait }).props : null;
  const title = banner.title[locale] || dict.home.heroTitle;
  const words = title.split(" ");
  const delay = (s: number) => ({ animationDelay: `${s}s` });

  return (
    <HeroDepth className="hero-3d relative min-h-[92svh] overflow-hidden bg-green-deep text-ivory lg:min-h-[94vh]">
      {portrait && <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet={portrait.srcSet} imageSizes="100vw" fetchPriority="high" />}
      <link rel="preload" as="image" media="(min-width: 768px)" imageSrcSet={landscape.srcSet} imageSizes="100vw" fetchPriority="high" />

      {/* Plane 0 — photograph (tilts and drifts the least) */}
      <div className="hero-plane hero-plane-photo absolute inset-0 animate-hero-zoom motion-reduce:animate-none">
        <picture>
          {portrait && <source media="(max-width: 767px)" srcSet={portrait.srcSet} sizes="100vw" />}
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img {...landscape} className="object-cover object-[65%_center] md:object-center" />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep/90 via-green-deep/30 to-green-deep/10 md:bg-gradient-to-r md:from-green-deep/85 md:via-green-deep/35 md:to-transparent [dir=rtl]_&:md:bg-gradient-to-l" />
      </div>
      {/* Plane 1 — moving light: a warm spotlight that follows the cursor */}
      <div className="hero-light pointer-events-none absolute inset-0 hidden md:block" aria-hidden />
      {/* Plane 2 — hairline gold frame */}
      <div className="hero-plane hero-plane-frame hero-frame hidden md:block" aria-hidden />
      {/* Plane 3 — floating wax-seal monogram */}
      <div className="hero-plane hero-plane-seal pointer-events-none absolute end-[12%] top-[16%] hidden lg:block" aria-hidden>
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gold/90 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]" style={{ clipPath: "polygon(50% 0%, 63% 6%, 78% 4%, 86% 16%, 98% 24%, 96% 40%, 100% 54%, 92% 66%, 92% 82%, 78% 88%, 66% 98%, 50% 94%, 34% 98%, 22% 88%, 8% 82%, 8% 66%, 0% 54%, 4% 40%, 2% 24%, 14% 16%, 22% 4%, 37% 6%)" }}>
          <Monogram className="h-12 w-12 text-green-deep/75" />
        </div>
      </div>
      {/* vertical location mark */}
      <div className="hero-plane hero-plane-frame absolute end-10 top-1/2 hidden -translate-y-1/2 items-center gap-4 lg:flex" aria-hidden>
        <span className="h-16 w-px bg-gold/60" />
        <span className="font-body text-[10px] uppercase tracking-[0.35em] text-gold-soft [writing-mode:vertical-rl] [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.home.heroLocation}</span>
        <span className="h-16 w-px bg-gold/60" />
      </div>

      {/* Plane 4 — headline and actions (closest to the viewer) */}
      <div className="hero-plane hero-plane-text container-edel relative flex min-h-[92svh] items-end pb-20 pt-28 md:items-center md:pb-24 lg:min-h-[94vh]">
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
    </HeroDepth>
  );
}
