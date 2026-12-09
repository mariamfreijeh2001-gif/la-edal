import { getImageProps } from "next/image";
import { getDictionary } from "@/lib/i18n";
import type { HomepageBanner, Locale } from "@/types/index";
import { HeroStory } from "@/components/editorial/home/HeroStory";

/**
 * The home hero: one photograph in the HTML (wide for desktop, tall for
 * phones, both composed so the whole gown and the headline fit), the copy
 * and one button. See HeroStory for the little motion there is.
 */
export function Hero({ banner, locale }: { banner: HomepageBanner; locale: Locale }) {
  const dict = getDictionary(locale);
  const wide = getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.image }).props;
  const tall = banner.imagePortrait ? getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.imagePortrait }).props.srcSet : undefined;
  const copy = {
    eyebrow: banner.eyebrow[locale] || dict.home.heroEyebrow,
    title: banner.title[locale] || dict.home.heroTitle,
    body: banner.body[locale] || dict.home.heroBody,
    ctaLabel: banner.ctaLabel[locale] || dict.common.discoverCollection,
    ctaHref: banner.ctaHref || "/shop",
    secondaryLabel: dict.common.exploreNew,
    secondaryHref: "/new-arrivals",
  };

  return (
    <>
      {tall && <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet={tall} imageSizes="100vw" fetchPriority="high" />}
      <link rel="preload" as="image" media="(min-width: 768px)" imageSrcSet={wide.srcSet as string} imageSizes="100vw" fetchPriority="high" />
      <HeroStory copy={copy}>
        <picture>
          {tall && <source media="(max-width: 767px)" srcSet={tall} sizes="100vw" />}
          <img src={wide.src as string} srcSet={wide.srcSet as string} sizes="100vw" alt="" decoding="sync" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[60%_50%] max-md:object-[50%_20%]" />
        </picture>
      </HeroStory>
    </>
  );
}
