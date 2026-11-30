"use client";
import type { ReactNode } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** Footer link group: always open from `sm` up, collapsed by default on phones. */
export function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const wide = useMediaQuery("(min-width: 640px)", true);
  return (
    <details className="group border-t border-gold/20 sm:border-0 [&_summary::-webkit-details-marker]:hidden" open={wide}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 sm:pointer-events-none sm:py-0">
        <h3 className="font-body text-[11px] uppercase tracking-[0.22em] text-gold [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-[13px]">{title}</h3>
        <span aria-hidden className="text-gold/70 transition-transform group-open:rotate-45 sm:hidden">+</span>
      </summary>
      <div className="pb-5 sm:mt-5 sm:pb-0">{children}</div>
    </details>
  );
}
