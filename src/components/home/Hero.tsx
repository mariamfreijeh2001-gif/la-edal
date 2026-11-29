"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import type { HomepageBanner } from "@/lib/types";

export function Hero({ banner }: { banner: HomepageBanner }) {
  const { locale, dict } = useI18n();
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  });

  return (
    <section className="relative min-h-[88svh] overflow-hidden bg-green-deep text-ivory lg:min-h-[92vh]">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease }}
      >
        <picture>
          {banner.imagePortrait && <source media="(max-width: 767px)" srcSet={banner.imagePortrait} />}
          <Image src={banner.image} alt="" fill priority sizes="100vw" className="object-cover object-[65%_center] md:object-center" />
        </picture>
        {/* editorial gradient: keeps the text legible on the start side */}
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep/85 via-green-deep/25 to-green-deep/10 md:bg-gradient-to-r md:from-green-deep/80 md:via-green-deep/30 md:to-transparent [dir=rtl]_&:md:bg-gradient-to-l" />
      </motion.div>

      <div className="container-edel relative flex min-h-[88svh] items-end pb-16 pt-24 md:items-center md:pb-24 lg:min-h-[92vh]">
        <div className="max-w-xl">
          <motion.p {...fade(0.5)} className="eyebrow text-gold-soft">{banner.eyebrow[locale] || dict.home.heroEyebrow}</motion.p>
          <motion.h1 {...fade(0.65)} className="display-xl mt-5 text-ivory">{banner.title[locale] || dict.home.heroTitle}</motion.h1>
          <motion.p {...fade(0.8)} className="mt-6 max-w-md text-base leading-relaxed text-ivory/85 sm:text-lg">{banner.body[locale] || dict.home.heroBody}</motion.p>
          <motion.div {...fade(0.95)} className="mt-10 flex flex-wrap gap-4">
            <Link href={href(locale, banner.ctaHref || "/shop")} className="btn-gold">{banner.ctaLabel[locale] || dict.common.discoverCollection}</Link>
            <Link href={href(locale, "/new-arrivals")} className="btn-outline-light">{dict.common.exploreNew}</Link>
          </motion.div>
        </div>
      </div>
      <motion.div
        aria-hidden
        className="absolute bottom-6 left-1/2 hidden h-12 w-px -translate-x-1/2 bg-gradient-to-b from-gold/0 via-gold to-gold/0 md:block"
        animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
    </section>
  );
}
