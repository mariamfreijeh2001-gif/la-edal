import Link from "next/link";
import { getImageProps } from "next/image";
import { getDictionary, href } from "@/lib/i18n";
import type { HomepageBanner, Locale } from "@/types/index";
import { HeroFrames } from "@/components/editorial/home/HeroFrames";

/**
 * One photograph, one line, one link. The gown on its form in the boutique is
 * shown in three views that cross-fade slowly on desktop; phones get the
 * portrait crop and no motion. Text sits in the empty left third of the
 * frame, as the photograph was composed for it.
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

  return (
    <section className="relative min-h-[78svh] overflow-hidden bg-green-deep text-ivory md:min-h-[88svh] lg:min-h-[92vh]">
      {frames[0].portraitSrcSet && <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet={frames[0].portraitSrcSet} imageSizes="100vw" fetchPriority="high" />}
      <link rel="preload" as="image" media="(min-width: 768px)" imageSrcSet={frames[0].srcSet} imageSizes="100vw" fetchPriority="high" />

      <HeroFrames frames={frames} />

      <div className="container-edel relative flex min-h-[78svh] items-end pb-12 pt-24 md:min-h-[88svh] md:items-center md:pb-24 lg:min-h-[92vh]">
        <div className="max-w-md lg:max-w-lg">
          <p className="caps-sm text-ivory/70">{banner.eyebrow[locale] || dict.home.heroEyebrow}</p>
          <h1 className="display-xl mt-5 text-ivory">{title}</h1>
          <p className="prose-edel mt-5 hidden max-w-sm text-ivory/85 sm:block">{banner.body[locale] || dict.home.heroBody}</p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Link href={href(locale, banner.ctaHref || "/shop")} className="btn-outline-light max-sm:w-full">{banner.ctaLabel[locale] || dict.common.discoverCollection}</Link>
            <Link href={href(locale, "/new-arrivals")} className="link-underline caps-sm text-ivory/85">{dict.common.exploreNew}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
