"use client";
import { useI18n } from "@/components/providers/I18nProvider";
import { stockFor } from "@/features/products/catalogue";
import { cn } from "@/lib/utils";
import { SIZES, type Product, type Size } from "@/types/index";

/** Size buttons reflect the stock of the selected colourway; sizes with no stock in that colour are struck through. */
export function SizeSelector({ product, colorSlug, value, onChange, error }: { product: Product; colorSlug: string; value: Size | null; onChange: (s: Size) => void; error?: string | null }) {
  const { dict } = useI18n();
  const sizes = SIZES.filter((s) => product.variants.some((v) => v.size === s));
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={dict.common.size}>
        {sizes.map((size) => {
          const stock = stockFor(product, colorSlug, size);
          const out = stock <= 0;
          const selected = value === size;
          const low = stock > 0 && stock <= 2;
          return (
            <button
              key={size} type="button" role="radio" aria-checked={selected} disabled={out}
              aria-label={out ? `${size} — ${dict.common.soldOut}` : low ? `${size} — ${dict.common.lowStock}` : size}
              onClick={() => onChange(size)}
              className={cn(
                "relative min-h-11 min-w-12 border px-4 py-2.5 font-latin text-sm transition-colors",
                selected ? "border-green bg-green text-ivory" : "border-line text-green hover:border-green",
                out && "cursor-not-allowed text-stone/60 line-through hover:border-line",
              )}
            >
              {size}
              {low && !selected && <span aria-hidden className="absolute -end-1 -top-1 h-2 w-2 rounded-full bg-bordeaux" />}
            </button>
          );
        })}
      </div>
      {error && <p role="alert" className="mt-2 text-xs text-bordeaux">{error}</p>}
    </div>
  );
}
