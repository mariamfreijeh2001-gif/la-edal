import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { TodayMarker } from "@/components/editorial/TodayMarker";
import { href } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/index";

export type TimelineEvent = {
  title: string; body: string; href: string; image: string; span: string;
  /** Where the occasion sits on the line, as a fraction of the season (0 = start of October, 1 = end of September). */
  at: number;
  /** A stretch of the line to draw solid, as fractions, for something that lasts months. */
  stretch?: [number, number];
};

/**
 * The season as a plate from an atlas, in one screen. The line across the
 * top is the year from October, made of fifty-two ticks, one for each
 * Friday, with the wedding months and the Ramadan weeks drawn solid and a
 * Bordeaux mark where today falls. Beneath it the four occasions sit in one
 * row, each tied to its place on the line by a thin elbow of hairline, each
 * an arch-topped photograph with its span, its title and a line. Below lg
 * the same four stand on a vertical line with a dot each.
 */
export function CalendarTimeline({ locale, months, events, note, today, startMonth = 10 }: { locale: Locale; months: string[]; events: TimelineEvent[]; note: string; today: string; startMonth?: number }) {
  const ordered = Array.from({ length: 12 }, (_, i) => months[(startMonth - 1 + i) % 12]);
  const sorted = [...events].sort((a, b) => a.at - b.at);
  const n = sorted.length;
  const LINE = 0, MONTHS = 28, ELBOW = 56, DROP = 44; // vertical geometry in px: the line, the month row, the elbow's horizontal run, the drop onto the card
  return (
    <div>
      {/* ── Wide screens ── */}
      <div className="hidden lg:block">
        <div className="relative" style={{ height: MONTHS + ELBOW + DROP }}>
          {/* the line: fifty-two Fridays, the stretches, today */}
          <div className="sd-draw absolute inset-x-0 flex h-px items-center justify-between" style={{ top: LINE }} aria-hidden>
            {Array.from({ length: 52 }, (_, i) => <span key={i} className="h-2 w-px bg-ivory/45" />)}
            <span className="absolute inset-x-0 top-1/2 h-px bg-ivory/25" />
            {sorted.filter((e) => e.stretch).map((e) => (
              <span key={e.title} className="absolute top-1/2 h-[3px] -translate-y-1/2 bg-ivory" style={{ insetInlineStart: `${e.stretch![0] * 100}%`, width: `${(e.stretch![1] - e.stretch![0]) * 100}%` }} />
            ))}
          </div>
          <div className="absolute inset-x-0 h-px" style={{ top: LINE }} aria-hidden><TodayMarker label={today} /></div>
          <ol className="absolute inset-x-0 grid grid-cols-12" style={{ top: LINE + 10 }} aria-hidden>
            {ordered.map((m) => <li key={m} className="caps-xs text-ivory/50">{m}</li>)}
          </ol>
        </div>
        {/* the four, in one row, each tied to its place on the line */}
        <ul className="grid gap-6" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {sorted.map((e, i) => {
            const centre = (i + 0.5) / n;            // the card's centre, as a fraction of the row
            const dx = (e.at - centre) * 100 * n;      // the run from the card's centre to its place on the line, in percent of the card
            const total = MONTHS + ELBOW + DROP;       // the elbow climbs from the card's top edge to the line
            return (
              <li key={e.title} className="relative">
                {/* the elbow: a drop from the card, a run across, a climb to the dot on the line */}
                <span aria-hidden className="absolute start-1/2 w-px bg-ivory/45 transition-colors duration-300 group-hover:bg-ivory" style={{ top: -DROP, height: DROP }} />
                <span aria-hidden className="absolute h-px bg-ivory/45" style={{ top: -DROP, insetInlineStart: dx >= 0 ? "50%" : `calc(50% + ${dx}%)`, width: `${Math.abs(dx)}%` }} />
                <span aria-hidden className="absolute w-px bg-ivory/45" style={{ top: -total, height: total - DROP, insetInlineStart: `calc(50% + ${dx}%)` }} />
                <span aria-hidden className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ivory bg-green rtl:translate-x-1/2" style={{ top: -total, insetInlineStart: `calc(50% + ${dx}%)` }} />
                <Link href={href(locale, e.href)} className="group flex items-start gap-4 border-t border-ivory/25 pt-4">
                  <span className="arch relative block h-[136px] w-[102px] shrink-0 overflow-hidden bg-green-deep">
                    <Image src={e.image} alt={e.title} fill sizes="102px" className="object-cover object-[50%_12%] transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-[1.04]" />
                  </span>
                  <span className="min-w-0 pt-1">
                    <span className="caps-xs block text-ivory/60">{e.span}</span>
                    <span className="font-display link-underline mt-1 inline-block text-[18px] uppercase leading-tight tracking-display text-ivory xl:text-[20px]">{e.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-ivory/70">{e.body}</span>
                    <ArrowRight className="mt-3 h-4 w-4 text-ivory/70 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ivory rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-xs text-ivory/50">{note}</p>
      </div>

      {/* ── Phones and tablets: a vertical line, a dot for each ── */}
      <ol className="relative ms-2 border-s border-ivory/30 lg:hidden">
        {sorted.map((e) => (
          <li key={e.title} className="relative ps-8 pb-8 last:pb-2">
            <span aria-hidden className="absolute -start-[5px] top-2 h-2.5 w-2.5 rounded-full border border-ivory bg-green" />
            <Link href={href(locale, e.href)} className="flex items-start gap-5">
              <span className="arch relative block h-[112px] w-[84px] shrink-0 overflow-hidden bg-green-deep">
                <Image src={e.image} alt={e.title} fill sizes="84px" className="object-cover object-[50%_12%]" />
              </span>
              <span className="min-w-0 pt-1">
                <span className="caps-xs block text-ivory/60">{e.span}</span>
                <span className="font-display mt-1 block text-[18px] uppercase leading-tight tracking-display text-ivory">{e.title}</span>
                <span className="mt-2 block text-sm text-ivory/75">{e.body}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-ivory/50 lg:hidden">{note}</p>
    </div>
  );
}
