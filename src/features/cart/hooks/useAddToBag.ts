"use client";
import { useCart } from "@/features/cart/store";
import { getColorway, variantFor } from "@/features/products/catalogue";
import type { Product, Size } from "@/types/index";

export function useAddToBag() {
  const add = useCart((s) => s.add);
  return (product: Product, colorSlug: string, size: Size, quantity = 1) => {
    const variant = variantFor(product, colorSlug, size);
    if (!variant || variant.stock <= 0) return false;
    const colorway = getColorway(product, colorSlug);
    add({
      productId: product.id,
      variantId: variant.id,
      slug: product.slug,
      colorSlug,
      size,
      quantity,
      name: product.name,
      colorName: colorway.name,
      colorHex: colorway.hex,
      price: product.price,
      image: colorway.images[0]?.url ?? product.images[0]?.url ?? "",
      maxQty: Math.min(10, variant.stock),
    });
    return true;
  };
}
