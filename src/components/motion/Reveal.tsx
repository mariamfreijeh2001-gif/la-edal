"use client";
import { createElement, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tag = "div" | "section" | "li" | "span" | "article" | "p";

function useInView(amount: number) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setShown(true); io.disconnect(); }
    }, { threshold: amount, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);
  return { ref, shown };
}

/** Editorial fade-up reveal driven by IntersectionObserver and CSS transitions (no animation library). */
export function Reveal({ children, className, delay = 0, as = "div", amount = 0.15 }: { children: ReactNode; className?: string; delay?: number; as?: Tag; amount?: number; once?: boolean }) {
  const { ref, shown } = useInView(amount);
  return createElement(as, { ref, className: cn("reveal", shown && "is-visible", className), style: delay ? { transitionDelay: `${delay}s` } : undefined }, children);
}

/** Image reveal with a soft scale-down. */
export function ImageReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, shown } = useInView(0.2);
  return createElement("div", { ref, className: cn("reveal-img", shown && "is-visible", className), style: delay ? { transitionDelay: `${delay}s` } : undefined }, children);
}
