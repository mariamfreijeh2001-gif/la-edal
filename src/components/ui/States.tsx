import type { ReactNode } from "react";
import { Monogram } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

/** Skeleton block for loading states. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("skeleton", className)} />;
}

export function ProductCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-[3/4] w-full" />
      <Skeleton className="mt-4 h-4 w-2/3" />
      <Skeleton className="mt-2 h-3 w-1/3" />
    </div>
  );
}

/** Empty state: monogram, title, hint and an action. */
export function EmptyState({ title, hint, action, className }: { title: string; hint?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center py-20 text-center", className)}>
      <Monogram className="h-14 w-14 text-gold" />
      <p className="display-md mt-8 text-green">{title}</p>
      {hint && <p className="lede mt-4 max-w-md">{hint}</p>}
      {action && <div className="mt-10">{action}</div>}
    </div>
  );
}

/** Error state, used by error boundaries. */
export function ErrorState({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center border border-bordeaux/30 bg-bordeaux/5 px-6 py-16 text-center">
      <Monogram className="h-12 w-12 text-bordeaux" />
      <p className="mt-6 font-display text-2xl text-bordeaux">{title}</p>
      {hint && <p className="mt-3 max-w-md text-sm text-stone">{hint}</p>}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}

export function Badge({ children, tone = "ivory", className }: { children: ReactNode; tone?: "ivory" | "gold" | "bordeaux" | "green"; className?: string }) {
  const tones = { ivory: "bg-ivory/90 text-green", gold: "bg-gold/20 text-green", bordeaux: "bg-bordeaux text-ivory", green: "bg-green/10 text-green" };
  return <span className={cn("caps-xs inline-block px-2 py-1", tones[tone], className)}>{children}</span>;
}

/** Tooltip on hover/focus (CSS only). Wrap an element and pass the text; `placement="bottom"` near the top of a scroll container. */
export function Tooltip({ text, children, className, placement = "top" }: { text: string; children: ReactNode; className?: string; placement?: "top" | "bottom" }) {
  return (
    <span className={cn("group/tip relative inline-flex", className)}>
      {children}
      <span role="tooltip" className={cn("pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap border border-gold/40 bg-green px-2.5 py-1 text-[11px] text-ivory opacity-0 transition-opacity duration-300 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100", placement === "top" ? "bottom-full mb-2" : "top-full mt-2")}>{text}</span>
    </span>
  );
}
