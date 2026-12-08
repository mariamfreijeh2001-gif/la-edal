import "server-only";
import fs from "node:fs";
import path from "node:path";
import type {
  AdminStats, AuditEntry, Category, Collection, ContactEnquiry, Customer, DiscountCode, InventoryMovement, NewsletterSubscriber,
  NotificationLogEntry, Order, Product, SiteContent, SiteSettings, TeamMember,
} from "@/types/index";
import { products as seedProducts } from "@/services/data/seed/products";
import { categories as seedCategories, collections as seedCollections } from "@/services/data/seed/categories";
import { defaultContent, defaultSettings } from "@/services/data/seed/settings";
import { buildOrderItems, canTransition, checkDiscount, computeTotals, generateOrderNumber, shouldReturnStock, normaliseOrderNumber } from "@/services/data/order-utils";
import { buildAdminStats, buildSalesReport } from "@/services/data/reporting";
import type { CreateOrderInput, CreateOrderResult, DataProvider, ListProductsOptions, OrderFilters, OrderPatch, OrderUpdateResult } from "@/services/data/provider";
import { generateId } from "@/lib/utils";
import { logger } from "@/lib/logger";

interface StoreShape {
  version: 2;
  orders: Order[];
  subscribers: NewsletterSubscriber[];
  enquiries: ContactEnquiry[];
  settings: SiteSettings | null;
  content: SiteContent | null;
  /** Products created or edited in the admin, keyed by id. */
  productOverrides: Record<string, Product>;
  /** Live stock per variant id (seed stock minus demo orders, plus adjustments). */
  stock: Record<string, number>;
  categoryOverrides: Record<string, Category>;
  collectionOverrides: Record<string, Collection>;
  discounts: DiscountCode[];
  movements: InventoryMovement[];
  audit: AuditEntry[];
  notifications: NotificationLogEntry[];
}

const STORE_DIR = path.join(process.cwd(), ".data");
const STORE_FILE = path.join(STORE_DIR, "store.json");

function emptyStore(): StoreShape {
  return { version: 2, orders: [], subscribers: [], enquiries: [], settings: null, content: null, productOverrides: {}, stock: {}, categoryOverrides: {}, collectionOverrides: {}, discounts: [], movements: [], audit: [], notifications: [] };
}

let memory: StoreShape | null = null;
let memoryMtime = 0;
let persistable = true;
const rateBuckets = new Map<string, { count: number; reset: number }>();

/**
 * Reads the JSON store. Production bundles keep a separate module instance per
 * route, so the cache is keyed on the file's modification time: any write made
 * by another route (a server action, the admin) is picked up on the next read.
 */
function load(): StoreShape {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const mtime = fs.statSync(STORE_FILE).mtimeMs;
      if (memory && mtime === memoryMtime) return memory;
      const parsed = JSON.parse(fs.readFileSync(STORE_FILE, "utf8")) as Partial<StoreShape>;
      memory = { ...emptyStore(), ...parsed, version: 2 };
      memoryMtime = mtime;
      return memory;
    }
  } catch (err) {
    if (memory) return memory;
    logger.warn("store.read_failed", { message: String(err) });
  }
  if (!memory) memory = emptyStore();
  return memory;
}

