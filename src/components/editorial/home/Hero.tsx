import Link from "next/link";
import { getImageProps } from "next/image";
import { getDictionary, href } from "@/lib/i18n";
import { Monogram } from "@/components/brand/Logo";
import type { HomepageBanner, Locale } from "@/types/index";
import { HeroDepth } from "@/components/motion/HeroDepth";
import { HeroFrames } from "@/components/editorial/home/HeroFrames";

/**
 * The gown as the protagonist: no model, the dress floats in a sunlit Italian
 * loggia and is shown "in the round" (front · profile · back) with a slow
 * cross-fade. Depth planes (light, gold frame, wax seal, headline) respond
 * to the cursor. Images go through the Next optimiser and are preloaded
 * per breakpoint; the headline rises word by word with CSS only.
 */
export function Hero({ banner, locale }: { banner: HomepageBanner; locale: Locale }) {
  const dict = getDictionary(locale);
  const views = banner.frames?.length ? banner.frames : [{ image: banner.image, label: { en: "", ar: "" } }];
  const frames = views.map((f, i) => {
    const { props } = getImageProps({ alt: "", fill: true, sizes: "100vw", priority: i === 0, src: f.image });
    const portrait = i === 0 && banner.imagePortrait ? getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.imagePortrait }).props.srcSet : undefined;
    return { src: props.src as string, srcSet: props.srcSet as string, label: f.label[locale], portraitSrcSet: portrait };
  });
  const title = banner.title[locale] || dict.home.heroTitle;
  const words = title.split(" ");
  const delay = (s: number) => ({ animationDelay: `${s}s` });

  return (
    <HeroDepth className="hero-3d relative min-h-[92svh] overflow-hidden bg-green-deep text-ivory lg:min-h-[94vh]">
      {frames[0].portraitSrcSet && <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet={frames[0].portraitSrcSet} imageSizes="100vw" fetchPriority="high" />}
      <link rel="preload" as="image" media="(min-width: 768px)" imageSrcSet={frames[0].srcSet} imageSizes="100vw" fetchPriority="high" />

      <HeroFrames frames={frames} />
      <div className="hero-light pointer-events-none absolute inset-0 hidden md:block" aria-hidden />
      <div className="hero-plane hero-plane-frame hero-frame hidden md:block" aria-hidden />
      <div className="hero-plane hero-plane-seal pointer-events-none absolute end-[10%] top-[14%] hidden lg:block" aria-hidden>
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gold/90 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]" style={{ clipPath: "polygon(50% 0%, 63% 6%, 78% 4%, 86% 16%, 98% 24%, 96% 40%, 100% 54%, 92% 66%, 92% 82%, 78% 88%, 66% 98%, 50% 94%, 34% 98%, 22% 88%, 8% 82%, 8% 66%, 0% 54%, 4% 40%, 2% 24%, 14% 16%, 22% 4%, 37% 6%)" }}>
          <Monogram className="h-12 w-12 text-green-deep/75" />
        </div>
      </div>
      <div className="hero-plane hero-plane-frame absolute end-10 top-1/2 hidden -translate-y-1/2 items-center gap-4 lg:flex" aria-hidden>
        <span className="h-16 w-px bg-gold/60" />
        <span className="font-body text-[10px] uppercase tracking-[0.35em] text-gold-soft [writing-mode:vertical-rl] [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.home.heroLocation}</span>
        <span className="h-16 w-px bg-gold/60" />
      </div>

      <div className="hero-plane hero-plane-text container-edel relative flex min-h-[92svh] items-end pb-24 pt-28 md:items-center md:pb-24 lg:min-h-[94vh]">
        <div className="max-w-2xl">
          <p className="flex animate-fade-up items-center gap-4 motion-reduce:animate-none" style={delay(0.3)}>
            <Monogram className="h-7 w-7 text-gold" />
            <span className="eyebrow text-gold-soft">{banner.eyebrow[locale] || dict.home.heroEyebrow}</span>
          </p>
          <h1 className="display-xl mt-7 text-ivory xl:text-[5.25rem]">
            {words.map((w, i) => (
              <span key={i}>
                {i > 0 && " "}
                <span className="word-rise">
                  <span style={delay(0.45 + i * 0.09)}>{w}</span>
                </span>
              </span>
            ))}
          </h1>
          <p className="accent mt-4 animate-fade-up text-2xl text-gold-soft motion-reduce:animate-none" style={delay(0.85)}>{dict.home.heroAccent}</p>
          <p className="mt-5 max-w-md animate-fade-up text-base leading-relaxed text-ivory/85 motion-reduce:animate-none sm:text-lg" style={delay(0.95)}>{banner.body[locale] || dict.home.heroBody}</p>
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
