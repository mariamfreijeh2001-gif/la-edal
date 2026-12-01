"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { cn } from "@/lib/utils";

type Frame = { srcSet: string; src: string; label: string; portraitSrcSet?: string };
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/**
 * The gown in three views (front, profile, back) cross-fading slowly on
 * desktop; a small text control lets the viewer choose a view. The first
 * frame is in the server HTML so the LCP image needs no JavaScript, and
 * phones only ever download the portrait frame.
 */
export function HeroFrames({ frames }: { frames: Frame[] }) {
  const { dict } = useI18n();
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (manual || frames.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(min-width: 768px)").matches) return;
    // One pass through the views (front, profile, back, front), then the photograph rests.
    let n = 0;
    const id = setInterval(() => { n += 1; setActive(n % frames.length); if (n >= frames.length) clearInterval(id); }, 7000);
    return () => clearInterval(id);
  }, [manual, frames.length]);

  return (
    <>
      <div className="hero-frames">
        {frames.map((f, i) => (
          <picture key={f.src} className={cn(i === active && "is-active")}>
            {i === 0 && f.portraitSrcSet && <source media="(max-width: 767px)" srcSet={f.portraitSrcSet} sizes="100vw" />}
            {i > 0 && <source media="(max-width: 767px)" srcSet={BLANK} />}
            <img src={f.src} srcSet={f.srcSet} sizes="100vw" alt="" decoding={i === 0 ? "sync" : "async"} fetchPriority={i === 0 ? "high" : "low"} loading={i === 0 ? "eager" : "lazy"} />
          </picture>
        ))}
        {/* A quiet gradient only where the text sits, so the photograph stays a photograph */}
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep/80 via-green-deep/20 to-transparent md:bg-gradient-to-r md:from-green-deep/70 md:via-green-deep/20 md:to-transparent rtl:md:bg-gradient-to-l" />
      </div>
      {frames.length > 1 && (
        <div className="absolute bottom-8 end-8 z-10 hidden items-center gap-6 md:flex" role="group" aria-label={dict.home.heroViews}>
          {frames.map((f, i) => (
            <button
              key={f.src} type="button" aria-pressed={i === active}
              onClick={() => { setActive(i); setManual(true); }}
              className={cn("caps-sm border-b pb-1 transition-colors duration-150", i === active ? "border-ivory text-ivory" : "border-transparent text-ivory/55 hover:text-ivory")}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
