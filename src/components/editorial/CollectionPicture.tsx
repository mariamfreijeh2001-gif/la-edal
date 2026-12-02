import { getImageProps } from "next/image";
import { cn } from "@/lib/utils";

/**
 * One photograph per collection, art-directed: the landscape band on phones
 * (a wide frame), the portrait from md up (a tall frame), so neither is ever
 * cropped into the other's shape. One `<picture>`, one download per screen.
 */
export function CollectionPicture({ portrait, landscape, alt, sizes = "33vw", priority = false, className }: {
  portrait: string; landscape: string; alt: string; /** The slot width from md up. */ sizes?: string; priority?: boolean; className?: string;
}) {
  const p = getImageProps({ alt, fill: true, sizes, src: portrait, priority }).props;
  const l = getImageProps({ alt, fill: true, sizes: "100vw", src: landscape, priority }).props;
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={l.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line @next/next/no-img-element -- art-directed through getImageProps */}
      <img src={p.src} srcSet={p.srcSet} sizes={sizes} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" className={cn("absolute inset-0 h-full w-full object-cover object-top", className)} />
    </picture>
  );
}
