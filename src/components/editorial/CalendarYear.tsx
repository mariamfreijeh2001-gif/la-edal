import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { href } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/index";

export type YearEvent = {
  title: string; body: string; href: string; image: string;
  /** Calendar months, 1–12; a start after the end wraps the year end. */
  start: number; end: number;
  /** A short span label: "October to April", "18 December". */
  span: string;
  /** A card on its months, or a dotted line under the year for something weekly. */
  kind: "span" | "day" | "weekly";
  /** Which row the card sits on when two occasions share months. */
  row?: 1 | 2;
};

/**
 * The year as a calendar with the photographs on it. The months run from
 * October, so the season reads as one run; each occasion is a picture card
 * on the months it belongs to, and what happens every Friday is a line
 * under the year. Phones get the same four as a list with the span beside
 * each title.
 */
export function CalendarYear({ locale, months, events, note, shopLabel, startMonth = 10 }: { locale: Locale; months: string[]; events: YearEvent[]; note: string; shopLabel: string; startMonth?: number }) {
  const col = (m: number) => ((m - startMonth + 12) % 12) + 1;
  const ordered = Array.from({ length: 12 }, (_, i) => months[(startMonth - 1 + i) % 12]);
  const cards = events.filter((e) => e.kind !== "weekly");
  const weekly = events.filter((e) => e.kind === "weekly");
  return (
    <div>
      {/* ── Desktop: twelve months across, the cards on their months ── */}
      <div className="hidden md:block">
        <ol className="grid grid-cols-12 pb-3">
          {ordered.map((m, i) => <li key={m} className={cn("caps-xs text-ivory/60", i === 0 && "text-ivory")}>{m}</li>)}
        </ol>
        <div className="relative grid grid-cols-12 gap-y-3" style={{ gridTemplateRows: "repeat(2, minmax(220px, 27vh))" }}>
          {/* the month cells behind, hairlines between */}
          {Array.from({ length: 24 }, (_, i) => <span key={i} aria-hidden className="border-t border-ivory/20 [&:nth-child(12n+1)]:border-s-0 border-s border-ivory/15" style={{ gridColumn: (i % 12) + 1, gridRow: Math.floor(i / 12) + 1 }} />)}
          {cards.map((e) => {
            const s = col(e.start), en = col(e.end);
            const width = en - s + 1;
            return (
              <Link key={e.title} href={href(locale, e.href)} style={{ gridColumn: `${s} / ${en + 1}`, gridRow: e.row ?? 1 }} className="group relative z-10 flex min-w-0 flex-col overflow-hidden bg-green-deep">
                <span className="relative block min-h-0 flex-1 overflow-hidden">
                  <Image src={e.image} alt={e.title} fill sizes={`${Math.round((width / 12) * 100)}vw`} className={cn("object-cover transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-[1.03]", width <= 2 ? "object-[50%_12%]" : "object-[50%_22%]")} />
                </span>
                <span className={cn("block shrink-0 bg-green-deep text-ivory", width <= 1 ? "px-2 py-2" : "px-3 py-2.5")}>
                  <span className="caps-xs block truncate text-ivory/60">{e.span}</span>
                  <span className={cn("font-display mt-0.5 line-clamp-2 block uppercase leading-tight tracking-display", width <= 1 ? "text-[12px]" : width <= 2 ? "text-[14px]" : "text-[17px] lg:text-[19px]")}>{e.title}</span>
                </span>
              </Link>
            );
          })}
        </div>
        {weekly.map((e) => (
          <Link key={e.title} href={href(locale, e.href)} className="group mt-3 flex h-11 items-center justify-between border-y border-dotted border-ivory/50 px-3 transition-colors hover:border-ivory">
            <span className="caps-xs text-ivory">{e.title} · {e.span}</span>
            <span className="caps-xs inline-flex items-center gap-2 text-ivory/70 group-hover:text-ivory">{shopLabel}<ArrowRight className="h-4 w-4 rtl:rotate-180" /></span>
          </Link>
        ))}
        <p className="mt-3 text-xs text-ivory/50">{note}</p>
      </div>

      {/* ── Phones: the same four, in the order of the year, each with when it falls, a small photograph and a link ── */}
      <ul className="divide-y divide-ivory/20 border-y border-ivory/20 md:hidden">
        {[...cards].sort((a, b) => col(a.start) - col(b.start)).concat(weekly).map((e) => (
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
