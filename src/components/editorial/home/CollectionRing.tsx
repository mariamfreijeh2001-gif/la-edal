"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/index";

/**
 * "In the round": dresses arranged on a 3D carousel ring that turns slowly,
 * pauses on hover and can be dragged. Rotation is driven outside React
 * (refs + requestAnimationFrame writing transforms directly), so the page
 * never re-renders per frame; only the caption updates when the front
 * dress changes. Only the front-facing card is interactive.
 */
export function CollectionRing({ products }: { products: Product[] }) {
  const { locale, dict } = useI18n();
  const items = products.slice(0, 8);
  const n = items.length;
  const step = 360 / Math.max(n, 1);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const state = useRef({ angle: 0, paused: false, drag: null as null | { x: number; a: number }, radius: 420 });
  const [active, setActive] = useState(0);
  const [radius, setRadius] = useState(420);

  useEffect(() => {
    const update = () => { const r = window.innerWidth < 640 ? 200 : window.innerWidth < 1024 ? 300 : 420; state.current.radius = r; setRadius(r); };
    update(); window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = performance.now(), lastActive = -1, visible = false;
    const fronts: boolean[] = [];
    // The ring is the only continuous animation on the page, so it runs
    // only while on screen, touches the DOM once per card per frame
    // (compositor-friendly opacity; no filter), and writes the
    // accessibility attributes only when a card crosses the front.
    const paint = () => {
      const s = state.current;
      if (ringRef.current) ringRef.current.style.transform = `translate(-50%, -50%) rotateX(-6deg) rotateY(${s.angle}deg)`;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const rel = (((i * step + s.angle) % 360) + 360) % 360;
        const depth = Math.cos((rel * Math.PI) / 180);
        el.style.opacity = (0.3 + 0.7 * ((depth + 1) / 2)).toFixed(3);
        const front = depth > 0.75;
        if (fronts[i] !== front) {
          fronts[i] = front;
          el.style.pointerEvents = front ? "auto" : "none";
          el.tabIndex = front ? 0 : -1;
          el.setAttribute("aria-hidden", front ? "false" : "true");
        }
      });
      const idx = ((Math.round(-s.angle / step) % n) + n) % n;
      if (idx !== lastActive) { lastActive = idx; setActive(idx); }
    };
    const tick = (now: number) => {
      const s = state.current;
      if (!s.paused && !s.drag && !reduce) s.angle -= ((now - last) / 1000) * 6;
      last = now;
      paint();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    paint();
    const el = ringRef.current?.parentElement;
    const io = new IntersectionObserver(([e]) => {
      visible = Boolean(e?.isIntersecting);
      if (visible && !raf && !reduce) { last = performance.now(); raf = requestAnimationFrame(tick); }
      if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; }
    }, { rootMargin: "100px 0px" });
    if (el) io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [n, step]);

  const onDown = (e: React.PointerEvent) => { state.current.drag = { x: e.clientX, a: state.current.angle }; (e.currentTarget as Element).setPointerCapture?.(e.pointerId); };
  const onMove = (e: React.PointerEvent) => { const d = state.current.drag; if (d) state.current.angle = d.a + (e.clientX - d.x) * 0.4; };
  const onUp = () => { state.current.drag = null; };
  const current = items[active];
  const w = radius * 0.52, h = w * 4 / 3;

  return (
    <section className="relative overflow-hidden bg-green-deep text-ivory">
      <div className="container-edel pt-20 text-center lg:pt-24">
        <p className="eyebrow text-gold-soft">{dict.home.ringEyebrow}</p>
        <h2 className="display-md mt-4 text-ivory">{dict.home.ringTitle}</h2>
      </div>
      <div
        className="relative mx-auto mt-10 h-[420px] w-full cursor-grab select-none touch-pan-y active:cursor-grabbing sm:h-[520px] lg:h-[600px]"
        style={{ perspective: "1400px" }}
        onPointerEnter={() => { state.current.paused = true; }} onPointerLeave={() => { state.current.paused = false; onUp(); }}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
        role="group" aria-label={dict.home.ringTitle}
      >
        <div ref={ringRef} className="absolute left-1/2 top-1/2 h-0 w-0 will-change-transform" style={{ transformStyle: "preserve-3d", transform: "translate(-50%, -50%) rotateX(-6deg)" }}>
          {items.map((p, i) => (
            <Link
              key={p.id} href={href(locale, `/products/${p.slug}`)} draggable={false}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="absolute block overflow-hidden border border-gold/40 bg-green shadow-stage will-change-[transform,opacity]"
              style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
              aria-label={p.name[locale]}
            >
              <Image src={p.images[0]?.url ?? ""} alt="" fill sizes="240px" draggable={false} className="object-cover" />
            </Link>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-green-deep via-green-deep/60 to-transparent" aria-hidden />
      </div>
      <div className="container-edel min-h-[150px] pb-20 text-center lg:pb-24">
        {current && (
          <Link href={href(locale, `/products/${current.slug}`)} className="inline-block">
            <p className="font-display text-2xl text-ivory">{current.name[locale]}</p>
            <p className="mt-1 text-sm text-ivory/70">{current.color.name[locale]} · <span className="font-latin">{formatPrice(current.price, locale)}</span></p>
          </Link>
        )}
        <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-gold-soft/70 [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">{dict.home.ringHint}</p>
      </div>
    </section>
  );
}
