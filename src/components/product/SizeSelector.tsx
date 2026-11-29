"use client";
import { cn } from "@/lib/utils";
import type { Product, Size } from "@/lib/types";

export function SizeSelector({ product, value, onChange, error }: { product: Product; value: Size | null; onChange: (s: Size) => void; error?: string | null }) {
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
        {product.variants.map((v) => {
          const out = v.stock <= 0;
          const selected = value === v.size;
          return (
            <button
              key={v.id} type="button" role="radio" aria-checked={selected} disabled={out}
              onClick={() => onChange(v.size)}
              className={cn(
                "relative min-w-12 border px-4 py-2.5 font-latin text-sm transition-colors",
                selected ? "border-green bg-green text-ivory" : "border-line text-green hover:border-green",
                out && "cursor-not-allowed text-stone/60 line-through hover:border-line",
              )}
            >
              {v.size}
            </button>
          );
        })}
      </div>
      {error && <p role="alert" className="mt-2 text-xs text-bordeaux">{error}</p>}
    </div>
  );
}
