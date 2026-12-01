import Image from "next/image";
import Link from "next/link";
import { getDictionary, href } from "@/lib/i18n";
import type { Locale } from "@/types/index";
import { SHOW_SAMPLE_NOTICES } from "@/config/site";

/**
 * "What arrives": the packaging, on every product page, as a small
 * photograph and a plain list under a hairline. No card, no icons.
 */
export function WhatArrives({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <aside className="mt-10 border-t border-line pt-6" aria-labelledby="what-arrives">
      <div className="flex gap-5">
        <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden bg-ivory-deep sm:w-28">
          <Image src="/assets/packaging/reveal.webp" alt="" fill sizes="112px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <p className="eyebrow">{d.product.arrivesEyebrow}</p>
          <h2 id="what-arrives" className="display-sm mt-1 text-green">{d.product.arrivesTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone">{d.product.arrivesItems.join(" · ")}</p>
          <Link href={href(locale, "/experience")} className="link-underline caps-xs mt-3 inline-block text-green">{d.product.arrivesLink}</Link>
          {SHOW_SAMPLE_NOTICES && <p className="mt-2 text-[11px] text-stone">{d.home.packagingNote}</p>}
        </div>
      </div>
    </aside>
  );
}
