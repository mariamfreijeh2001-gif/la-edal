import { describe, expect, it } from "vitest";
import { buildOrderItems, computeTotals, generateOrderNumber } from "@/services/data/order-utils";
import { products } from "@/services/data/seed/products";
import { defaultSettings } from "@/services/data/seed/settings";
import type { CartLine } from "@/types/index";

const p = products[0];
const v = p.variants.find((x) => x.stock > 1)!;
const line = (quantity = 1): CartLine => ({ productId: p.id, variantId: v.id, slug: p.slug, colorSlug: v.colorSlug, size: v.size, quantity });
const map = new Map(products.map((x) => [x.id, x]));

describe("order utilities", () => {
  it("generates LE- order numbers without ambiguous characters", () => {
    for (let i = 0; i < 50; i++) expect(generateOrderNumber()).toMatch(/^LE-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/);
  });

  it("prices items from the catalogue, never from the client", () => {
    const r = buildOrderItems([line(2)], map);
    expect(r.ok).toBe(true);
    if (r.ok) { expect(r.items[0].unitPrice).toBe(p.price); expect(r.items[0].lineTotal).toBe(p.price * 2); }
  });

  it("merges duplicate lines and rejects quantities above stock", () => {
    const r = buildOrderItems([line(v.stock), line(1)], map);
    expect(r).toEqual({ ok: false, code: "STOCK", detail: `${p.name.en} ${v.size}` });
  });

  it("rejects mismatched variants and empty bags", () => {
    expect(buildOrderItems([], map).ok).toBe(false);
    const bad = { ...line(), size: v.size === "S" ? "M" : "S" } as CartLine;
    expect(buildOrderItems([bad], map)).toMatchObject({ ok: false, code: "PRODUCT" });
  });

  it("computes totals with the chosen delivery method", () => {
    const r = buildOrderItems([line(1)], map);
    if (!r.ok) throw new Error("expected items");
    const method = defaultSettings.shippingMethods.find((m) => m.enabled)!;
    const t = computeTotals(r.items, defaultSettings, method.id);
    expect(t).not.toBeNull();
    expect(t!.total).toBe(p.price + method.fee);
    expect(computeTotals(r.items, defaultSettings, "no-such-method")).toBeNull();
  });
});