let saveCounter = 0;
/** Writes are synchronous and every mutation reads, changes and saves in one event-loop turn, so bundles never interleave; the tmp name is still unique per write. */
function save() {
  if (!memory || !persistable) return;
  try {
    fs.mkdirSync(STORE_DIR, { recursive: true });
    const tmp = `${STORE_FILE}.${process.pid}-${Date.now()}-${++saveCounter}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(memory, null, 2));
    fs.renameSync(tmp, STORE_FILE);
    memoryMtime = fs.statSync(STORE_FILE).mtimeMs;
  } catch (err) {
    // Read-only filesystems (e.g. serverless): keep data in memory for the process lifetime.
    persistable = false;
    logger.warn("store.in_memory_only", { message: (err as Error).message });
  }
}

/** Upgrade records saved before colourways existed (single colour, variants without colorSlug). */
function normalise(p: Product): Product {
  if (Array.isArray(p.colorways) && p.colorways.length) return p;
  const colorways = [{ slug: p.color.slug, name: p.color.name, hex: p.color.hex, images: p.images ?? [] }];
  return { ...p, colorways, variants: (p.variants ?? []).map((v) => ({ ...v, colorSlug: v.colorSlug || p.color.slug })) };
}
/** Orders saved before the pipeline fields existed. */
function normaliseOrder(o: Order): Order {
  return { ...o, discountAmount: o.discountAmount ?? 0, fulfilment: o.fulfilment ?? {} };
}

function withStock(p: Product, store: StoreShape): Product {
  const n = normalise(p);
  return { ...n, variants: n.variants.map((v) => ({ ...v, stock: store.stock[v.id] ?? v.stock })) };
}

function allProducts(store: StoreShape): Product[] {
  const map = new Map<string, Product>();
  for (const p of seedProducts) map.set(p.id, p);
  for (const [id, p] of Object.entries(store.productOverrides)) map.set(id, p);
  return Array.from(map.values()).map((p) => withStock(p, store));
}
function allCategories(store: StoreShape): Category[] {
  const map = new Map<string, Category>();
  for (const c of seedCategories) map.set(c.id, c);
  for (const [id, c] of Object.entries(store.categoryOverrides)) map.set(id, c);
  return Array.from(map.values()).sort((a, b) => a.sortOrder - b.sortOrder);
}
function allCollections(store: StoreShape): Collection[] {
  const map = new Map<string, Collection>();
  for (const c of seedCollections) map.set(c.id, c);
  for (const [id, c] of Object.entries(store.collectionOverrides)) map.set(id, c);
  return Array.from(map.values());
}

function sortProducts(list: Product[]) {
  return list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.createdAt.localeCompare(b.createdAt) || a.sku.localeCompare(b.sku));
}

function customersFromOrders(orders: Order[]): Customer[] {
  const map = new Map<string, Customer>();
  for (const o of [...orders].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    const key = o.email.toLowerCase();
    const counts = o.status === "cancelled" || o.status === "refunded" || o.isTest ? 0 : o.total;
    const c = map.get(key);
    if (c) {
      c.ordersCount += 1;
      c.totalSpent += counts;
      c.lastOrderAt = o.createdAt;
      c.fullName = o.shippingAddress.fullName || c.fullName;
      c.phone = o.shippingAddress.phone || c.phone;
    } else {
      map.set(key, { id: `cust_${key.replace(/[^a-z0-9]/g, "_")}`, email: o.email, fullName: o.shippingAddress.fullName, phone: o.shippingAddress.phone, locale: o.locale, ordersCount: 1, totalSpent: counts, createdAt: o.createdAt, lastOrderAt: o.createdAt });
    }
  }
  return Array.from(map.values()).sort((a, b) => (b.lastOrderAt ?? "").localeCompare(a.lastOrderAt ?? ""));
}

function filterOrders(list: Order[], filters: OrderFilters) {
  let out = list.map(normaliseOrder);
  if (filters.status && filters.status !== "all") out = out.filter((o) => o.status === filters.status);
  if (filters.paymentStatus) out = out.filter((o) => o.paymentStatus === filters.paymentStatus);
  if (filters.from) out = out.filter((o) => o.createdAt >= filters.from!);
  if (filters.to) out = out.filter((o) => o.createdAt < filters.to!);
  if (filters.includeTest === false) out = out.filter((o) => !o.isTest);
  if (filters.query) {
    const q = filters.query.toLowerCase();
    out = out.filter((o) => o.number.toLowerCase().includes(q) || o.email.includes(q) || o.shippingAddress.fullName.toLowerCase().includes(q) || o.shippingAddress.phone.includes(q) || (o.fulfilment.trackingNumber ?? "").toLowerCase().includes(q));
  }
  out.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return filters.limit ? out.slice(0, filters.limit) : out;
}

/** The demo's single administrator: the owner, signed in with the demo password. */
export const DEMO_OWNER: TeamMember = { id: "demo-admin", email: "owner@demo.local", fullName: "Demo owner", role: "owner", createdAt: "2026-11-01T00:00:00.000Z" };

export function createDemoProvider(): DataProvider {
  function recordMovement(store: StoreShape, variantId: string, delta: number, reason: string, extra: Partial<InventoryMovement> = {}) {
    const product = allProducts(store).find((p) => p.variants.some((v) => v.id === variantId));
    const variant = product?.variants.find((v) => v.id === variantId);
    store.movements.unshift({
      id: generateId("mov_"), variantId, productId: product?.id ?? "", productName: product?.name ?? { en: "", ar: "" }, sku: variant?.sku ?? "",
      colorSlug: variant?.colorSlug ?? "", size: variant?.size ?? "M", delta, balanceAfter: store.stock[variantId] ?? variant?.stock ?? null, reason,
      note: extra.note ?? null, orderId: extra.orderId ?? null, orderNumber: extra.orderNumber ?? null, actor: extra.actor ?? null, createdAt: new Date().toISOString(),
    });
    if (store.movements.length > 5000) store.movements.length = 5000;
  }

  return {
    name: "demo",

    async listProducts(opts: ListProductsOptions = {}) {
      const store = load();
      let list = allProducts(store);
      if (!opts.includeInactive) list = list.filter((p) => p.status === "active");
      if (opts.category) {
        const slugs = new Set([opts.category, ...allCategories(store).filter((c) => c.isActive && c.parentSlug === opts.category).map((c) => c.slug)]);
        list = list.filter((p) => slugs.has(p.categorySlug));
      }
      if (opts.newArrivals) list = list.filter((p) => p.newArrival);
      if (opts.featured) list = list.filter((p) => p.featured);
      return sortProducts(list);
    },
    async getProductBySlug(slug, includeInactive = false) {
      const p = allProducts(load()).find((x) => x.slug === slug);
      if (!p) return null;
      return includeInactive || p.status === "active" ? p : null;
    },
    async getProductById(id) {
      return allProducts(load()).find((x) => x.id === id) ?? null;
    },
    async upsertProduct(product) {
      const store = load();
      const now = new Date().toISOString();
      const saved = { ...product, updatedAt: now, createdAt: product.createdAt || now };
      store.productOverrides[saved.id] = saved;
      // Stock belongs to the ledger: only brand-new variants take their opening stock from the form.
      for (const v of saved.variants) {
        if (store.stock[v.id] === undefined && !seedProducts.some((sp) => sp.variants.some((sv) => sv.id === v.id))) {
          store.stock[v.id] = v.stock;
          if (v.stock > 0) recordMovement(store, v.id, v.stock, "received", { note: "Opening stock" });
        }
      }
      save();
      return withStock(saved, store);
    },
    async setProductStatus(id, status) {
      const store = load();
      const p = allProducts(store).find((x) => x.id === id);
      if (!p) return;
      store.productOverrides[id] = { ...p, status, updatedAt: new Date().toISOString() };
      save();
    },
    async findProductConflict(sku, slug, exceptId) {
      const others = allProducts(load()).filter((p) => p.id !== exceptId);
      if (others.some((p) => p.sku.toLowerCase() === sku.toLowerCase())) return "sku";
      if (others.some((p) => p.slug === slug)) return "slug";
      return null;
    },

    async listCategories(includeInactive = false) {
      const list = allCategories(load());
      return includeInactive ? list : list.filter((c) => c.isActive);
    },
    async getCategoryBySlug(slug) {
      return allCategories(load()).find((c) => c.slug === slug && c.isActive) ?? null;
    },
    async upsertCategory(category) {
      const store = load();
      store.categoryOverrides[category.id] = category;
      save();
      return category;
    },
    async listCollections(includeInactive = false) {
      const list = allCollections(load());
      return includeInactive ? list : list.filter((c) => c.isActive);
    },
    async upsertCollection(collection) {
      const store = load();
      store.collectionOverrides[collection.id] = collection;
      save();
      return collection;
    },
    async listColorOptions() {
      const active = allProducts(load()).filter((p) => p.status === "active");
      return Array.from(new Map(active.flatMap((p) => p.colorways.map((c) => [c.slug, { slug: c.slug, name: c.name, hex: c.hex }] as const))).values());
    },

    async adjustStock({ variantId, delta, reason, note, actor }) {
      const store = load();
      const product = allProducts(store).find((p) => p.variants.some((v) => v.id === variantId));
      const variant = product?.variants.find((v) => v.id === variantId);
      if (!variant) return { ok: false, code: "NOT_FOUND" };
      const next = variant.stock + delta;
      if (next < 0) return { ok: false, code: "NEGATIVE" };
      store.stock[variantId] = next;
      recordMovement(store, variantId, delta, reason, { note, actor });
      save();
      return { ok: true, balance: next };
    },
    async listInventoryMovements(filters = {}) {
      let list = [...load().movements];
      if (filters.variantId) list = list.filter((m) => m.variantId === filters.variantId);
      if (filters.productId) list = list.filter((m) => m.productId === filters.productId);
      if (filters.orderId) list = list.filter((m) => m.orderId === filters.orderId);
      return list.slice(0, filters.limit ?? 200);
    },

    async createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
      const store = load();
      const settings = { ...defaultSettings, ...(store.settings ?? {}) };
      const products = new Map(allProducts(store).map((p) => [p.id, p]));
      const built = buildOrderItems(input.lines, products);
      if (!built.ok) return built;
      let discount: DiscountCode | null = null;
      if (input.discountCode) {
        const code = store.discounts.find((d) => d.code === input.discountCode!.trim().toUpperCase()) ?? null;
        const check = checkDiscount(code, built.items.reduce((s, i) => s + i.lineTotal, 0));
        if (!check.ok) return { ok: false, code: "DISCOUNT", detail: check.reason };
        discount = check.discount;
      }
      const totals = computeTotals(built.items, settings, input.shippingMethodId, discount);
      if (!totals) return { ok: false, code: "SHIPPING" };
      const payment = settings.paymentMethods.find((m) => m.type === input.paymentMethod && m.enabled);
      if (!payment) return { ok: false, code: "PAYMENT" };

      const now = new Date().toISOString();
      let number = generateOrderNumber();
      while (store.orders.some((o) => o.number === number)) number = generateOrderNumber();
      const order: Order = {
        id: generateId("ord_"), number, status: "pending", paymentStatus: payment.live ? "unpaid" : "test", paymentMethod: input.paymentMethod,
        paymentReference: null, customerId: null, email: input.email.trim().toLowerCase(), locale: input.locale, shippingAddress: input.shippingAddress,
        shippingMethodId: totals.method.id, shippingMethodName: totals.method.name, items: built.items, subtotal: totals.subtotal, shippingFee: totals.shippingFee,
        discountAmount: totals.discountAmount, discount: totals.discount, total: totals.total, currency: "QAR", isTest: !payment.live, notes: input.notes, giftNote: input.giftNote,
        fulfilment: {}, refund: null, cancelReason: null, timeline: [{ at: now, status: "created" }, { at: now, status: "pending" }], createdAt: now, updatedAt: now,
      };
      for (const item of built.items) {
        const current = products.get(item.productId)!.variants.find((v) => v.id === item.variantId)!.stock;
        store.stock[item.variantId] = current - item.quantity;
        recordMovement(store, item.variantId, -item.quantity, "order", { orderId: order.id, orderNumber: order.number });
      }
      if (discount) discount.usedCount += 1;
      store.orders.unshift(order);
      save();
      logger.info("order.created", { number: order.number, items: order.items.length, total: order.total, provider: "demo" });
      return { ok: true, order };
    },
    async getOrderByNumber(number, email) {
      const wanted = normaliseOrderNumber(number);
      const o = load().orders.find((x) => normaliseOrderNumber(x.number) === wanted);
      if (!o) return null;
      if (email && o.email !== email.trim().toLowerCase()) return null;
      return normaliseOrder(o);
    },
    async getOrderById(id) {
      const o = load().orders.find((x) => x.id === id);
      return o ? normaliseOrder(o) : null;
    },
    async listOrders(filters: OrderFilters = {}) {
      return filterOrders(load().orders, filters);
    },
    async updateOrder(id, patch: OrderPatch): Promise<OrderUpdateResult> {
      const store = load();
      const idx = store.orders.findIndex((x) => x.id === id);
      if (idx < 0) return { ok: false, code: "NOT_FOUND" };
      const o = normaliseOrder(store.orders[idx]);
      const now = new Date().toISOString();
      if (patch.status && patch.status !== o.status) {
        if (!canTransition(o.status, patch.status)) return { ok: false, code: "TRANSITION", detail: `${o.status}->${patch.status}` };
        if (shouldReturnStock(o, patch.status)) {
          for (const item of o.items) {
            store.stock[item.variantId] = (store.stock[item.variantId] ?? 0) + item.quantity;
            recordMovement(store, item.variantId, item.quantity, "restock", { orderId: o.id, orderNumber: o.number, actor: patch.actor, note: `Order ${o.number} ${patch.status}` });
          }
        }
        o.status = patch.status;
        o.timeline.push({ at: now, status: patch.status, note: patch.note || undefined, by: patch.actor });
        if (patch.status === "shipped") o.fulfilment.shippedAt = o.fulfilment.shippedAt ?? now;
        if (patch.status === "delivered") o.fulfilment.deliveredAt = o.fulfilment.deliveredAt ?? now;
        if (patch.status === "refunded") o.refund = { ...(o.refund ?? {}), at: o.refund?.at ?? now };
      } else if (patch.note) {
        o.timeline.push({ at: now, status: "note", note: patch.note, by: patch.actor });
      }
      if (patch.paymentStatus) o.paymentStatus = patch.paymentStatus;
      if (patch.courier) o.fulfilment.courier = patch.courier;
      if (patch.trackingNumber) o.fulfilment.trackingNumber = patch.trackingNumber;
      if (patch.trackingUrl) o.fulfilment.trackingUrl = patch.trackingUrl;
      if (patch.refundReference || patch.refundAmount !== undefined) o.refund = { ...(o.refund ?? {}), reference: patch.refundReference ?? o.refund?.reference, amount: patch.refundAmount ?? o.refund?.amount };
      if (patch.cancelReason) o.cancelReason = patch.cancelReason;
      o.updatedAt = now;
      store.orders[idx] = o;
      save();
      return { ok: true, order: o };
    },

    async listDiscounts() {
      return [...load().discounts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    async getDiscountByCode(code) {
      return load().discounts.find((d) => d.code === code.trim().toUpperCase()) ?? null;
    },
    async upsertDiscount(discount) {
      const store = load();
      const i = store.discounts.findIndex((d) => d.id === discount.id);
      const saved = { ...discount, code: discount.code.trim().toUpperCase() };
      if (i >= 0) store.discounts[i] = { ...saved, usedCount: store.discounts[i].usedCount };
      else store.discounts.push(saved);
      save();
      return saved;
    },
    async deleteDiscount(id) {
      const store = load();
      store.discounts = store.discounts.filter((d) => d.id !== id);
      save();
    },

    async listCustomers(query) {
      let list = customersFromOrders(load().orders);
      if (query) {
        const q = query.toLowerCase();
        list = list.filter((c) => c.email.includes(q) || c.fullName.toLowerCase().includes(q) || (c.phone ?? "").includes(q));
      }
      return list;
    },
    async getCustomerOrders(email) {
      return load().orders.filter((o) => o.email === email.trim().toLowerCase()).map(normaliseOrder);
    },

    async subscribeNewsletter(email, locale) {
      const store = load();
      const normalised = email.trim().toLowerCase();
      if (store.subscribers.some((s) => s.email === normalised)) return { ok: true, already: true };
      store.subscribers.unshift({ id: generateId("sub_"), email: normalised, locale, consent: true, createdAt: new Date().toISOString() });
      save();
      return { ok: true };
    },
    async listSubscribers() {
      return [...load().subscribers];
    },

    async createEnquiry(input) {
      const store = load();
      const enquiry: ContactEnquiry = { ...input, id: generateId("enq_"), status: "new", createdAt: new Date().toISOString() };
      store.enquiries.unshift(enquiry);
      save();
      return enquiry;
    },
    async listEnquiries() {
      return [...load().enquiries];
    },
    async updateEnquiryStatus(id, status) {
      const store = load();
      const e = store.enquiries.find((x) => x.id === id);
      if (e) { e.status = status; save(); }
    },

    async getSettings() {
      const s = load().settings;
      return s ? { ...defaultSettings, ...s, notifications: { ...defaultSettings.notifications, ...(s.notifications ?? {}) }, inventory: { ...defaultSettings.inventory, ...(s.inventory ?? {}) } } : defaultSettings;
    },
    async updateSettings(patch) {
      const store = load();
      const current = await this.getSettings();
      store.settings = { ...current, ...patch, updatedAt: new Date().toISOString() };
      save();
      return store.settings;
    },
    async getContent() {
      return load().content ?? defaultContent;
    },
    async updateContent(patch) {
      const store = load();
      store.content = { ...(store.content ?? defaultContent), ...patch };
      save();
      return store.content;
    },

    async listTeam() {
      return [DEMO_OWNER];
    },
    async inviteTeamMember() {
      return { ok: false, message: "Team accounts need Supabase: the demo has one owner signed in with the demo password." };
    },
    async setTeamRole() {
      /* the demo owner cannot be changed */
    },
    async getAdminRole(userId) {
      return userId === DEMO_OWNER.id ? "owner" : null;
    },

    async logAudit(entry) {
      const store = load();
      store.audit.unshift({ ...entry, id: generateId("aud_"), createdAt: new Date().toISOString() });
      if (store.audit.length > 2000) store.audit.length = 2000;
      save();
    },
    async listAudit(limit = 200) {
      return load().audit.slice(0, limit);
    },
    async logNotification(entry) {
      const store = load();
      store.notifications.unshift({ ...entry, id: generateId("ntf_"), createdAt: new Date().toISOString() });
      if (store.notifications.length > 2000) store.notifications.length = 2000;
      save();
    },
    async listNotifications(filters = {}) {
      let list = load().notifications;
      if (filters.orderId) list = list.filter((n) => n.orderId === filters.orderId);
      return list.slice(0, filters.limit ?? 100);
    },
    async hitRateLimit(key, max, windowSeconds) {
      const now = Date.now();
      const b = rateBuckets.get(key);
      if (!b || b.reset < now) { rateBuckets.set(key, { count: 1, reset: now + windowSeconds * 1000 }); return true; }
      b.count += 1;
      if (rateBuckets.size > 10_000) for (const [k, v] of rateBuckets) if (v.reset < now) rateBuckets.delete(k);
      return b.count <= max;
    },

    async resetRateLimit(key) {
      rateBuckets.delete(key);
    },

    async getAdminStats(): Promise<AdminStats> {
      const store = load();
      const settings = await this.getSettings();
      return buildAdminStats(store.orders.map(normaliseOrder), allProducts(store), store.enquiries, store.subscribers.length, settings.inventory.lowStockThreshold);
    },
    async getSalesReport(range) {
      const store = load();
      const settings = await this.getSettings();
      const all = store.orders.map(normaliseOrder);
      return buildSalesReport(range, filterOrders(all, { from: range.from, to: range.to }), all, allProducts(store), settings.inventory.lowStockThreshold);
    },
  };
}
