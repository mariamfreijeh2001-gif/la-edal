"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { ArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * Occasions as an editorial list, not another grid of photographs: one
 * large photograph on the left that changes as the pointer moves down
 * the list of four occasions on the right (hairline rows, title, a line,
 * an arrow). On phones the photograph sits above the list.
 */
export function OccasionsList({ images }: { images: string[] }) {
  const { locale, dict } = useI18n();
  const [active, setActive] = useState(0);
  const items = dict.home.moments;
  return (
    <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-12 lg:gap-6">
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory-deep lg:col-span-5 lg:aspect-[3/4]">
        {items.map((m, i) => (
          <Image key={m.href} src={images[i % images.length]} alt={m.title} fill sizes="(max-width: 1024px) 100vw, 42vw" className={cn("object-cover transition-opacity duration-500", i === active ? "opacity-100" : "opacity-0")} priority={false} />
        ))}
        <p className="caps-xs absolute bottom-4 start-4 bg-ivory/90 px-2 py-1 text-stone">{items[active]?.title}</p>
      </div>
      <ul className="divide-y divide-line border-y border-line self-center lg:col-span-6 lg:col-start-7" onMouseLeave={() => setActive(0)}>
        {items.map((m, i) => (
          <li key={m.href}>
            <Link
              href={href(locale, m.href)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              className="group flex items-center justify-between gap-6 py-6 transition-colors duration-150 hover:text-bordeaux lg:py-7"
            >
              <span className="min-w-0">
                <span className="display-sm block text-green transition-colors duration-150 group-hover:text-bordeaux">{m.title}</span>
                <span className="mt-1.5 block text-sm text-stone">{m.body}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-stone transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
