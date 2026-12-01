"use client";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";

/**
 * One hero. One photograph composed for the frame (the gown in the right
 * third, calm wall and floor on the left for the headline), the title, a
 * line, one button. The only motion: the photograph eases in a few per
 * cent as the page starts to scroll and the headline drifts a few pixels
 * with the pointer; the copy fades as the hero leaves. Reduced motion
 * removes both. No stage, no acts, no WebGL.
 */
export function HeroStory({ copy, children }: {
  copy: { eyebrow: string; title: string; body: string; ctaLabel: string; ctaHref: string; secondaryLabel: string; secondaryHref: string };
  children: ReactNode;
}) {
  const { locale } = useI18n();
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const h = el.offsetHeight || 1;
      const p = Math.max(0, Math.min(1, window.scrollY / h));
      el.style.setProperty("--push", p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const onMove = (e: PointerEvent) => {
      el.style.setProperty("--mx", String((e.clientX / window.innerWidth) * 2 - 1));
      el.style.setProperty("--my", String((e.clientY / window.innerHeight) * 2 - 1));
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <section ref={stage} className="hero-stage relative overflow-hidden bg-green-deep text-ivory" aria-labelledby="hero-title">
      <div className="hero-scene">{children}</div>
      <div className="hero-shade pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-copy container-edel relative flex min-h-[82svh] items-end pb-14 pt-24 md:min-h-[88svh] md:items-center md:pb-24 lg:min-h-[92vh]">
        {/* The gown stands in the right third of the photograph, so in Arabic the copy crosses to the left to keep clear of it. */}
        <div className="max-w-md lg:max-w-lg rtl:md:ms-auto">
          <p className="caps-sm text-ivory/70">{copy.eyebrow}</p>
          <h1 id="hero-title" className="display-xl mt-5 text-ivory">{copy.title}</h1>
          <p className="prose-edel mt-5 hidden max-w-sm text-ivory/85 sm:block">{copy.body}</p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Link href={href(locale, copy.ctaHref)} data-magnetic className="btn-outline-light max-sm:w-full">{copy.ctaLabel}</Link>
            <Link href={href(locale, copy.secondaryHref)} className="link-underline caps-sm text-ivory/85">{copy.secondaryLabel}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
