"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

/**
 * "In the round": dresses arranged on a 3D carousel ring that turns slowly,
 * pauses on hover and can be dragged. Pure CSS 3D transforms; the active
 * (front-facing) dress is named beneath.
 */
export function CollectionRing({ products }: { products: Product[] }) {
  const { locale, dict } = useI18n();
  const items = products.slice(0, 8);
  const n = items.length;
  const step = 360 / Math.max(n, 1);
  const [angle, setAngle] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ x: number; a: number } | null>(null);
  const [radius, setRadius] = useState(420);

  useEffect(() => {
    const update = () => setRadius(window.innerWidth < 640 ? 200 : window.innerWidth < 1024 ? 300 : 420);
    update(); window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  useEffect(() => {
    if (paused || drag.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, last = performance.now();
    const tick = (now: number) => { setAngle((a) => a - ((now - last) / 1000) * 6); last = now; raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  const active = items[((Math.round(-angle / step) % n) + n) % n];
  const onDown = (e: React.PointerEvent) => { drag.current = { x: e.clientX, a: angle }; setPaused(true); (e.target as Element).setPointerCapture?.(e.pointerId); };
  const onMove = (e: React.PointerEvent) => { if (drag.current) setAngle(drag.current.a + (e.clientX - drag.current.x) * 0.4); };
  const onUp = () => { drag.current = null; setPaused(false); };

  return (
    <section className="relative overflow-hidden bg-green-deep text-ivory">
      <div className="container-edel pt-20 text-center lg:pt-24">
        <p className="eyebrow text-gold-soft">{dict.home.ringEyebrow}</p>
        <h2 className="display-md mt-4 text-ivory">{dict.home.ringTitle}</h2>
      </div>
      <div
        className="relative mx-auto mt-10 h-[420px] w-full cursor-grab select-none touch-pan-y active:cursor-grabbing sm:h-[520px] lg:h-[600px]"
        style={{ perspective: "1400px" }}
        onPointerEnter={() => setPaused(true)} onPointerLeave={() => { setPaused(false); onUp(); }}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
        role="group" aria-label={dict.home.ringTitle}
      >
        <div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: "preserve-3d", transform: `translate(-50%, -50%) rotateX(-6deg) rotateY(${angle}deg)` }}>
          {items.map((p, i) => {
            const a = i * step;
            const rel = (((a + angle) % 360) + 360) % 360;
            const depth = Math.cos((rel * Math.PI) / 180); // 1 = front, -1 = back
            return (
              <Link
                key={p.id} href={href(locale, `/products/${p.slug}`)} draggable={false}
                className="absolute block overflow-hidden border border-gold/40 bg-green shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]"
                style={{
                  width: radius * 0.52, height: radius * 0.52 * 4 / 3, marginLeft: -radius * 0.26, marginTop: -radius * 0.52 * 2 / 3,
                  transform: `rotateY(${a}deg) translateZ(${radius}px)`,
                  opacity: 0.35 + 0.65 * (depth + 1) / 2,
                  filter: `brightness(${0.55 + 0.45 * (depth + 1) / 2})`,
                  transition: "opacity 0.3s, filter 0.3s",
                }}
                aria-label={p.name[locale]}
              >
                <Image src={p.images[0]?.url ?? ""} alt="" fill sizes="240px" draggable={false} className="object-cover" />
              </Link>
            );
          })}
        </div>
        {/* floor reflection glow */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-green-deep via-green-deep/60 to-transparent" aria-hidden />
      </div>
      <div className="container-edel pb-20 text-center lg:pb-24" aria-live="polite">
        {active && (
          <Link href={href(locale, `/products/${active.slug}`)} className="inline-block">
            <p className="font-display text-2xl text-ivory">{active.name[locale]}</p>
            <p className="mt-1 text-sm text-ivory/70">{active.color.name[locale]} · <span className="font-latin">{formatPrice(active.price, locale)}</span></p>
          </Link>
        )}
        <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-gold-soft/70 [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.home.ringHint}</p>
      </div>
    </section>
  );
}
