"use client";
import { useState } from "react";
import { Monogram, Wordmark } from "@/components/brand/Logo";
import { useI18n } from "@/components/providers/I18nProvider";

const SEAL = "polygon(50% 0%, 63% 6%, 78% 4%, 86% 16%, 98% 24%, 96% 40%, 100% 54%, 92% 66%, 92% 82%, 78% 88%, 66% 98%, 50% 94%, 34% 98%, 22% 88%, 8% 82%, 8% 66%, 0% 54%, 4% 40%, 2% 24%, 14% 16%, 22% 4%, 37% 6%)";

/**
 * Interactive signature dress box, drawn to the Packaging System layouts:
 * Edel Green lid with a gold frame and wordmark, Bordeaux velvet band with the
 * gold wax seal; inside — Bordeaux tissue printed with the LE monogram and the
 * gilded thank-you card. Tap or hover to open. CSS transitions only.
 */
export function PackagingReveal() {
  const { dict } = useI18n();
  const [open, setOpen] = useState(false);
  const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div className="flex flex-col items-center">
      <button
        type="button" aria-pressed={open}
        onClick={() => setOpen((v) => !v)} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
        className="group relative w-full max-w-[520px] focus:outline-none focus-visible:outline-2 focus-visible:outline-gold"
        style={{ perspective: "1600px" }}
      >
        <span className="sr-only">{dict.home.packagingHint}</span>
        <div className="relative aspect-[45/35] w-full">
          <div className="absolute inset-0 bg-green-deep shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]" />
          <div className="tissue-pattern absolute inset-[6%] overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
            <div className="absolute inset-x-0 top-[38%] h-px bg-ivory/15" />
            <div
              className="absolute left-1/2 top-[36%] flex h-[13%] w-[13%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-green-deep shadow-[0_3px_8px_rgba(0,0,0,0.35)] motion-reduce:transition-none"
              style={{ clipPath: SEAL, transform: `translate(-50%, -50%) scale(${open ? 1 : 0.9})`, transition: `transform 0.6s ${ease} 0.5s` }}
            >
              <Monogram className="h-[55%] w-[55%] text-green-deep/70" />
            </div>
            <div
              className="absolute left-[12%] top-[46%] flex h-[46%] w-[24%] flex-col items-center justify-between bg-green py-[6%] shadow-[0_8px_18px_rgba(0,0,0,0.35)] motion-reduce:transition-none"
              style={{ transform: open ? "translateY(0) rotate(-4deg)" : "translateY(10px) rotate(-4deg)", opacity: open ? 1 : 0.9, transition: `transform 0.8s ${ease} 0.35s, opacity 0.8s ${ease} 0.35s` }}
            >
              <div className="absolute inset-[7%] border border-gold/70" />
              <Monogram className="mt-[10%] h-[28%] w-[28%] text-gold" />
              <span className="mb-[10%] font-body text-[6px] uppercase tracking-[0.25em] text-gold">{dict.common.thankYou}</span>
            </div>
          </div>
          {/* Lid */}
          <div
            className="absolute inset-0 origin-top bg-green motion-reduce:transition-none"
            style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden", transform: open ? "rotateX(-112deg) translateY(-6px)" : "rotateX(0deg)", transition: `transform 1.1s ${ease}` }}
          >
            <div className="absolute inset-0 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" />
            <div className="absolute inset-[4.9%] border border-gold/90" />
            <Wordmark className="absolute left-1/2 top-1/2 h-auto w-[38%] -translate-x-1/2 -translate-y-1/2 text-gold" />
            <div className="absolute inset-y-0 right-[13.1%] w-[7.1%] bg-bordeaux shadow-[inset_0_0_12px_rgba(0,0,0,0.25)]" />
            <div className="absolute right-[11.5%] top-1/2 flex h-[13.2%] w-[10.3%] -translate-y-1/2 items-center justify-center bg-gold shadow-[0_3px_8px_rgba(0,0,0,0.35)]" style={{ clipPath: SEAL }}>
              <Monogram className="h-[55%] w-[55%] text-green-deep/70" />
            </div>
          </div>
        </div>
      </button>
      <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-gold-soft/80 [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.home.packagingHint}</p>
    </div>
  );
}
