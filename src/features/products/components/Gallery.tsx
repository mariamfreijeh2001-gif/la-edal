"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { CloseIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { cn } from "@/lib/utils";
import { useBackToClose, useEscapeKey, useScrollLock } from "@/hooks";
import { SnapCarousel } from "@/components/mobile/SnapCarousel";
import type { ProductImage } from "@/types/index";

/**
 * Phones: a swipe carousel with a "1 / 3" counter. Desktop: one view in a
 * frame that fits the screen, thumbnails beside it to switch (owner, 2 Dec
 * 2026: a stacked column made the second and third views a long scroll away),
 * the purchase panel staying put beside it. A tap or click opens the view full
 * height; a lens follows the pointer; nothing zooms on hover.
 */
export function Gallery({ images, sampleNote }: { images: ProductImage[]; sampleNote: string }) {
  const { locale, dict } = useI18n();
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [lens, setLens] = useState<{ i: number; x: number; y: number; px: number; py: number } | null>(null);
  const img = images[active] ?? images[0];

  useScrollLock(zoom);
  const closeZoom = useCallback(() => setZoom(false), []);
  useEscapeKey(zoom, closeZoom);
  useBackToClose(zoom, closeZoom);
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setActive((a) => (a + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((a) => (a - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length, zoom]);

  // A small honest caption: sample imagery on every view, or "visualised on the body" on an AI render of the gown worn.
  const caption = (i: ProductImage) => {
    const text = sampleNote || (i.kind === "worn" ? dict.product.wornNote : "");
    return text ? <span aria-hidden className="pointer-events-none absolute bottom-3 start-3 bg-ivory/85 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-stone rtl:tracking-normal">{text}</span> : null;
  };

  return (
    <>
      <div className="relative -mx-5 lg:hidden">
        <SnapCarousel
          label={dict.product.zoom}
          counter
          items={images.map((i, idx) => (
            <div key={i.id} className="relative aspect-[3/4] w-full overflow-hidden bg-ivory-deep" onClick={() => { setActive(idx); setZoom(true); }} role="button" tabIndex={0} aria-label={dict.product.zoom} onKeyDown={(e) => e.key === "Enter" && (setActive(idx), setZoom(true))}>
              <Image src={i.url} alt={i.alt[locale]} fill priority={idx === 0} loading={idx === 0 ? undefined : "lazy"} sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
              {caption(i)}
            </div>
          ))}
        />
      </div>

      {/* Desktop: one view at a time in a frame that fits the screen beside the purchase panel, the other
          views as small thumbnails at the start side; a click switches, a click on the view opens it full height. */}
      <div className="hidden gap-4 lg:flex">
        {images.length > 1 && (
          <ul className="flex w-[72px] shrink-0 flex-col gap-3" aria-label={dict.product.zoom}>
            {images.map((i, idx) => (
              <li key={i.id}>
                <button
                  type="button" aria-label={`${idx + 1} / ${images.length}`} aria-current={idx === active}
                  onClick={() => setActive(idx)} onMouseEnter={() => setActive(idx)}
                  className={cn("relative block aspect-[3/4] w-full overflow-hidden bg-ivory-deep transition-opacity", idx === active ? "ring-1 ring-green" : "opacity-60 hover:opacity-100")}
                >
                  <Image src={i.url} alt="" fill sizes="72px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="relative min-w-0 flex-1">
          <button
            type="button" aria-label={dict.product.zoom} onClick={() => setZoom(true)}
            onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setLens({ i: active, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, px: e.clientX - r.left, py: e.clientY - r.top }); }}
            onMouseLeave={() => setLens(null)}
            className="relative mx-auto block aspect-[3/4] h-[min(calc(100svh-150px),880px)] max-w-full cursor-zoom-in overflow-hidden bg-ivory-deep"
          >
            <Image key={img.id} src={img.url} alt={img.alt[locale]} fill priority sizes="(max-width: 1280px) 50vw, 660px" className="object-cover" />
            {/* A magnifying lens follows the pointer: the fabric, closer, without leaving the page. */}
            {lens && lens.i === active && (
              <span aria-hidden className="pointer-events-none absolute h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ivory/80 shadow-drawer" style={{ left: lens.px, top: lens.py, backgroundImage: `url(${img.url})`, backgroundSize: "260%", backgroundPosition: `${lens.x}% ${lens.y}%` }} />
            )}
          </button>
          {caption(img)}
        </div>
      </div>

      <div className={cn("fade-overlay fixed inset-0 z-lightbox flex items-center justify-center bg-ivory", zoom ? "is-open opacity-100" : "invisible opacity-0")} onClick={() => setZoom(false)} aria-hidden={!zoom}>
        <button type="button" aria-label={dict.nav.close} className="absolute end-5 top-5 p-2 text-green" onClick={() => setZoom(false)} tabIndex={zoom ? 0 : -1}><CloseIcon className="h-6 w-6" /></button>
        <div className="relative h-[92vh] w-full max-w-[69vh]" onClick={(e) => e.stopPropagation()}>
          {zoom && <Image src={img.url} alt={img.alt[locale]} fill sizes="100vw" className="object-contain" />}
        </div>
        {images.length > 1 && (
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-latin text-xs text-stone" aria-live="polite">{active + 1} / {images.length}</p>
        )}
      </div>
    </>
  );
}
