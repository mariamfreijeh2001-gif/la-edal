"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Monogram, Wordmark } from "@/components/brand/Logo";
import { useI18n } from "@/components/providers/I18nProvider";

/**
 * Interactive signature dress box, drawn to the Packaging System layouts:
 * Edel Green lid with a gold frame and wordmark, Bordeaux velvet band with the
 * gold wax seal, and inside — Bordeaux tissue printed with the LE monogram
 * and the gilded thank-you card. Tap or hover to open.
 */
export function PackagingReveal() {
  const { dict } = useI18n();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        aria-pressed={open}
        aria-label={dict.home.packagingHint}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="group relative w-full max-w-[520px] focus:outline-none"
        style={{ perspective: "1600px" }}
      >
        {/* Base of the box */}
        <div className="relative aspect-[45/35] w-full">
          <div className="absolute inset-0 bg-green-deep shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]" />
          {/* Interior: Bordeaux tissue with monogram repeat */}
          <div className="tissue-pattern absolute inset-[6%] overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
            {/* folded tissue edge */}
            <div className="absolute inset-x-0 top-[38%] h-px bg-ivory/15" />
            {/* wax seal on tissue */}
            <motion.div
              className="absolute left-1/2 top-[36%] flex h-[13%] w-[13%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-green-deep shadow-[0_3px_8px_rgba(0,0,0,0.35)]"
              style={{ clipPath: "polygon(50% 0%, 63% 6%, 78% 4%, 86% 16%, 98% 24%, 96% 40%, 100% 54%, 92% 66%, 92% 82%, 78% 88%, 66% 98%, 50% 94%, 34% 98%, 22% 88%, 8% 82%, 8% 66%, 0% 54%, 4% 40%, 2% 24%, 14% 16%, 22% 4%, 37% 6%)" }}
              animate={open && !reduce ? { scale: [0.9, 1] } : { scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Monogram className="h-[55%] w-[55%] text-green-deep/70" />
            </motion.div>
            {/* thank-you card */}
            <motion.div
              className="absolute left-[12%] top-[46%] flex h-[46%] w-[24%] flex-col items-center justify-between bg-green py-[6%] shadow-[0_8px_18px_rgba(0,0,0,0.35)]"
              initial={false}
              animate={open && !reduce ? { y: 0, opacity: 1, rotate: -4 } : { y: 10, opacity: 0.9, rotate: -4 }}
              transition={{ duration: 0.8, delay: 0.35, ease }}
            >
              <div className="absolute inset-[7%] border border-gold/70" />
              <Monogram className="mt-[10%] h-[28%] w-[28%] text-gold" />
              <span className="mb-[10%] font-body text-[6px] uppercase tracking-[0.25em] text-gold">Thank you</span>
            </motion.div>
          </div>
          {/* Lid */}
          <motion.div
            className="absolute inset-0 origin-top bg-green"
            style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
            initial={false}
            animate={open && !reduce ? { rotateX: -112, y: -6 } : { rotateX: 0, y: 0 }}
            transition={{ duration: 1.1, ease }}
          >
            <div className="absolute inset-0 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" />
            {/* gold frame: 1.2 mm line, 22 mm in on a 450 mm lid */}
            <div className="absolute inset-[4.9%] border border-gold/90" />
            {/* wordmark: 172 mm wide, centred */}
            <Wordmark className="absolute left-1/2 top-1/2 h-auto w-[38%] -translate-x-1/2 -translate-y-1/2 text-gold" />
            {/* Bordeaux velvet band, 32 mm, centred 75 mm from the right edge */}
            <div className="absolute inset-y-0 right-[13.1%] w-[7.1%] bg-bordeaux shadow-[inset_0_0_12px_rgba(0,0,0,0.25)]" />
            {/* wax seal Ø 46 mm on the band, on the lid centre line */}
            <div
              className="absolute right-[11.5%] top-1/2 flex h-[13.2%] w-[10.3%] -translate-y-1/2 items-center justify-center bg-gold shadow-[0_3px_8px_rgba(0,0,0,0.35)]"
              style={{ clipPath: "polygon(50% 0%, 63% 6%, 78% 4%, 86% 16%, 98% 24%, 96% 40%, 100% 54%, 92% 66%, 92% 82%, 78% 88%, 66% 98%, 50% 94%, 34% 98%, 22% 88%, 8% 82%, 8% 66%, 0% 54%, 4% 40%, 2% 24%, 14% 16%, 22% 4%, 37% 6%)" }}
            >
              <Monogram className="h-[55%] w-[55%] text-green-deep/70" />
            </div>
          </motion.div>
        </div>
      </button>
      <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-gold-soft/80 [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.home.packagingHint}</p>
    </div>
  );
}
