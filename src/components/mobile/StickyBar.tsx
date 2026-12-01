"use client";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";

/**
 * The one contextual action bar a phone page may have (there is no tab bar).
 * Shown whenever `watch`, the in-flow control it stands in for, is off screen;
 * fixed to the bottom with the safe-area inset; hidden from `lg`.
 */
export function StickyBar({ watch, children, className, when = "hidden", suspended = false }: { watch: RefObject<HTMLElement | null>; children: ReactNode; className?: string; /** Kept for call sites; the bar always sits at the bottom edge now. */ above?: boolean; /** "hidden": whenever the control is off screen; "passed": only once it has scrolled above the viewport. */ when?: "hidden" | "passed"; /** Hide while the keyboard is up, for example. */ suspended?: boolean }) {
  const [show, setShow] = useState(false);
  const shown = useRef(false);
  useEffect(() => {
    const el = watch.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      const next = when === "passed" ? !e.isIntersecting && e.boundingClientRect.top < 0 : !e.isIntersecting;
      if (next !== shown.current) { shown.current = next; setShow(next); }
    }, { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [watch, when]);
  return (
    <div
      aria-hidden={!show || suspended}
      inert={!show || suspended}
      className={cn(
        "fixed inset-x-0 bottom-0 z-header border-t border-line bg-ivory px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 ease-[var(--ease-luxe)] lg:hidden",
        show && !suspended ? "translate-y-0" : "pointer-events-none translate-y-[120%]",
        className,
      )}
    >
      {children}
    </div>
  );
}
