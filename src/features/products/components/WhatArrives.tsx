import Image from "next/image";
import Link from "next/link";
import { Monogram } from "@/components/brand/Logo";
import { getDictionary, href } from "@/lib/i18n";
import type { Locale } from "@/types/index";
import { SHOW_SAMPLE_NOTICES } from "@/config/site";

/**
 * "What arrives": the signature packaging, shown on every product page so the
 * unboxing is part of the purchase decision, not a surprise. Static, light,
 * links to the full Experience page.
 */
export function WhatArrives({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <aside className="mt-10 border border-line bg-white/50" aria-labelledby="what-arrives">
      <div className="grid sm:grid-cols-[140px_1fr]">
        <div className="relative aspect-[4/3] bg-green-deep sm:aspect-auto">
          <Image src="/assets/packaging/reveal.webp" alt="" fill sizes="(max-width: 640px) 100vw, 140px" className="object-cover" />
        </div>
        <div className="p-6">
          <p className="eyebrow">{d.product.arrivesEyebrow}</p>
          <h2 id="what-arrives" className="mt-2 font-display text-lg text-green">{d.product.arrivesTitle}</h2>
          <ul className="mt-4 grid gap-2 text-sm text-ink/80 sm:grid-cols-2">
            {d.product.arrivesItems.map((it) => (
              <li key={it} className="flex items-start gap-2.5"><Monogram className="mt-1 h-3 w-3 shrink-0 text-gold" />{it}</li>
            ))}
          </ul>
          <Link href={href(locale, "/experience")} className="link-underline caps-xs mt-5 inline-block text-green">{d.product.arrivesLink}</Link>
          {SHOW_SAMPLE_NOTICES && <p className="mt-3 text-[11px] text-stone">{d.home.packagingNote}</p>}
        </div>
      </div>
    </aside>
  );
}
