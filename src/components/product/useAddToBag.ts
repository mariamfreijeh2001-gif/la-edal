"use client";
import { useCart } from "@/lib/store/cart";
import type { Product, Size } from "@/lib/types";

export function useAddToBag() {
  const add = useCart((s) => s.add);
  return (product: Product, size: Size, quantity = 1) => {
    const variant = product.variants.find((v) => v.size === size);
    if (!variant || variant.stock <= 0) return false;
    add({
      productId: product.id,
      variantId: variant.id,
      slug: product.slug,
      size,
      quantity,
      name: product.name,
      colorName: product.color.name,
      price: product.price,
      image: product.images[0]?.url ?? "",
      maxQty: Math.min(10, variant.stock),
    });
    return true;
  };
}
