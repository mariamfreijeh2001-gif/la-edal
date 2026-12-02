import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { TodayMarker } from "@/components/editorial/TodayMarker";
import { href } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/index";

export type TimelineEvent = {
  title: string; body: string; href: string; image: string; span: string;
  /** Where the card hangs on the line, as a fraction of the season (0 = start of October, 1 = end of September). */
  at: number;
  /** A stretch of the line to draw solid, as fractions, for something that lasts months. */
  stretch?: [number, number];
  /** Above or below the line on wide screens. */
  side: "above" | "below";
};

/**
 * The season as a timeline. One line across, made of fifty-two ticks, one
 * for each Friday; the wedding months drawn solid on it; the occasions hung
 * off it as arch-topped photographs, above and below in turn, each a link.
 * The line draws itself as the chapter scrolls in. Below lg the same four
 * stand on a vertical line with a dot each.
 */
export function CalendarTimeline({ locale, months, events, note, today, startMonth = 10 }: { locale: Locale; months: string[]; events: TimelineEvent[]; note: string; today: string; startMonth?: number }) {
  const ordered = Array.from({ length: 12 }, (_, i) => months[(startMonth - 1 + i) % 12]);
  return (
    <div>
      {/* ── Wide screens ── */}
      <div className="relative hidden h-[860px] lg:block">
        {/* the line: fifty-two Fridays */}
        <div className="sd-draw absolute inset-x-0 top-1/2 flex h-px items-center justify-between" aria-hidden>
          {Array.from({ length: 52 }, (_, i) => <span key={i} className="h-2 w-px bg-ivory/45" />)}
          <span className="absolute inset-x-0 top-1/2 h-px bg-ivory/25" />
          {events.filter((e) => e.stretch).map((e) => (
            <span key={e.title} className="absolute top-1/2 h-[3px] -translate-y-1/2 bg-ivory" style={{ insetInlineStart: `${e.stretch![0] * 100}%`, width: `${(e.stretch![1] - e.stretch![0]) * 100}%` }} />
          ))}
        </div>
        <div className="absolute inset-x-0 top-1/2 h-px" aria-hidden><TodayMarker label={today} /></div>
        {/* the months under the line */}
        <ol className="absolute inset-x-0 top-1/2 mt-8 grid grid-cols-12" aria-hidden>
          {ordered.map((m) => <li key={m} className="caps-xs text-ivory/50">{m}</li>)}
        </ol>
        {/* the occasions, hung off the line */}
        {events.map((e) => (
          <div key={e.title} className={cn("sd-rise absolute w-[250px] -translate-x-1/2 rtl:translate-x-1/2", e.side === "above" ? "bottom-1/2 pb-9" : "top-1/2 pt-14")} style={{ insetInlineStart: `${e.at * 100}%` }}>
            {/* the stem and the dot */}
            <span aria-hidden className={cn("absolute start-1/2 h-9 w-px bg-ivory/50", e.side === "above" ? "bottom-0" : "top-5")} />
            <span aria-hidden className={cn("absolute start-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-ivory bg-green rtl:translate-x-1/2", e.side === "above" ? "-bottom-[5px]" : "top-[15px]")} />
            <Link href={href(locale, e.href)} className={cn("group flex flex-col items-center text-center transition-transform duration-500 ease-[var(--ease-luxe)]", e.side === "above" ? "flex-col-reverse hover:-translate-y-1" : "hover:translate-y-1")}>
              <span className="mt-3 block">
                <span className="caps-xs block text-ivory/60">{e.span}</span>
                <span className="font-display link-underline mt-1 inline-block text-[20px] uppercase leading-tight tracking-display text-ivory">{e.title}</span>
                <span className="mt-2 block text-sm text-ivory/70">{e.body}</span>
                <span className="caps-xs mt-2 inline-flex items-center gap-2 text-ivory/70 transition-colors group-hover:text-ivory"><ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" /></span>
              </span>
              <span className="arch relative block h-[240px] w-[180px] overflow-hidden bg-green-deep">
                <Image src={e.image} alt={e.title} fill sizes="180px" className="object-cover object-[50%_12%] transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-[1.04]" />
              </span>
            </Link>
          </div>
        ))}
      </div>
      <p className="hidden text-xs text-ivory/50 lg:block">{note}</p>

      {/* ── Phones and tablets: a vertical line, a dot for each ── */}
      <ol className="relative ms-2 border-s border-ivory/30 lg:hidden">
        {[...events].sort((a, b) => a.at - b.at).map((e) => (
          <li key={e.title} className="relative ps-8 pb-10 last:pb-2">
            <span aria-hidden className="absolute -start-[5px] top-2 h-2.5 w-2.5 rounded-full border border-ivory bg-green" />
            <Link href={href(locale, e.href)} className="flex items-start gap-5">
              <span className="arch relative block h-[128px] w-[96px] shrink-0 overflow-hidden bg-green-deep">
                <Image src={e.image} alt={e.title} fill sizes="96px" className="object-cover object-[50%_12%]" />
              </span>
              <span className="min-w-0 pt-1">
                <span className="caps-xs block text-ivory/60">{e.span}</span>
                <span className="font-display mt-1 block text-[18px] uppercase leading-tight tracking-display text-ivory">{e.title}</span>
                <span className="mt-2 block text-sm text-ivory/75">{e.body}</span>
                <ArrowRight className="mt-3 h-4 w-4 text-ivory rtl:rotate-180" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-ivory/50 lg:hidden">{note}</p>
    </div>
  );
}
