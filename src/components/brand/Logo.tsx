import { cn } from "@/lib/utils";

type Props = { className?: string; label?: string };

/**
 * The original LA EDEL wordmark, extracted as vector artwork from the
 * Packaging System PDF (page 19). Rendered through a CSS mask so it takes
 * `currentColor` — gold on green/Bordeaux, green on light surfaces.
 */
export function Wordmark({ className, label = "LA EDEL" }: Props) {
  return (
    <span role="img" aria-label={label} className={cn("wordmark", className)} />
  );
}

/** The LE double-ring monogram (PDF pages 9 and 19). */
export function Monogram({ className, label = "LA EDEL monogram" }: Props) {
  return (
    <span role="img" aria-label={label} className={cn("monogram", className)} />
  );
}

/** Monogram above the wordmark, as on the closing page of the brand document. */
export function Lockup({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-center gap-3", className)}>
      <Monogram className="h-16 w-16" />
      <Wordmark className="h-4 w-auto" />
    </span>
  );
}
