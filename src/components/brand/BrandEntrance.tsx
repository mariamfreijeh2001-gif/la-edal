"use client";
import { useEffect } from "react";
import { Monogram, Wordmark } from "@/components/brand/Logo";

const KEY = "la-edel-entered";
/** Total time the veil is on screen, in ms (mark 0.9s + curtain lift 0.7s). */
const DURATION = 1600;

/**
 * Signature entrance: an ivory curtain with the LE monogram drawing in gold,
 * then the wordmark, lifted after ~1.6s. The markup is always server-rendered
 * but only displayed while <html data-entrance="1"> is set; the inline
 * `entranceScript` sets that attribute before first paint for first-time
 * visitors in this browser session (never under reduced motion), so there is
 * no flash in either direction and nothing waits on hydration. The page
 * underneath renders and hydrates as usual; pointer events pass through.
 */
export function BrandEntrance() {
  useEffect(() => {
    if (document.documentElement.dataset.entrance !== "1") return;
    try { sessionStorage.setItem(KEY, "1"); } catch { /* storage unavailable: show on every visit */ }
    const t = window.setTimeout(() => { delete document.documentElement.dataset.entrance; }, DURATION);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="entrance" aria-hidden>
      <div className="entrance-mark">
        <Monogram className="h-16 w-16 text-gold sm:h-20 sm:w-20" />
        <span className="entrance-rule" />
        <Wordmark className="h-4 w-32 text-green sm:w-40" />
      </div>
    </div>
  );
}

/** Inline in <head>, a few bytes: decides before first paint whether the curtain shows. */
export const entranceScript = `(function(){try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;document.documentElement.dataset.entrance="1"}catch(e){}})();`;
