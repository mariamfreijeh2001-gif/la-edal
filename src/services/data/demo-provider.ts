import "server-only";
import fs from "node:fs";
import path from "node:path";
import type {
  AdminStats, ContactEnquiry, Customer, NewsletterSubscriber, Order, Product,
  SiteContent, SiteSettings,
} from "@/types/index";
import { products as seedProducts } from "@/services/data/seed/products";
import { categories, collections } from "@/services/data/seed/categories";
import { defaultContent, defaultSettings } from "@/services/data/seed/settings";
import { buildOrderItems, computeTotals, generateOrderNumber, shouldReturnStock, normaliseOrderNumber } from "@/services/data/order-utils";
import type { CreateOrderInput, CreateOrderResult, DataProvider, ListProductsOptions, OrderFilters } from "@/services/data/provider";
import { generateId } from "@/lib/utils";
import { logger } from "@/lib/logger";

interface StoreShape {
  version: 1;
  orders: Order[];
  subscribers: NewsletterSubscriber[];
  enquiries: ContactEnquiry[];
  settings: SiteSettings | null;
  content: SiteContent | null;
  /** Products created or edited in the admin, keyed by id. */
  productOverrides: Record<string, Product>;
  /** Live stock per variant id (seed stock minus demo orders). */
  stock: Record<string, number>;
}

const STORE_DIR = path.join(process.cwd(), ".data");
const STORE_FILE = path.join(STORE_DIR, "store.json");

function emptyStore(): StoreShape {
  return { version: 1, orders: [], subscribers: [], enquiries: [], settings: null, content: null, productOverrides: {}, stock: {} };
}

let memory: StoreShape | null = null;
let memoryMtime = 0;
let persistable = true;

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
      const parsed = JSON.parse(fs.readFileSync(STORE_FILE, "utf8")) as StoreShape;
      memory = { ...emptyStore(), ...parsed };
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

function withStock(p: Product, store: StoreShape): Product {
  const n = normalise(p);
  return {
    ...n,
    variants: n.variants.map((v) => ({ ...v, stock: store.stock[v.id] ?? v.stock })),
  };
}

function allProducts(store: StoreShape): Product[] {
  const map = new Map<string, Product>();
  for (const p of seedProducts) map.set(p.id, p);
  for (const [id, p] of Object.entries(store.productOverrides)) map.set(id, p);
  return Array.from(map.values()).map((p) => withStock(p, store));
}

function sortProducts(list: Product[]) {
  return list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.createdAt.localeCompare(b.createdAt) || a.sku.localeCompare(b.sku));
}

