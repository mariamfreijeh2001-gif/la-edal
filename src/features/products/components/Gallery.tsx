"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { CloseIcon, ZoomIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { cn } from "@/lib/utils";
import { useBackToClose, useEscapeKey, useScrollLock } from "@/hooks";
import { SnapCarousel } from "@/components/mobile/SnapCarousel";
import type { ProductImage } from "@/types/index";

export function Gallery({ images, sampleNote }: { images: ProductImage[]; sampleNote: string }) {
  const { locale, dict } = useI18n();
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const img = images[active] ?? images[0];

  useScrollLock(zoom);
  const closeZoom = useCallback(() => setZoom(false), []);
  useEscapeKey(zoom, closeZoom);
  useBackToClose(zoom, closeZoom);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setActive((a) => (a + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((a) => (a - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <>
    {/* Phones: swipe through every view; the first frame shares the desktop image's `sizes` so it is downloaded once. */}
    <div className="relative -mx-5 lg:hidden">
      <SnapCarousel
        label={dict.product.zoom}
        items={images.map((i, idx) => (
          <div key={i.id} className="relative aspect-[3/4] w-full overflow-hidden bg-ivory-deep" onClick={() => { setActive(idx); setZoom(true); }} role="button" tabIndex={0} aria-label={dict.product.zoom} onKeyDown={(e) => e.key === "Enter" && (setActive(idx), setZoom(true))}>
            <Image src={i.url} alt={i.alt[locale]} fill priority={idx === 0} loading={idx === 0 ? undefined : "lazy"} sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
          </div>
        ))}
      />
      {sampleNote && <span aria-hidden className="pointer-events-none absolute bottom-9 start-3 bg-ivory/85 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-stone rtl:tracking-normal">{sampleNote}</span>}
    </div>
    <div className="hidden flex-col gap-3 lg:flex lg:flex-row-reverse lg:gap-4">
      <div className="relative w-full">
      <div
        className="group relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-ivory-deep"
        onMouseMove={onMove} onClick={() => setZoom(true)}
        role="button" aria-label={dict.product.zoom} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setZoom(true)}
      >
        {/* Only the active image is mounted (keeps the product page light); a short fade covers the change. */}
        <div key={img.id} className="absolute inset-0 animate-fade-in motion-reduce:animate-none">
          <Image
            src={img.url} alt={img.alt[locale]} fill priority={active === 0} sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.6]"
            style={{ transformOrigin: origin }}
          />
        </div>
        <span className="pointer-events-none absolute end-4 top-4 rounded-full bg-ivory/80 p-2 text-green opacity-0 transition-opacity group-hover:opacity-100"><ZoomIcon className="h-4 w-4" /></span>
      </div>
      {sampleNote && <span aria-hidden className="pointer-events-none absolute bottom-3 start-3 bg-ivory/85 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-stone rtl:tracking-normal">{sampleNote}</span>}
      </div>
      <ul className="flex gap-3 overflow-x-auto no-scrollbar lg:w-20 lg:flex-col">
        {images.map((i, idx) => (
          <li key={i.id} className="shrink-0">
            <button type="button" aria-label={i.alt[locale]} aria-current={idx === active} onClick={() => setActive(idx)} className={cn("relative block aspect-[3/4] w-16 overflow-hidden border transition-colors lg:w-20", idx === active ? "border-green" : "border-transparent hover:border-line")}>
              <Image src={i.url} alt="" fill sizes="80px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>

    </div>
      <div className={cn("fade-overlay fixed inset-0 z-lightbox flex items-center justify-center bg-green-deep/95", zoom ? "is-open opacity-100" : "invisible opacity-0")} onClick={() => setZoom(false)} aria-hidden={!zoom}>
        <button type="button" aria-label={dict.nav.close} className="absolute end-5 top-5 p-2 text-ivory" onClick={() => setZoom(false)} tabIndex={zoom ? 0 : -1}><CloseIcon className="h-7 w-7" /></button>
        <div className={cn("relative h-[92vh] w-full max-w-[70vh] transition-transform duration-500", zoom ? "scale-100" : "scale-95")} onClick={(e) => e.stopPropagation()}>
          {zoom && <Image src={img.url} alt={img.alt[locale]} fill sizes="100vw" className="object-contain" />}
        </div>
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
          {images.map((i, idx) => <button key={i.id} type="button" tabIndex={zoom ? 0 : -1} aria-label={`${idx + 1}`} onClick={(e) => { e.stopPropagation(); setActive(idx); }} className={cn("h-2 w-2 rounded-full", idx === active ? "bg-gold" : "bg-ivory/40")} />)}
        </div>
      </div>
    </>
  );
}
