"use client";
import { useEffect, useRef } from "react";

/**
 * Two pointer-only touches for fine pointers (mouse, trackpad):
 *  - `[data-magnetic]` controls lean a few pixels toward the pointer and
 *    settle back when it leaves (a spring, not a transition).
 *  - `[data-cursor="View"]` surfaces show a small label that follows the
 *    pointer, in place of the arrow.
 * Nothing runs on touch devices or under reduced motion.
 */
export function Pointer() {
  const label = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tag = label.current!;
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0, text: string | null = null;
    const magnets = new Map<HTMLElement, { dx: number; dy: number }>();
    let active: HTMLElement | null = null;

    const frame = () => {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      tag.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      for (const [el, m] of magnets) {
        if (el === active) continue;
        m.dx *= 0.82; m.dy *= 0.82; el.style.transform = Math.abs(m.dx) + Math.abs(m.dy) < 0.2 ? "" : `translate(${m.dx.toFixed(2)}px, ${m.dy.toFixed(2)}px)`;
        if (!el.style.transform) magnets.delete(el);
      }
      raf = magnets.size || text ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      const t = e.target as HTMLElement | null;
      const mag = t?.closest?.("[data-magnetic]") as HTMLElement | null;
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        const m = magnets.get(mag) ?? { dx: 0, dy: 0 }; m.dx = dx * 6; m.dy = dy * 4; magnets.set(mag, m);
        mag.style.transition = "transform 150ms var(--ease-luxe)"; mag.style.transform = `translate(${m.dx.toFixed(2)}px, ${m.dy.toFixed(2)}px)`;
        active = mag;
      } else if (active) { active = null; }
      const cur = t?.closest?.("[data-cursor]") as HTMLElement | null;
      const next = cur?.dataset.cursor ?? null;
      if (next !== text) {
        text = next;
        if (text) { tag.textContent = text; tag.style.opacity = "1"; document.documentElement.classList.add("has-cursor-label"); }
        else { tag.style.opacity = "0"; document.documentElement.classList.remove("has-cursor-label"); }
      }
      kick();
    };
    const onLeave = () => { text = null; tag.style.opacity = "0"; document.documentElement.classList.remove("has-cursor-label"); active = null; kick(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => { window.removeEventListener("pointermove", onMove); document.documentElement.removeEventListener("pointerleave", onLeave); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={label} aria-hidden className="pointer-events-none fixed left-0 top-0 z-lightbox flex h-16 w-16 items-center justify-center rounded-full bg-ivory text-[10px] uppercase tracking-[0.12em] text-green opacity-0 transition-opacity duration-150 will-change-transform" />;
}
