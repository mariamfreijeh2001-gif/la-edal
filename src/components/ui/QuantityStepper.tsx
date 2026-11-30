"use client";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function QuantityStepper({ value, min = 1, max = 10, onChange, size = "md", decreaseLabel = "Decrease", increaseLabel = "Increase" }: { value: number; min?: number; max?: number; onChange: (v: number) => void; size?: "sm" | "md"; decreaseLabel?: string; increaseLabel?: string }) {
  // 44px targets on touch screens even at the small size; compact from lg.
  const pad = size === "sm" ? "p-3 lg:p-2" : "p-3";
  return (
    <div className="inline-flex items-center border border-line">
      <button type="button" aria-label={decreaseLabel} disabled={value <= min} className={cn(pad, "text-green hover:text-bordeaux disabled:opacity-40")} onClick={() => onChange(Math.max(min, value - 1))}><MinusIcon className="h-3.5 w-3.5" /></button>
      <span className={cn("text-center font-latin text-sm", size === "sm" ? "w-8" : "w-10")} aria-live="polite">{value}</span>
      <button type="button" aria-label={increaseLabel} disabled={value >= max} className={cn(pad, "text-green hover:text-bordeaux disabled:opacity-40")} onClick={() => onChange(Math.min(max, value + 1))}><PlusIcon className="h-3.5 w-3.5" /></button>
    </div>
  );
}
