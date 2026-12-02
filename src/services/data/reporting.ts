import type { AdminStats, ContactEnquiry, Order, OrderStatus, Product, ReportRange, SalesReport } from "@/types/index";
import { ORDER_STATUSES } from "@/types/index";
import { isSale } from "@/services/data/order-utils";

/**
 * Dashboard numbers and the sales report, computed from orders and products in
 * memory. A dress house's order volume is small enough that this stays fast
 * for years; the provider only has to fetch the rows for the period.
 */
export function buildAdminStats(orders: Order[], products: Product[], enquiries: ContactEnquiry[], subscribers: number, lowStockThreshold: number): AdminStats {
  const now = Date.now();
  const since = (days: number) => new Date(now - days * 86_400_000).toISOString();
  const sales = orders.filter(isSale);
  const inPeriod = (from: string) => sales.filter((o) => o.createdAt >= from);
  const s7 = inPeriod(since(7)), s30 = inPeriod(since(30));
  const statusIs = (s: OrderStatus[]) => orders.filter((o) => s.includes(o.status)).length;
  const active = products.filter((p) => p.status === "active");
  const lowStock = active.flatMap((p) => p.variants.filter((v) => v.stock <= lowStockThreshold).map((v) => ({ product: p.name, sku: v.sku, size: v.size, stock: v.stock })));
  return {
    totalOrders: orders.length,
    totalSales: sales.reduce((s, o) => s + o.total, 0),
    pendingOrders: statusIs(["pending", "confirmed", "processing"]),
    completedOrders: statusIs(["delivered"]),
    lowStockVariants: lowStock.sort((a, b) => a.stock - b.stock).slice(0, 12),
    recentOrders: [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6),
    recentEnquiries: [...enquiries].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5),
    subscribers,
    toConfirm: statusIs(["pending"]),
    toDispatch: statusIs(["confirmed", "processing"]),
    newEnquiries: enquiries.filter((e) => e.status === "new").length,
    outOfStock: active.reduce((n, p) => n + p.variants.filter((v) => v.stock <= 0).length, 0),
    sales7d: s7.reduce((s, o) => s + o.total, 0),
    sales30d: s30.reduce((s, o) => s + o.total, 0),
    orders7d: s7.length,
    orders30d: s30.length,
  };
}

export function buildSalesReport(range: ReportRange, ordersInRange: Order[], allOrders: Order[], products: Product[], lowStockThreshold: number): SalesReport {
  const sales = ordersInRange.filter(isSale);
  const revenue = sales.reduce((s, o) => s + o.total, 0);
  const byDayMap = new Map<string, { orders: number; revenue: number }>();
  // Every day in the range appears, even with no sales, so the chart reads as a calendar.
  for (let d = new Date(range.from); d.toISOString() < range.to; d.setUTCDate(d.getUTCDate() + 1)) byDayMap.set(d.toISOString().slice(0, 10), { orders: 0, revenue: 0 });
  for (const o of sales) {
    const day = o.createdAt.slice(0, 10);
    const cur = byDayMap.get(day) ?? { orders: 0, revenue: 0 };
    cur.orders += 1; cur.revenue += o.total;
    byDayMap.set(day, cur);
  }
  const byStatus = Object.fromEntries(ORDER_STATUSES.map((s) => [s, ordersInRange.filter((o) => !o.isTest && o.status === s).length])) as Record<OrderStatus, number>;
  const sellers = new Map<string, SalesReport["bestSellers"][number]>();
  for (const o of sales) for (const it of o.items) {
    const cur = sellers.get(it.productId) ?? { productId: it.productId, slug: it.slug, name: it.name, quantity: 0, revenue: 0 };
    cur.quantity += it.quantity; cur.revenue += it.lineTotal;
    sellers.set(it.productId, cur);
  }
  // A customer is "new" in the period if their first real order ever falls inside it.
  const firstOrder = new Map<string, string>();
  for (const o of allOrders.filter(isSale)) {
    const prev = firstOrder.get(o.email);
    if (!prev || o.createdAt < prev) firstOrder.set(o.email, o.createdAt);
  }
  const emails = new Set(sales.map((o) => o.email));
  let newCustomers = 0;
  for (const e of emails) { const f = firstOrder.get(e); if (f && f >= range.from && f < range.to) newCustomers += 1; }
  const active = products.filter((p) => p.status === "active");
  return {
    range,
    orders: sales.length,
    revenue,
    averageOrderValue: sales.length ? revenue / sales.length : 0,
    itemsSold: sales.reduce((s, o) => s + o.items.reduce((n, i) => n + i.quantity, 0), 0),
    discounts: sales.reduce((s, o) => s + (o.discountAmount ?? 0), 0),
    byDay: Array.from(byDayMap, ([day, v]) => ({ day, ...v })).sort((a, b) => a.day.localeCompare(b.day)),
    byStatus,
    bestSellers: Array.from(sellers.values()).sort((a, b) => b.quantity - a.quantity || b.revenue - a.revenue).slice(0, 10),
    newCustomers,
    returningCustomers: emails.size - newCustomers,
    inventoryUnits: active.reduce((n, p) => n + p.variants.reduce((m, v) => m + v.stock, 0), 0),
    inventoryValue: active.reduce((n, p) => n + p.variants.reduce((m, v) => m + v.stock * p.price, 0), 0),
    lowStock: active.flatMap((p) => p.variants.filter((v) => v.stock <= lowStockThreshold).map((v) => ({ product: p.name, sku: v.sku, colorSlug: v.colorSlug, size: v.size, stock: v.stock }))).sort((a, b) => a.stock - b.stock),
    testOrders: ordersInRange.filter((o) => o.isTest).length,
  };
}

/** Orders as rows for a CSV export; values are escaped against spreadsheet formula injection. */
export function ordersToCsv(orders: Order[]) {
  const head = ["number", "created_at", "status", "payment_status", "payment_method", "test", "customer", "email", "phone", "area", "items", "subtotal", "shipping", "discount", "total", "courier", "tracking"];
  const rows = orders.map((o) => [
    o.number, o.createdAt, o.status, o.paymentStatus, o.paymentMethod, o.isTest ? "yes" : "no", o.shippingAddress.fullName, o.email, o.shippingAddress.phone, o.shippingAddress.area,
    o.items.map((i) => `${i.sku} x${i.quantity}`).join("; "), o.subtotal, o.shippingFee, o.discountAmount ?? 0, o.total, o.fulfilment?.courier ?? "", o.fulfilment?.trackingNumber ?? "",
  ]);
  return toCsv([head, ...rows]);
}

export function productsToCsv(products: Product[]) {
  const head = ["sku", "variant_sku", "name_en", "name_ar", "category", "colour", "size", "price", "stock", "status", "featured", "new_arrival"];
  const rows = products.flatMap((p) => p.variants.map((v) => [p.sku, v.sku, p.name.en, p.name.ar, p.categorySlug, v.colorSlug, v.size, p.price, v.stock, p.status, p.featured ? "yes" : "no", p.newArrival ? "yes" : "no"]));
  return toCsv([head, ...rows]);
}

export function toCsv(rows: Array<Array<string | number>>) {
  const cell = (v: string | number) => {
    let s = String(v ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return rows.map((r) => r.map(cell).join(",")).join("\n");
}
