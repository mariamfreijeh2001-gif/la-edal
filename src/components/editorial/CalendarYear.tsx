"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { ArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export type YearEvent = {
  title: string; body: string; href: string; image: string;
  /** The months the occasion spans, 1–12; a start after the end wraps the year end. */
  start: number; end: number;
  /** A short span label: "October to April", "18 December". */
  span: string;
  /** How the bar is drawn: a solid span, a single marked day, or a dotted line for something weekly. */
  kind: "span" | "day" | "weekly";
};

/**
 * The year as a calendar: twelve months across, and the four occasions laid
 * on it as bars where they fall, so the reader sees when, not only what.
 * The bar under the pointer (or tapped) opens the dress for it beneath.
 * Phones get the same events as a list with the span beside each title.
 */
export function CalendarYear({ months, events, note }: { months: string[]; events: YearEvent[]; note: string }) {
  const { locale, dict } = useI18n();
  const [active, setActive] = useState(0);
  const current = events[active] ?? events[0];
  const segments = (e: YearEvent): Array<[number, number]> => (e.start <= e.end ? [[e.start, e.end]] : [[e.start, 12], [1, e.end]]);
  if (!current) return null;
  return (
    <div>
      {/* ── Desktop: the twelve months and the bars ── */}
      <div className="hidden md:block">
        <ol className="grid grid-cols-12 border-b border-ivory/25 pb-3">
          {months.map((m) => <li key={m} className="caps-xs text-ivory/60">{m}</li>)}
        </ol>
        <div className="mt-4 space-y-2.5">
          {events.map((e, i) => (
            <div key={e.title} role="button" tabIndex={0} aria-pressed={i === active} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} onKeyDown={(k) => { if (k.key === "Enter" || k.key === " ") { k.preventDefault(); setActive(i); } }} className="grid cursor-pointer grid-cols-12 gap-x-0">
              {e.kind === "weekly" ? (
                <span className={cn("col-span-12 flex h-9 items-center border-y border-dotted px-3 caps-xs transition-colors duration-300", i === active ? "border-ivory text-ivory" : "border-ivory/40 text-ivory/70 hover:border-ivory/70")}>{e.title} · {e.span}</span>
              ) : (
                segments(e).map(([s, en], j) => {
                  const width = en - s + 1;
                  const bar = cn("flex h-9 min-w-0 items-center overflow-hidden whitespace-nowrap border px-3 caps-xs transition-colors duration-300", i === active ? "border-ivory bg-ivory text-green" : "border-ivory/40 text-ivory hover:border-ivory/80", e.kind === "day" && "justify-center px-0");
                  const label = e.kind === "day" ? e.span : j === 0 ? `${e.title} · ${e.span}` : e.title;
                  // A bar narrower than three months cannot hold its words: they sit beside it, after it or, at the year's end, before it.
                  if (width < 3 && e.kind !== "day") {
                    const after = en <= 9;
                    return (
                      <span key={j} className="contents">
                        <span style={{ gridColumn: `${s} / ${en + 1}` }} className={bar} />
                        <span style={{ gridColumn: after ? `${en + 1} / ${Math.min(en + 6, 13)}` : `${Math.max(s - 5, 1)} / ${s}` }} className={cn("flex h-9 items-center whitespace-nowrap caps-xs text-ivory", after ? "ps-3" : "justify-end pe-3")}>{label}</span>
                      </span>
                    );
                  }
                  if (e.kind === "day") {
                    return (
                      <span key={j} className="contents">
                        <span style={{ gridColumn: `${Math.max(s - 5, 1)} / ${s}` }} className="flex h-9 items-center justify-end whitespace-nowrap pe-3 caps-xs text-ivory">{e.title}</span>
                        <span style={{ gridColumn: `${s} / ${en + 1}` }} className={bar}>{e.span}</span>
                      </span>
                    );
                  }
                  return <span key={j} style={{ gridColumn: `${s} / ${en + 1}` }} className={bar}>{label}</span>;
                })
              )}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ivory/50">{note}</p>
        {/* The dress for the chosen occasion */}
        <div className="mt-8 grid grid-cols-12 items-center gap-6 border-t border-ivory/25 pt-8">
          <div className="relative col-span-3 aspect-[3/4] overflow-hidden bg-green-deep lg:col-span-2">
            {events.map((e, i) => <Image key={e.title} src={e.image} alt={e.title} fill sizes="(max-width: 1024px) 25vw, 16vw" className={cn("object-cover object-[50%_18%] transition-opacity duration-500", i === active ? "opacity-100" : "opacity-0")} />)}
          </div>
          <div className="col-span-9 lg:col-span-7">
            <p className="caps-xs text-ivory/60">{current.span}</p>
            <h3 className="display-md mt-2 text-ivory">{current.title}</h3>
            <p className="prose-edel mt-3 max-w-md text-ivory/80">{current.body}</p>
            <Link href={href(locale, current.href)} className="link-underline caps-sm mt-5 inline-flex items-center gap-2 text-ivory">{dict.footer.discover}<ArrowRight className="h-4 w-4 rtl:rotate-180" /></Link>
          </div>
        </div>
      </div>

      {/* ── Phones: the same four, each with when it falls, a small photograph and a link ── */}
      <ul className="divide-y divide-ivory/20 border-y border-ivory/20 md:hidden">
        {events.map((e) => (
          <li key={e.title}>
            <Link href={href(locale, e.href)} className="flex items-center gap-4 py-3">
              <span className="relative h-20 w-16 shrink-0 overflow-hidden bg-green-deep">
                <Image src={e.image} alt={e.title} fill sizes="64px" className="object-cover object-[50%_18%]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="caps-xs block text-ivory/60">{e.span}</span>
                <span className="font-display mt-1 block text-[17px] uppercase leading-tight tracking-display text-ivory">{e.title}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-ivory rtl:rotate-180" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-ivory/50 md:hidden">{note}</p>
    </div>
  );
}
