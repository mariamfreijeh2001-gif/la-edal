"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { ArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export type Occasion = { title: string; body: string; href: string; image: string };

/**
 * The occasions as a showcase, the way the houses present "by occasion":
 * one large photograph, and beside it the four occasions as a selector.
 * Choosing one (hover or tap on desktop, tap on phones) crossfades the
 * photograph and shows that occasion's line and link. On phones the
 * selector is a row above the photograph. A tablist for assistive
 * technology; the photograph is decorative.
 */
export function OccasionShowcase({ items }: { items: Occasion[] }) {
  const { locale, dict } = useI18n();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = items[active] ?? items[0];
  // On phones the row scrolls, so the chosen title is brought into view.
  useEffect(() => {
    const el = tabs.current[active];
    const row = el?.parentElement;
    if (el && row && row.scrollWidth > row.clientWidth) el.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);
  if (!current) return null;
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:gap-y-10">
      {/* The selector: a scrolling row on phones, a stacked list on desktop with the chosen one in green. */}
      <div role="tablist" aria-label={dict.home.momentsEyebrow} className="no-scrollbar -mx-5 flex min-w-0 gap-6 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:flex-col lg:gap-0 lg:divide-y lg:divide-line lg:overflow-visible lg:border-y lg:border-line lg:px-0 lg:pe-10">
        {items.map((m, i) => (
          <button
            key={m.title} ref={(n) => { tabs.current[i] = n; }} type="button" role="tab" aria-selected={i === active} id={`occasion-tab-${i}`} aria-controls="occasion-panel"
            onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
            className={cn("group flex shrink-0 items-baseline gap-4 whitespace-nowrap py-2 text-start transition-colors duration-300 lg:w-full lg:whitespace-normal lg:py-5", i === active ? "text-green" : "text-green/40 hover:text-green/70")}
          >
            <span className="numeral hidden text-sm lg:inline">0{i + 1}</span>
            <span className="font-display text-[20px] uppercase leading-tight tracking-display lg:text-[28px] xl:text-[32px]">{m.title}</span>
            <ArrowRight className={cn("ms-auto hidden h-5 w-5 shrink-0 self-center transition-all duration-300 lg:block rtl:rotate-180", i === active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 rtl:translate-x-2")} />
          </button>
        ))}
      </div>

      {/* The photograph: every image is mounted and only the chosen one is visible, so the swap is a crossfade with no reflow. */}
      <div className="sd-clip relative aspect-[4/5] min-w-0 overflow-hidden bg-ivory-deep sm:aspect-[5/4] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:aspect-[4/5]">
        {items.map((m, i) => (
          <Image key={m.title} src={m.image} alt="" fill sizes="(max-width: 1024px) 100vw, 58vw" priority={i === 0} className={cn("object-cover object-top transition-opacity duration-[600ms] ease-[var(--ease-luxe)]", i === active ? "opacity-100" : "opacity-0")} />
        ))}
        <span dir="ltr" className="numeral absolute bottom-4 end-4 bg-ivory/90 px-2.5 py-1 text-xs text-green">{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
      </div>

      <div id="occasion-panel" role="tabpanel" aria-labelledby={`occasion-tab-${active}`} className="min-w-0 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:pe-10">
        <p key={current.title} className="prose-edel max-w-sm text-stone motion-safe:animate-fade-in">{current.body}</p>
        <Link href={href(locale, current.href)} className="btn-outline mt-6">{dict.common.discoverCollection}</Link>
      </div>
    </div>
  );
}
