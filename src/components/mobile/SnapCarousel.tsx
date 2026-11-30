"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Horizontal scroll-snap rail for phones: native momentum scrolling, one
 * item per swipe (`peek` shows the edge of the next item), optional dots.
 * Pure CSS scrolling; the only JS is the active-index observer for the dots.
 */
export function SnapCarousel({ items, peek = false, dots = true, className, itemClassName, label }: {
  items: ReactNode[]; peek?: boolean; dots?: boolean; className?: string; itemClassName?: string; label?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el || !dots) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
    }, { root: el, threshold: 0.6 });
    el.querySelectorAll("[data-index]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [items.length, dots]);
  return (
    <div className={cn("relative", className)}>
      <ul ref={track} aria-label={label} className={cn("no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth", peek ? "px-5 scroll-pl-5" : "")}>
        {items.map((it, i) => (
          <li key={i} data-index={i} className={cn("shrink-0 snap-start", peek ? "w-[78vw]" : "w-full", itemClassName)}>{it}</li>
        ))}
      </ul>
      {dots && items.length > 1 && (
        <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
          {items.map((_, i) => <span key={i} className={cn("h-1.5 rounded-full transition-all duration-300", i === active ? "w-5 bg-green" : "w-1.5 bg-line")} />)}
        </div>
      )}
    </div>
  );
}
