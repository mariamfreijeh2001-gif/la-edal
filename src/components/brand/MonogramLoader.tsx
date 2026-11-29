import { Monogram } from "./Logo";

/** Signature loading state: the LE monogram breathing in gold. */
export function MonogramLoader({ label = "LA EDEL is loading", fullscreen = true }: { label?: string; fullscreen?: boolean }) {
  return (
    <div role="status" aria-label={label} className={fullscreen ? "flex min-h-[60vh] items-center justify-center" : "flex items-center justify-center py-16"}>
      <div className="animate-breathe text-gold motion-reduce:animate-none"><Monogram className="h-14 w-14" /></div>
    </div>
  );
}
