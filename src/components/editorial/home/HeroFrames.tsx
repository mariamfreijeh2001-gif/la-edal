"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { cn } from "@/lib/utils";

type Frame = { srcSet: string; src: string; label: string; portraitSrcSet?: string };
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const ROMAN = ["I", "II", "III", "IV", "V"];

/**
 * The gown "in the round": several views of the same dress cross-fade slowly
 * (front, profile, back); the viewer can pick a view with the Roman numerals.
 * The first frame is in the server HTML so the LCP image needs no JavaScript.
 */
export function HeroFrames({ frames }: { frames: Frame[] }) {
  const { dict } = useI18n();
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    // Phones keep the portrait frame (the other views only have landscape crops).
    if (manual || frames.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(min-width: 768px)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % frames.length), 6500);
    return () => clearInterval(id);
  }, [manual, frames.length]);

  return (
    <>
      <div className="hero-frames hero-plane hero-plane-photo animate-hero-zoom motion-reduce:animate-none">
        {frames.map((f, i) => (
          <picture key={f.src} className={cn(i === active && "is-active")}>
            {i === 0 && f.portraitSrcSet && <source media="(max-width: 767px)" srcSet={f.portraitSrcSet} sizes="100vw" />}
            {/* The cross-fade is desktop-only, so phones never download the secondary views. */}
            {i > 0 && <source media="(max-width: 767px)" srcSet={BLANK} />}
            <img src={f.src} srcSet={f.srcSet} sizes="100vw" alt="" decoding="async" fetchPriority={i === 0 ? "high" : "low"} loading={i === 0 ? "eager" : "lazy"} />
          </picture>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep/90 via-green-deep/30 to-green-deep/10 md:bg-gradient-to-r md:from-green-deep/85 md:via-green-deep/35 md:to-transparent [dir=rtl]_&:md:bg-gradient-to-l" />
      </div>
      {frames.length > 1 && (
        <div className="absolute bottom-8 end-8 z-10 hidden items-center gap-5 md:flex" role="group" aria-label={dict.home.heroViews}>
          {frames.map((f, i) => (
            <button
              key={f.src} type="button" aria-pressed={i === active} aria-label={`${ROMAN[i]} · ${f.label}`}
              onClick={() => { setActive(i); setManual(true); }}
              className={cn("numeral text-lg transition-colors", i === active ? "text-gold" : "text-ivory/50 hover:text-ivory")}
            >
              {ROMAN[i]}
              <span className={cn("ms-2 inline-block h-px w-6 align-middle transition-all", i === active ? "bg-gold w-10" : "bg-ivory/30")} />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
