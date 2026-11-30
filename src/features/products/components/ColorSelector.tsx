"use client";
import { useI18n } from "@/components/providers/I18nProvider";
import { colorwayInStock, stockFor } from "@/features/products/catalogue";
import { cn } from "@/lib/utils";
import type { Product, Size } from "@/types/index";

/**
 * Colour swatches. When a size is selected, colours that do not have that
 * size are shown struck through (still selectable: choosing one clears the
 * size so the customer can pick an available one).
 */
export function ColorSelector({ product, value, size, onChange, compact = false }: { product: Product; value: string; size: Size | null; onChange: (slug: string) => void; compact?: boolean }) {
  const { locale, dict } = useI18n();
  const current = product.colorways.find((c) => c.slug === value) ?? product.colorways[0];
  return (
    <div>
      {!compact && (
        <p className="field-label flex items-center gap-2">
          {dict.product.colourLabel}
          <span className="normal-case tracking-normal text-stone">— {current.name[locale]}{size && stockFor(product, current.slug, size) <= 0 ? ` · ${dict.product.notInSize.replace("{size}", size)}` : ""}</span>
        </p>
      )}
      <div className="flex flex-wrap gap-3" role="radiogroup" aria-label={dict.common.colour}>
        {product.colorways.map((c) => {
          const selected = c.slug === value;
          const anyStock = colorwayInStock(product, c.slug);
          const sizeOut = size ? stockFor(product, c.slug, size) <= 0 : false;
          const label = `${c.name[locale]}${sizeOut ? ` — ${dict.product.notInSize.replace("{size}", size ?? "")}` : !anyStock ? ` — ${dict.common.soldOut}` : ""}`;
          return (
            <button
              key={c.slug} type="button" role="radio" aria-checked={selected} aria-label={label} title={label}
              onClick={() => onChange(c.slug)}
              className={cn("relative rounded-full border-2 p-0.5 transition-all", selected ? "border-green" : "border-transparent hover:border-line", (sizeOut || !anyStock) && "opacity-70")}
            >
              <span className={cn("block rounded-full shadow-[0_0_0_1px_var(--color-line)]", compact ? "h-6 w-6" : "h-8 w-8")} style={{ backgroundColor: c.hex }} />
              {(sizeOut || !anyStock) && <span aria-hidden className="absolute left-1/2 top-1/2 h-px w-[130%] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-ivory shadow-[0_0_0_1px_rgba(31,63,52,0.6)]" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
