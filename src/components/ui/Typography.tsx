import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/index";
import { formatPrice } from "@/lib/utils";

/** Section heading: eyebrow (or italic accent), display title, optional lede. */
export function SectionHeading({ eyebrow, accent, title, lede, align = "center", tone = "light", className, as: Tag = "h2" }: { eyebrow?: string; accent?: string; title: string; lede?: string; align?: "center" | "start"; tone?: "light" | "dark"; className?: string; as?: "h1" | "h2" | "h3" }) {
  const dark = tone === "dark";
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      {eyebrow && <p className={cn("eyebrow", dark && "text-ivory/60")}>{eyebrow}</p>}
      {accent && <p className={cn("accent text-xl", dark ? "text-ivory/80" : "text-stone")}>{accent}</p>}
      <Tag className={cn("display-lg mt-4", dark ? "text-ivory" : "text-green")}>{title}</Tag>
      {lede && <p className={cn("lede mt-5", dark && "text-ivory/80")}>{lede}</p>}
    </div>
  );
}

/** Price in Latin digits in both languages. */
export function Price({ amount, locale, className }: { amount: number; locale: Locale; className?: string }) {
  return <span className={cn("font-latin", className)}>{formatPrice(amount, locale)}</span>;
}

export function GoldRule({ className, center }: { className?: string; center?: boolean }) {
  return <div className={cn("gold-rule", center && "mx-auto", className)} />;
}

export function Eyebrow({ children, tone = "light", className }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return <p className={cn("eyebrow", tone === "dark" && "text-ivory/60", className)}>{children}</p>;
}
