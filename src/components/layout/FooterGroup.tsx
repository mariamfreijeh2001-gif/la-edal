"use client";
import type { ReactNode } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** Footer link group: always open from `sm` up, collapsed by default on phones. */
export function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const wide = useMediaQuery("(min-width: 640px)", true);
  return (
    <details className="group border-t border-ivory/15 last:border-b sm:border-0 sm:last:border-0 [&_summary::-webkit-details-marker]:hidden" open={wide}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 sm:pointer-events-none sm:py-0">
        <h2 className="font-body text-[11px] uppercase tracking-[0.12em] text-ivory/60 rtl:tracking-normal rtl:text-[13px]">{title}</h2>
        <span aria-hidden className="text-ivory/60 transition-transform group-open:rotate-45 sm:hidden">+</span>
      </summary>
      <div className="pb-4 sm:mt-4 sm:pb-0">{children}</div>
    </details>
  );
}
