import { Monogram } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

/** Signature loading state: the LE monogram breathing in gold. */
export function MonogramLoader({ label = "LA EDEL is loading", className }: { label?: string; className?: string }) {
  return (
    <div role="status" aria-label={label} className={cn("flex min-h-[60vh] items-center justify-center", className)}>
      <div className="animate-breathe text-gold motion-reduce:animate-none"><Monogram className="h-14 w-14" /></div>
    </div>
  );
}
