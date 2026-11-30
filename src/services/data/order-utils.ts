import type { CartLine, Order, OrderItem, OrderStatus, Product, SiteSettings } from "@/types/index";

/** Customers copy numbers from messages: ignore case, spaces and the hyphen. */
export function normaliseOrderNumber(n: string) {
  return n.replace(/[^a-z0-9]/gi, "").toUpperCase();
}
/** Canonical "LE-XXXXXX" form for a loosely typed number. */
export function formatOrderNumber(n: string) {
  const bare = normaliseOrderNumber(n);
  return bare.startsWith("LE") && bare.length === 8 ? `LE-${bare.slice(2)}` : n.trim().toUpperCase();
}

export function generateOrderNumber() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  let s = "";
  for (const b of bytes) s += alphabet[b % alphabet.length];
  return `LE-${s}`;
}

/**
 * Build order items from cart lines using *server-side* product data. Prices
 * come from the catalogue, never from the client. Returns an error code when
 * a product, variant or stock level does not allow the purchase.
 */
export function buildOrderItems(
  lines: CartLine[],
  products: Map<string, Product>,
): { ok: true; items: OrderItem[] } | { ok: false; code: "EMPTY" | "STOCK" | "PRODUCT"; detail?: string } {
  if (!lines.length) return { ok: false, code: "EMPTY" };
  const items: OrderItem[] = [];
  // Merge duplicate lines (same variant) so stock is checked once.
  const merged = new Map<string, CartLine>();
  for (const line of lines) {
    const key = line.variantId;
    const existing = merged.get(key);
    if (existing) existing.quantity += line.quantity;
    else merged.set(key, { ...line });
  }
  for (const line of merged.values()) {
    const product = products.get(line.productId);
    if (!product || product.status !== "active") return { ok: false, code: "PRODUCT", detail: line.productId };
    const variant = product.variants.find((v) => v.id === line.variantId);
    if (!variant || variant.size !== line.size || variant.colorSlug !== line.colorSlug) return { ok: false, code: "PRODUCT", detail: line.variantId };
    const colorway = product.colorways.find((c) => c.slug === variant.colorSlug) ?? product.colorways[0];
    const qty = Math.max(1, Math.min(10, Math.floor(line.quantity)));
    if (variant.stock < qty) return { ok: false, code: "STOCK", detail: `${product.name.en} ${variant.size}` };
    items.push({
      id: `${line.variantId}-${items.length + 1}`,
      productId: product.id,
      variantId: variant.id,
      sku: variant.sku,
      slug: product.slug,
      name: product.name,
      colorName: colorway.name,
      size: variant.size,
      quantity: qty,
      unitPrice: product.price,
      lineTotal: product.price * qty,
      image: colorway.images[0]?.url ?? product.images[0]?.url ?? "",
    });
  }
  return { ok: true, items };
}

/**
 * Stock goes back on the shelf once, when an order is cancelled or refunded
 * before it shipped; a second cancellation or a refund after a cancellation
 * must not double-count, and a delivered dress is not restocked automatically.
 */
export function shouldReturnStock(order: Pick<Order, "status" | "timeline">, next: OrderStatus) {
  if (next !== "cancelled" && next !== "refunded") return false;
  if (order.status === "shipped" || order.status === "delivered") return false;
  return !order.timeline.some((t) => t.status === "cancelled" || t.status === "refunded");
}

export function computeTotals(items: OrderItem[], settings: SiteSettings, shippingMethodId: string) {
  const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
  const method = settings.shippingMethods.find((m) => m.id === shippingMethodId && m.enabled);
  if (!method) return null;
  const threshold = settings.freeShippingThreshold;
  const shippingFee = threshold !== null && subtotal >= threshold ? 0 : method.fee;
  return { subtotal, shippingFee, total: subtotal + shippingFee, method };
}
