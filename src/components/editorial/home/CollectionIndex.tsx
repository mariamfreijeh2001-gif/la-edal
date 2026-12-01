"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n";
import { ArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export type CollectionEntry = { slug: string; title: string; body: string; count: number; image: string };

/**
 * The collections as a typographic index, the way a house lists its lines:
 * three large titles on hairline rows with the number of dresses and an
 * arrow. On a fine pointer a small photograph follows the cursor over the
 * row; on phones a small photograph sits at the end of each row.
 */
export function CollectionIndex({ entries }: { entries: CollectionEntry[] }) {
  const { locale, dict } = useI18n();
  const [hover, setHover] = useState<number | null>(null);
  const pos = useRef({ x: 0, y: 0 });
  const preview = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    pos.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (preview.current) preview.current.style.transform = `translate3d(${pos.current.x + 24}px, ${pos.current.y - 150}px, 0)`;
  };
  const countLabel = (n: number) => (n === 1 ? dict.shop.result : n === 2 ? dict.shop.resultsTwo : n <= 10 ? fmt(dict.shop.resultsFew, { count: n }) : fmt(dict.shop.results, { count: n }));
  return (
    <div className="relative" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
      <ul className="divide-y divide-line border-y border-line">
        {entries.map((c, i) => (
          <li key={c.slug}>
            <Link
              href={href(locale, `/${c.slug}`)} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
              className="group flex items-center gap-5 py-7 md:gap-10 md:py-10 lg:py-12"
            >
              <span className="numeral w-8 shrink-0 text-sm text-stone">0{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className={cn("display-lg block text-green transition-colors duration-150 md:text-[48px] lg:text-[64px]", hover !== null && hover !== i && "md:text-green/40")}>{c.title}</span>
                <span className="mt-2 block max-w-xl text-sm leading-relaxed text-stone max-md:hidden">{c.body}</span>
              </span>
              <span className="relative hidden h-24 w-[72px] shrink-0 overflow-hidden bg-ivory-deep max-md:block">
                <Image src={c.image} alt="" fill sizes="72px" className="object-cover" />
              </span>
              <span className="caps-sm hidden shrink-0 text-stone md:inline">{countLabel(c.count)}</span>
              <ArrowRight className="h-5 w-5 shrink-0 text-green transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
      {/* The photograph that follows the pointer (fine pointers only; stacked above the rows, never in the way). */}
      <div ref={preview} aria-hidden className={cn("pointer-events-none absolute left-0 top-0 z-10 hidden w-[220px] overflow-hidden bg-ivory-deep shadow-drawer transition-opacity duration-200 [@media(hover:hover)_and_(min-width:768px)]:block", hover === null ? "opacity-0" : "opacity-100")}>
        {entries.map((c, i) => (
          <div key={c.slug} className={cn("relative aspect-[3/4] w-full", hover === i ? "block" : "hidden")}>
            <Image src={c.image} alt="" fill sizes="220px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
