"use client";
import { useCart } from "@/features/cart/store";
import { getColorway, variantFor } from "@/features/products/catalogue";
import type { Product, Size } from "@/types/index";

export type AddResult = "added" | "max" | "unavailable";

/**
 * Adds a variant to the bag. Returns "max" when the bag already holds all the
 * stock (or the 10-piece limit) for that size, so the caller can say so
 * instead of showing a misleading "added" toast.
 */
export function useAddToBag() {
  const add = useCart((s) => s.add);
  const lines = useCart((s) => s.lines);
  return (product: Product, colorSlug: string, size: Size, quantity = 1, opts?: { open?: boolean }): AddResult => {
    const variant = variantFor(product, colorSlug, size);
    if (!variant || variant.stock <= 0) return "unavailable";
    const maxQty = Math.min(10, variant.stock);
    const inBag = lines.find((l) => l.variantId === variant.id)?.quantity ?? 0;
    if (inBag >= maxQty) return "max";
    const colorway = getColorway(product, colorSlug);
    add({
      productId: product.id,
      variantId: variant.id,
      slug: product.slug,
      colorSlug,
      size,
      quantity: Math.min(quantity, maxQty - inBag),
      name: product.name,
      colorName: colorway.name,
      colorHex: colorway.hex,
      price: product.price,
      image: colorway.images[0]?.url ?? product.images[0]?.url ?? "",
      maxQty,
    }, opts);
    return "added";
  };
}
