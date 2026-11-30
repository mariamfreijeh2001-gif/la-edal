"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Pointer-driven depth for the hero. Layers read --mx/--my (−1..1) set on the
 * section and move at different rates, so the photograph, the gold frame,
 * the floating monogram and the headline separate into planes like a
 * 3D diorama. Touch devices get a slow automatic drift instead; reduced
 * motion disables it.
 */
export function HeroDepth({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      if (!fine) { tx = Math.sin((now - t0) / 2600) * 0.6; ty = Math.cos((now - t0) / 3400) * 0.4; }
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      el.style.setProperty("--mx", cx.toFixed(3)); el.style.setProperty("--my", cy.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1; ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => { tx = 0; ty = 0; };
    if (fine) { el.addEventListener("pointermove", onMove); el.addEventListener("pointerleave", onLeave); }
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); };
  }, []);
  return <section ref={ref} className={className} style={{ "--mx": 0, "--my": 0 } as React.CSSProperties}>{children}</section>;
}
