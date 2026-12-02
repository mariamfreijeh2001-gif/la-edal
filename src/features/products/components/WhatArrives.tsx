import Image from "next/image";
import Link from "next/link";
import { getDictionary, href } from "@/lib/i18n";
import type { Locale } from "@/types/index";
import { SHOW_SAMPLE_NOTICES } from "@/config/site";

/**
 * "What arrives": the packaging, on every product page, as one photograph the
 * width of the column with the plain list beneath it, under a hairline. No card,
 * no icons.
 */
export function WhatArrives({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <aside className="mt-10 border-t border-line pt-8" aria-labelledby="what-arrives">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-ivory-deep">
        <Image src="/assets/packaging/reveal.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
      </div>
      <div className="mt-5">
        <p className="eyebrow">{d.product.arrivesEyebrow}</p>
        <h2 id="what-arrives" className="display-sm mt-1 text-green">{d.product.arrivesTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-stone">{d.product.arrivesItems.join(" · ")}</p>
        <Link href={href(locale, "/about#box")} className="link-underline caps-xs mt-3 inline-block text-green">{d.product.arrivesLink}</Link>
        {SHOW_SAMPLE_NOTICES && <p className="mt-2 text-[11px] text-stone">{d.home.packagingNote}</p>}
      </div>
    </aside>
  );
}
