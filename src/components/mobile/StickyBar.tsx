"use client";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";

/**
 * Fixed action bar for phones shown whenever `watch` (the in-flow control it
 * duplicates) is off screen, above or below. Sits above the tab bar; hidden from `lg`.
 */
export function StickyBar({ watch, children, className, above = true, when = "hidden", suspended = false }: { watch: RefObject<HTMLElement | null>; children: ReactNode; className?: string; above?: boolean; /** "hidden": whenever the control is off screen; "passed": only once it has scrolled above the viewport. */ when?: "hidden" | "passed"; /** Hide while the keyboard is up, for example. */ suspended?: boolean }) {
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
        "fixed inset-x-0 z-header border-t border-line bg-ivory/95 px-5 py-3 backdrop-blur-sm transition-transform duration-500 ease-[var(--ease-luxe)] lg:hidden",
        above ? "bottom-[calc(3.5rem+env(safe-area-inset-bottom))]" : "bottom-0 pb-[calc(0.75rem+env(safe-area-inset-bottom))]",
        show && !suspended ? "translate-y-0" : "pointer-events-none translate-y-[120%]",
        className,
      )}
    >
      {children}
    </div>
  );
}
