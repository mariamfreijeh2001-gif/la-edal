import Link from "next/link";
import Image from "next/image";
import { href } from "@/lib/i18n/config";
import type { Locale } from "@/types/index";

export type TimelineEvent = {
  title: string; body: string; href: string; image: string; span: string;
  /** Where the occasion falls in the season (0 = October, 1 = end of September), for the order. */
  at: number;
};

/**
 * The phone's calendar: the four occasions on a vertical line in the order
 * of the season, a dot for each, an arch-topped photograph, the span, the
 * title and a line. (Wide screens show the four panels instead.)
 */
export function CalendarTimeline({ locale, events, note }: { locale: Locale; events: TimelineEvent[]; note: string }) {
  const sorted = [...events].sort((a, b) => a.at - b.at);
  return (
    <div>
      <ol className="relative ms-2 border-s border-ivory/30">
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
      <p className="mt-4 text-xs text-ivory/50">{note}</p>
    </div>
  );
}
