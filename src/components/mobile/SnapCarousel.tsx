"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Horizontal scroll-snap rail for phones: native momentum scrolling, one
 * item per swipe (`peek` shows the edge of the next item). Progress is shown
 * as a small "1 / 3" counter (the convention on luxury product galleries) or
 * as dots. Pure CSS scrolling; the only JS is the active-index observer.
 */
export function SnapCarousel({ items, peek = false, dots = false, counter = false, className, itemClassName, label }: {
  items: ReactNode[]; peek?: boolean; dots?: boolean; counter?: boolean; className?: string; itemClassName?: string; label?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const observe = dots || counter;
  useEffect(() => {
    const el = track.current;
    if (!el || !observe) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
    }, { root: el, threshold: 0.6 });
    el.querySelectorAll("[data-index]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [items.length, observe]);
  return (
    <div className={cn("relative", className)}>
      <ul ref={track} aria-label={label} className={cn("no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth", peek ? "px-5 scroll-pl-5" : "")}>
        {items.map((it, i) => (
          <li key={i} data-index={i} className={cn("shrink-0 snap-start", peek ? "w-[78vw]" : "w-full", itemClassName)}>{it}</li>
        ))}
      </ul>
      {counter && items.length > 1 && (
        <p className="pointer-events-none absolute bottom-3 end-5 bg-ivory/85 px-2 py-0.5 font-latin text-[11px] text-stone" aria-live="polite">{active + 1} / {items.length}</p>
      )}
      {dots && items.length > 1 && (
        <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
          {items.map((_, i) => <span key={i} className={cn("h-1 w-4 transition-colors duration-300", i === active ? "bg-green" : "bg-line")} />)}
        </div>
      )}
    </div>
  );
}
