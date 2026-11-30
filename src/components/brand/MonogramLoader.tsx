import { Monogram } from "@/components/brand/Logo";

/** Signature loading state: the LE monogram breathing in gold. */
export function MonogramLoader({ label = "LA EDEL is loading" }: { label?: string }) {
  return (
    <div role="status" aria-label={label} className="flex min-h-[60vh] items-center justify-center">
      <div className="animate-breathe text-gold motion-reduce:animate-none"><Monogram className="h-14 w-14" /></div>
    </div>
  );
}
