import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Editorial chapter marker for the homepage journey: a hairline, a Cormorant
 * numeral and the chapter title, aligned to the container. Sits on the
 * section that opens the chapter, so it inherits that section's surface.
 */
export function ChapterMark({ number, title, tone = "light", className }: { number: string; title: string; tone?: "light" | "dark"; className?: string }) {
  return (
    <div className={cn("container-edel flex items-center gap-4 pt-6 md:pt-10 lg:pt-14", className)} aria-hidden>
      <span className={cn("numeral text-lg", tone === "dark" ? "text-gold-soft" : "text-gold-ink")}>{number}</span>
      <span className={cn("h-px flex-1", tone === "dark" ? "bg-ivory/20" : "bg-line")} />
      <span className={cn("caps-xs", tone === "dark" ? "text-ivory/60" : "text-stone")}>{title}</span>
    </div>
  );
}

export function Chapter({ id, children }: { id: string; children: ReactNode }) {
  return <div id={id} className="scroll-mt-20">{children}</div>;
}
