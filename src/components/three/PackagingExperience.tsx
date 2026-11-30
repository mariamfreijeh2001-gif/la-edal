"use client";
/**
 * Scroll-driven wrapper for the 3D dress box. The section is tall; the canvas
 * is sticky and the reveal progresses with scroll. The three.js bundle loads
 * only when the section approaches the viewport, and a layered CSS fallback
 * is used when WebGL is unavailable, on reduced-motion, or on very small or
 * low-power devices.
 */
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { numeral } from "@/lib/i18n";
import { SHOW_SAMPLE_NOTICES } from "@/config/site";
import { Monogram } from "@/components/brand/Logo";
import { PackagingReveal } from "@/components/editorial/PackagingReveal";
import { cn } from "@/lib/utils";

const PackagingScene = dynamic(() => import("@/components/three/PackagingScene").then((m) => m.PackagingScene), { ssr: false, loading: () => null });

type Step = { at: number; title: string; body: string };

function ChapterLabel({ number, title }: { number: string; title: string }) {
  return (
    <p className="mb-6 flex items-center gap-3" aria-hidden>
      <span className="numeral text-lg text-gold-soft">{number}</span>
      <span className="h-px w-8 bg-ivory/30" />
      <span className="caps-xs text-ivory/60">{title}</span>
    </p>
  );
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

export interface PackagingExperienceProps {
  /** Heading level: h1 on the Experience page, h2 as a homepage chapter. */
  as?: "h1" | "h2";
  /** Hide the "discover the experience" link when already on that page. */
  showExperienceLink?: boolean;
  /** Chapter marker shown above the eyebrow, e.g. "06 · The signature reveal". */
  chapter?: { number: string; title: string };
  /** Stage title override (the Experience page already uses the default as its H1). */
  title?: string;
}

export function PackagingExperience({ as: Heading = "h2", showExperienceLink = true, chapter, title }: PackagingExperienceProps = {}) {
  const { locale, dict } = useI18n();
  const stageTitle = title ?? dict.home.packagingTitle;
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [mode, setMode] = useState<"pending" | "3d" | "fallback">("pending");
  const [near, setNear] = useState(false);
  const [step, setStep] = useState(0);
  const steps: Step[] = dict.home.revealSteps;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 640;
    const weak = (navigator.hardwareConcurrency ?? 8) <= 2;
    setMode(!reduce && !small && !weak && webglAvailable() ? "3d" : "fallback");
  }, []);

  useEffect(() => {
    if (mode !== "3d") return;
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [mode]);

  useEffect(() => {
    if (mode !== "3d") return;
    const el = section.current;
    if (!el) return;
    let raf = 0, lastStep = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      progress.current = p;
      let s = 0;
      for (let i = 0; i < steps.length; i++) if (p >= steps[i].at) s = i;
      if (s !== lastStep) { lastStep = s; setStep(s); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onMove = (e: PointerEvent) => { pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 }; };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, [mode, steps]);

  if (mode === "fallback" || mode === "pending") {
    return (
      <section className="texture-linen bg-green-deep text-ivory">
        <div className="container-edel py-20 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              {chapter && <ChapterLabel {...chapter} />}
              <p className="eyebrow text-gold-soft">{dict.home.packagingEyebrow}</p>
              <Heading className="display-lg mt-5 text-ivory">{stageTitle}</Heading>
              <div className="gold-rule mt-7" />
              <p className="mt-7 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">{dict.home.packagingP1}</p>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">{dict.home.packagingP2}</p>
              <Link href={href(locale, showExperienceLink ? "/experience" : "/shop")} className="btn-outline-light mt-10">{showExperienceLink ? dict.common.discoverExperience : dict.common.discoverCollection}</Link>
              {SHOW_SAMPLE_NOTICES && <p className="mt-6 text-xs text-ivory/60">{dict.home.packagingNote}</p>}
            </div>
            {mode === "fallback" && <div className="lg:px-6"><PackagingReveal /></div>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={section} className="texture-linen relative bg-green-deep text-ivory" style={{ height: "340vh" }} aria-label={dict.home.packagingTitle}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* 3D stage */}
        <div className="absolute inset-0">
          {near && <PackagingScene progress={progress} pointer={pointer} />}
        </div>
        {/* radial vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_60%_50%,transparent,rgba(22,48,42,0.75))]" aria-hidden />

        {/* chapter copy */}
        <div className="container-edel pointer-events-none relative flex h-full flex-col justify-between py-16 lg:py-20">
          <div className="max-w-md">
            {chapter && <ChapterLabel {...chapter} />}
            <p className="eyebrow text-gold-soft">{dict.home.packagingEyebrow}</p>
            <Heading className="display-lg mt-4 text-ivory">{stageTitle}</Heading>
          </div>
          <div className="max-w-md">
            <ol className="relative min-h-[150px]">
              {steps.map((s, i) => (
                <li key={i} className={cn("absolute inset-x-0 top-0 transition-all duration-700 ease-[var(--ease-luxe)]", i === step ? "translate-y-0 opacity-100" : i < step ? "-translate-y-4 opacity-0" : "translate-y-4 opacity-0")} aria-hidden={i !== step}>
                  <p className="numeral text-xl text-gold-soft">{numeral(i, locale)}</p>
                  <h3 className="mt-2 font-display text-2xl text-ivory">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/80">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className={cn("pointer-events-auto mt-6 transition-opacity duration-700", step >= steps.length - 1 ? "opacity-100" : "opacity-0")}>
              <Link href={href(locale, "/shop")} className="btn-outline-light">{dict.common.discoverCollection}</Link>
              {showExperienceLink && <Link href={href(locale, "/experience")} className="btn-outline-light ms-3">{dict.common.discoverExperience}</Link>}
            </div>
            {SHOW_SAMPLE_NOTICES && <p className="mt-6 text-xs text-ivory/50">{dict.home.packagingNote}</p>}
          </div>
          <div className="absolute bottom-6 end-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ivory/50" aria-hidden>
            <Monogram className="h-4 w-4 text-gold" />{dict.home.revealHint}
          </div>
        </div>
      </div>
    </section>
  );
}
