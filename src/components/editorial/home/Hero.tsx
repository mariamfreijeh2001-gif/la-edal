import { getImageProps } from "next/image";
import { getDictionary } from "@/lib/i18n";
import type { HomepageBanner, Locale } from "@/types/index";
import { HeroStory } from "@/components/editorial/home/HeroStory";

/**
 * The home hero is a scroll stage (see HeroStory). This server component
 * prepares the photographs: the first view is in the HTML as a <picture>
 * so the LCP image needs no JavaScript, and the full-resolution variants
 * of all three views feed the WebGL turn once it loads.
 */
export function Hero({ banner, locale }: { banner: HomepageBanner; locale: Locale }) {
  const dict = getDictionary(locale);
  const views = banner.frames?.length ? banner.frames : [{ image: banner.image, label: { en: "", ar: "" } }];
  const first = getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: views[0].image }).props;
  const portrait = banner.imagePortrait ? getImageProps({ alt: "", fill: true, sizes: "100vw", priority: true, src: banner.imagePortrait }).props.srcSet : undefined;
  const frames = views.map((f) => ({ src: `/assets/_opt${f.image.slice("/assets".length)}/1536.webp`, label: f.label[locale] }));
  const portraitFrames = banner.portraitFrames?.map((p) => `/assets/_opt${p.slice("/assets".length)}/900.webp`);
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
      {portrait && <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet={portrait} imageSizes="100vw" fetchPriority="high" />}
      <link rel="preload" as="image" media="(min-width: 768px)" imageSrcSet={first.srcSet as string} imageSizes="100vw" fetchPriority="high" />
      <HeroStory frames={frames} portraitFrames={portraitFrames} copy={copy} notes={dict.home.heroNotes}>
        <picture>
          {portrait && <source media="(max-width: 767px)" srcSet={portrait} sizes="100vw" />}
          <img src={first.src as string} srcSet={first.srcSet as string} sizes="100vw" alt="" decoding="sync" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[62%_50%] max-md:object-center" />
        </picture>
      </HeroStory>
    </>
  );
}
