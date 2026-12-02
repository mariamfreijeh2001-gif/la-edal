import { describe, expect, it } from "vitest";
import { canTransition, checkDiscount, computeTotals, discountAmount, isSale, nextStatuses, shouldReturnStock } from "@/services/data/order-utils";
import { can, ROLE_PERMISSIONS } from "@/features/admin/permissions";
import { buildAdminStats, buildSalesReport, toCsv } from "@/services/data/reporting";
import { defaultSettings } from "@/services/data/seed/settings";
import { products } from "@/services/data/seed/products";
import type { DiscountCode, Order, OrderItem } from "@/types/index";

const item = (over: Partial<OrderItem> = {}): OrderItem => ({ id: "i1", productId: products[0].id, variantId: products[0].variants[0].id, sku: "SS082-DUSTY-ROSE-S", slug: "ss082", name: products[0].name, colorName: products[0].color.name, size: "S", quantity: 1, unitPrice: 100, lineTotal: 100, image: "", ...over });
const order = (over: Partial<Order> = {}): Order => ({
  id: "ord_1", number: "LE-ABC234", status: "pending", paymentStatus: "test", paymentMethod: "cod", email: "a@b.co", locale: "en",
  shippingAddress: { fullName: "A", phone: "55551234", area: "West Bay", street: "1", building: "2", country: "QA" }, shippingMethodId: "standard", shippingMethodName: { en: "Standard", ar: "" },
  items: [item()], subtotal: 100, shippingFee: 0, discountAmount: 0, total: 100, currency: "QAR", isTest: false, fulfilment: {}, timeline: [{ at: "2026-12-01T00:00:00.000Z", status: "created" }],
  createdAt: "2026-12-01T10:00:00.000Z", updatedAt: "2026-12-01T10:00:00.000Z", ...over,
});
const code = (over: Partial<DiscountCode> = {}): DiscountCode => ({ id: "d1", code: "WELCOME10", type: "percent", value: 10, minSubtotal: null, startsAt: null, endsAt: null, usageLimit: null, usedCount: 0, active: true, createdAt: "2026-12-01T00:00:00.000Z", ...over });

describe("order pipeline", () => {
  it("only moves along the allowed edges", () => {
    expect(canTransition("pending", "confirmed")).toBe(true);
    expect(canTransition("pending", "shipped")).toBe(false);
    expect(canTransition("shipped", "cancelled")).toBe(false);
    expect(canTransition("delivered", "refunded")).toBe(true);
    expect(canTransition("refunded", "pending")).toBe(false);
    expect(nextStatuses("refunded")).toEqual([]);
  });
  it("returns stock once, and never after dispatch", () => {
    expect(shouldReturnStock(order(), "cancelled")).toBe(true);
    expect(shouldReturnStock(order({ status: "shipped" }), "cancelled")).toBe(false);
    expect(shouldReturnStock(order({ status: "cancelled", timeline: [{ at: "x", status: "cancelled" }] }), "refunded")).toBe(false);
  });
  it("counts only real, live orders as sales", () => {
    expect(isSale(order())).toBe(true);
    expect(isSale(order({ isTest: true }))).toBe(false);
    expect(isSale(order({ status: "cancelled" }))).toBe(false);
  });
});

describe("discounts", () => {
  it("validates a code against its rules", () => {
    expect(checkDiscount(null, 100).ok).toBe(false);
    expect(checkDiscount(code({ active: false }), 100)).toMatchObject({ ok: false, reason: "inactive" });
    expect(checkDiscount(code({ endsAt: "2020-01-01T00:00:00.000Z" }), 100)).toMatchObject({ ok: false, reason: "expired" });
    expect(checkDiscount(code({ startsAt: "2999-01-01T00:00:00.000Z" }), 100)).toMatchObject({ ok: false, reason: "not_started" });
    expect(checkDiscount(code({ usageLimit: 1, usedCount: 1 }), 100)).toMatchObject({ ok: false, reason: "exhausted" });
    expect(checkDiscount(code({ minSubtotal: 500 }), 100)).toMatchObject({ ok: false, reason: "min_subtotal" });
    expect(checkDiscount(code(), 100).ok).toBe(true);
  });
  it("never discounts more than is owed", () => {
    expect(discountAmount(code(), 200, 20)).toBe(20);
    expect(discountAmount(code({ type: "fixed", value: 500 }), 200, 20)).toBe(200);
    expect(discountAmount(code({ type: "free_shipping" }), 200, 20)).toBe(20);
    expect(discountAmount(code({ type: "percent", value: 150 }), 200, 20)).toBe(200);
  });
  it("applies to the totals and freezes the code on the order", () => {
    const totals = computeTotals([item({ lineTotal: 300, quantity: 3 })], defaultSettings, defaultSettings.shippingMethods[0].id, code());
    expect(totals).not.toBeNull();
    expect(totals!.discountAmount).toBe(30);
    expect(totals!.total).toBe(270 + totals!.shippingFee);
    expect(totals!.discount).toMatchObject({ code: "WELCOME10", type: "percent", value: 10, amount: 30 });
  });
});

describe("permissions", () => {
  it("staff cannot manage settings or the team; only owners manage the team", () => {
    expect(can("staff", "orders.update")).toBe(true);
    expect(can("staff", "settings.edit")).toBe(false);
    expect(can("admin", "settings.edit")).toBe(true);
    expect(can("admin", "team.manage")).toBe(false);
    expect(can("owner", "team.manage")).toBe(true);
    expect(can(null, "dashboard.view")).toBe(false);
    expect(ROLE_PERMISSIONS.owner.size).toBeGreaterThan(ROLE_PERMISSIONS.admin.size);
  });
});

describe("reporting", () => {
  const orders = [order(), order({ id: "o2", number: "LE-2", isTest: true, total: 999 }), order({ id: "o3", number: "LE-3", status: "cancelled", total: 500 }), order({ id: "o4", number: "LE-4", email: "c@d.co", total: 300, subtotal: 300 })];
  it("excludes test and cancelled orders from sales and flags what needs doing", () => {
    const stats = buildAdminStats(orders, products, [], 0, 2);
    expect(stats.totalSales).toBe(400);
    expect(stats.totalOrders).toBe(4);
    expect(stats.toConfirm).toBe(3);
  });
  it("builds a day-by-day report with best sellers and customer counts", () => {
    const r = buildSalesReport({ from: "2026-12-01T00:00:00.000Z", to: "2026-12-03T00:00:00.000Z" }, orders, orders, products, 2);
    expect(r.orders).toBe(2);
    expect(r.revenue).toBe(400);
    expect(r.byDay).toHaveLength(2);
    expect(r.byDay[0]).toMatchObject({ day: "2026-12-01", orders: 2, revenue: 400 });
    expect(r.bestSellers[0].quantity).toBe(2);
    expect(r.newCustomers).toBe(2);
    expect(r.testOrders).toBe(1);
  });
  it("escapes spreadsheet formulas in CSV", () => {
    expect(toCsv([["=SUM(A1)", "a,b", 'say "hi"']])).toBe(`'=SUM(A1),"a,b","say ""hi"""`);
  });
});