function customersFromOrders(orders: Order[]): Customer[] {
  const map = new Map<string, Customer>();
  for (const o of [...orders].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    const key = o.email.toLowerCase();
    const c = map.get(key);
    if (c) {
      c.ordersCount += 1;
      c.totalSpent += o.status === "cancelled" || o.status === "refunded" ? 0 : o.total;
      c.lastOrderAt = o.createdAt;
      c.fullName = o.shippingAddress.fullName || c.fullName;
      c.phone = o.shippingAddress.phone || c.phone;
    } else {
      map.set(key, {
        id: `cust_${key.replace(/[^a-z0-9]/g, "_")}`,
        email: o.email,
        fullName: o.shippingAddress.fullName,
        phone: o.shippingAddress.phone,
        locale: o.locale,
        ordersCount: 1,
        totalSpent: o.status === "cancelled" || o.status === "refunded" ? 0 : o.total,
        createdAt: o.createdAt,
        lastOrderAt: o.createdAt,
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => (b.lastOrderAt ?? "").localeCompare(a.lastOrderAt ?? ""));
}

export function createDemoProvider(): DataProvider {
  return {
    name: "demo",

    async listProducts(opts: ListProductsOptions = {}) {
      const store = load();
      let list = allProducts(store);
      if (!opts.includeInactive) list = list.filter((p) => p.status === "active");
      if (opts.category) list = list.filter((p) => p.categorySlug === opts.category);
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
      for (const v of saved.variants) store.stock[v.id] = v.stock;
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
    async setVariantStock(_productId, variantId, stock) {
      const store = load();
      store.stock[variantId] = Math.max(0, Math.floor(stock));
      save();
    },

    async listCategories() {
      return categories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
    },
    async getCategoryBySlug(slug) {
      return categories.find((c) => c.slug === slug && c.isActive) ?? null;
    },
    async listColorOptions() {
      const active = allProducts(load()).filter((p) => p.status === "active");
      return Array.from(new Map(active.flatMap((p) => p.colorways.map((c) => [c.slug, { slug: c.slug, name: c.name, hex: c.hex }] as const))).values());
    },
    async listCollections() {
      return collections.filter((c) => c.isActive);
    },

    async createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
      const store = load();
      const settings = store.settings ?? defaultSettings;
      const products = new Map(allProducts(store).map((p) => [p.id, p]));
      const built = buildOrderItems(input.lines, products);
      if (!built.ok) return built;
      const totals = computeTotals(built.items, settings, input.shippingMethodId);
      if (!totals) return { ok: false, code: "SHIPPING" };
      const payment = settings.paymentMethods.find((m) => m.type === input.paymentMethod && m.enabled);
      if (!payment) return { ok: false, code: "PAYMENT" };

      const now = new Date().toISOString();
      let number = generateOrderNumber();
      while (store.orders.some((o) => o.number === number)) number = generateOrderNumber();
      const order: Order = {
        id: generateId("ord_"),
        number,
        status: "pending",
        paymentStatus: payment.live ? "unpaid" : "test",
        paymentMethod: input.paymentMethod,
        paymentReference: null,
        customerId: null,
        email: input.email.trim().toLowerCase(),
        locale: input.locale,
        shippingAddress: input.shippingAddress,
        shippingMethodId: totals.method.id,
        shippingMethodName: totals.method.name,
        items: built.items,
        subtotal: totals.subtotal,
        shippingFee: totals.shippingFee,
        total: totals.total,
        currency: "QAR",
        isTest: !payment.live,
        notes: input.notes,
        giftNote: input.giftNote,
        timeline: [{ at: now, status: "created" }, { at: now, status: "pending" }],
        createdAt: now,
        updatedAt: now,
      };
      // Reserve stock.
      for (const item of built.items) {
        const current = products.get(item.productId)!.variants.find((v) => v.id === item.variantId)!.stock;
        store.stock[item.variantId] = current - item.quantity;
      }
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
      return o;
    },
    async getOrderById(id) {
      return load().orders.find((x) => x.id === id) ?? null;
    },
    async listOrders(filters: OrderFilters = {}) {
      let list = [...load().orders];
      if (filters.status && filters.status !== "all") list = list.filter((o) => o.status === filters.status);
      if (filters.query) {
        const q = filters.query.toLowerCase();
        list = list.filter((o) => o.number.toLowerCase().includes(q) || o.email.includes(q) || o.shippingAddress.fullName.toLowerCase().includes(q) || o.shippingAddress.phone.includes(q));
      }
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      return filters.limit ? list.slice(0, filters.limit) : list;
    },
    async updateOrder(id, patch) {
      const store = load();
      const o = store.orders.find((x) => x.id === id);
      if (!o) return null;
      const now = new Date().toISOString();
      if (patch.status && patch.status !== o.status) {
        // Return stock once, on cancellation or refund, unless the dress already left.
        if (shouldReturnStock(o, patch.status)) {
          for (const item of o.items) store.stock[item.variantId] = (store.stock[item.variantId] ?? 0) + item.quantity;
        }
        o.status = patch.status;
        o.timeline.push({ at: now, status: patch.status, note: patch.note });
      } else if (patch.note) {
        o.timeline.push({ at: now, status: "note", note: patch.note });
      }
      if (patch.paymentStatus) o.paymentStatus = patch.paymentStatus;
      o.updatedAt = now;
      save();
      return o;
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
      return load().orders.filter((o) => o.email === email.trim().toLowerCase());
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
      return load().settings ?? defaultSettings;
    },
    async updateSettings(patch) {
      const store = load();
      store.settings = { ...(store.settings ?? defaultSettings), ...patch, updatedAt: new Date().toISOString() };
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

    async getAdminStats(): Promise<AdminStats> {
      const store = load();
      const orders = store.orders;
      const live = orders.filter((o) => o.status !== "cancelled" && o.status !== "refunded");
      const lowStock = allProducts(store)
        .filter((p) => p.status === "active")
        .flatMap((p) => p.variants.filter((v) => v.stock <= 2).map((v) => ({ product: p.name, sku: v.sku, size: v.size, stock: v.stock })));
      return {
        totalOrders: orders.length,
        totalSales: live.reduce((s, o) => s + o.total, 0),
        pendingOrders: orders.filter((o) => o.status === "pending" || o.status === "confirmed" || o.status === "processing").length,
        completedOrders: orders.filter((o) => o.status === "delivered").length,
        lowStockVariants: lowStock.slice(0, 12),
        recentOrders: [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6),
        recentEnquiries: store.enquiries.slice(0, 5),
        subscribers: store.subscribers.length,
      };
    },
  };
}
