import "server-only";
import type {
  AdminStats, Colorway, ContactEnquiry, Customer, NewsletterSubscriber, Order, OrderStatus, Product, ProductImage,
  ProductVariant, SiteContent, SiteSettings, Category, Collection,
} from "@/types/index";
import { ALL_SIZES } from "@/types/index";
import { supabaseAdmin } from "@/services/supabase/admin";
import { defaultContent, defaultSettings } from "@/services/data/seed/settings";
import { buildOrderItems, computeTotals, generateOrderNumber, shouldReturnStock } from "@/services/data/order-utils";
import type { CreateOrderInput, CreateOrderResult, DataProvider, ListProductsOptions, OrderFilters } from "@/services/data/provider";
import { generateId } from "@/lib/utils";
import { logger } from "@/lib/logger";

import type { CategoryRow, CollectionRow, EnquiryRow, NewsletterRow, OrderRow, OrderUpdate, ProductRow } from "@/services/supabase/types";

function toProduct(row: ProductRow): Product {
  const variants: ProductVariant[] = (row.product_variants ?? [])
    .map((v): ProductVariant => ({ id: v.id, sku: v.sku, colorSlug: v.color_slug || row.color_slug, size: v.size, stock: v.stock }))
    .sort((a: ProductVariant, b: ProductVariant) => ALL_SIZES.indexOf(a.size) - ALL_SIZES.indexOf(b.size));
  const images: ProductImage[] = (row.product_images ?? [])
    .map((i): ProductImage => ({ id: i.id, url: i.url, alt: i.alt ?? { en: "", ar: "" }, kind: i.kind as ProductImage["kind"], sortOrder: i.sort_order }))
    .sort((a: ProductImage, b: ProductImage) => a.sortOrder - b.sortOrder);
  const colorways: Colorway[] = Array.isArray(row.colorways) && row.colorways.length
    ? row.colorways
    : [{ slug: row.color_slug, name: row.color_name, hex: row.color_hex, images }];
  return {
    id: row.id,
    sku: row.sku,
    slug: row.slug,
    name: row.name,
    description: row.description,
    details: row.details ?? [],
    categoryId: row.category_id,
    categorySlug: row.categories?.slug ?? "",
    price: Number(row.price),
    compareAtPrice: row.compare_at_price === null ? null : Number(row.compare_at_price),
    currency: "QAR",
    color: { slug: colorways[0].slug, name: colorways[0].name, hex: colorways[0].hex },
    colorways,
    sizes: Array.from(new Set(variants.map((v) => v.size))),
    images: colorways[0].images ?? images,
    variants,
    featured: row.featured,
    newArrival: row.new_arrival,
    status: row.status,
    seo: { title: row.seo_title ?? { en: "", ar: "" }, description: row.seo_description ?? { en: "", ar: "" } },
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toCategory(c: CategoryRow): Category {
  const seo = c.seo_title?.en || c.seo_title?.ar
    ? { title: { en: c.seo_title.en ?? "", ar: c.seo_title.ar ?? "" }, description: { en: c.seo_description?.en ?? "", ar: c.seo_description?.ar ?? "" } }
    : undefined;
  return { id: c.id, slug: c.slug, kind: c.kind, name: c.name, description: c.description, image: c.image ?? "", heroImage: c.hero_image ?? undefined, seo, sortOrder: c.sort_order, isActive: c.is_active };
}

function toOrder(row: OrderRow): Order {
  return {
    id: row.id,
    number: row.number,
    status: row.status,
    paymentStatus: row.payment_status,
    paymentMethod: row.payment_method,
    paymentReference: row.payment_reference ?? undefined,
    customerId: row.profile_id ?? undefined,
    email: row.email,
    locale: row.locale,
    shippingAddress: row.shipping_address,
    shippingMethodId: row.shipping_method_id,
    shippingMethodName: row.shipping_method_name,
    items: (row.order_items ?? []).map((i) => ({
      id: i.id, productId: i.product_id, variantId: i.variant_id, sku: i.sku, slug: i.slug, name: i.name,
      colorName: i.color_name, size: i.size, quantity: i.quantity, unitPrice: Number(i.unit_price), lineTotal: Number(i.line_total), image: i.image,
    })),
    subtotal: Number(row.subtotal),
    shippingFee: Number(row.shipping_fee),
    total: Number(row.total),
    currency: "QAR",
    isTest: row.is_test,
    notes: row.notes ?? undefined,
    giftNote: row.gift_note ?? undefined,
    timeline: row.timeline ?? [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

const PRODUCT_SELECT = "*, categories(slug), product_variants(*), product_images(*)";

/** Unwraps a PostgREST response, logging and throwing on error so callers never render stale or empty data silently. */
function must<T>(res: { data: T; error: { message: string; code?: string } | null }, op: string): T {
  if (res.error) {
    logger.error(`supabase.${op}`, res.error, { code: res.error.code });
    throw new Error(`Database error during ${op}`);
  }
  return res.data;
}

/** PostgREST filter values must not contain reserved characters. */
const sanitiseSearch = (q: string) => q.replace(/[,.()"'\\%]/g, " ").trim().slice(0, 60);

export function createSupabaseProvider(): DataProvider {
  const db = () => supabaseAdmin();

  async function fetchProducts(opts: ListProductsOptions = {}) {
    let q = db().from("products").select(PRODUCT_SELECT);
    if (!opts.includeInactive) q = q.eq("status", "active");
    if (opts.newArrivals) q = q.eq("new_arrival", true);
    if (opts.featured) q = q.eq("featured", true);
    const data = must(await q, "listProducts");
    let list = (data ?? []).map(toProduct);
    if (opts.category) list = list.filter((p) => p.categorySlug === opts.category);
    return list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.createdAt.localeCompare(b.createdAt));
  }

  return {
    name: "supabase",
    listProducts: fetchProducts,
    async getProductBySlug(slug, includeInactive = false) {
      let q = db().from("products").select(PRODUCT_SELECT).eq("slug", slug);
      if (!includeInactive) q = q.eq("status", "active");
      const data = must(await q.maybeSingle(), "getProductBySlug");
      return data ? toProduct(data) : null;
    },
    async getProductById(id) {
      const data = must(await db().from("products").select(PRODUCT_SELECT).eq("id", id).maybeSingle(), "getProductById");
      return data ? toProduct(data) : null;
    },
    async upsertProduct(p) {
      const { error } = await db().from("products").upsert({
        id: p.id, sku: p.sku, slug: p.slug, name: p.name, description: p.description, details: p.details,
        category_id: p.categoryId, price: p.price, compare_at_price: p.compareAtPrice ?? null,
        color_slug: p.color.slug, color_name: p.color.name, color_hex: p.color.hex, colorways: p.colorways,
        featured: p.featured, new_arrival: p.newArrival, status: p.status,
        seo_title: p.seo.title, seo_description: p.seo.description,
      });
      if (error) throw error;
      must(await db().from("product_variants").delete().eq("product_id", p.id).not("id", "in", `(${p.variants.map((v) => `"${v.id}"`).join(",")})`), "upsertProduct.variants.delete");
      must(await db().from("product_variants").upsert(p.variants.map((v) => ({ id: v.id, product_id: p.id, sku: v.sku, color_slug: v.colorSlug, size: v.size, stock: v.stock }))), "upsertProduct.variants");
      must(await db().from("product_images").delete().eq("product_id", p.id), "upsertProduct.images.delete");
      if (p.images.length) must(await db().from("product_images").insert(p.images.map((i) => ({ id: i.id, product_id: p.id, url: i.url, alt: i.alt, kind: i.kind, sort_order: i.sortOrder }))), "upsertProduct.images");
      return (await this.getProductById(p.id))!;
    },
    async setProductStatus(id, status) {
      must(await db().from("products").update({ status }).eq("id", id), "setProductStatus");
    },
    async setVariantStock(_productId, variantId, stock) {
      must(await db().from("product_variants").update({ stock: Math.max(0, Math.floor(stock)) }).eq("id", variantId), "setVariantStock");
    },

    async listCategories() {
      const data = must(await db().from("categories").select("*").eq("is_active", true).order("sort_order"), "listCategories");
      return ((data ?? []) as CategoryRow[]).map(toCategory);
    },
    async getCategoryBySlug(slug) {
      const data = must(await db().from("categories").select("*").eq("slug", slug).eq("is_active", true).maybeSingle(), "getCategoryBySlug");
      return data ? toCategory(data as CategoryRow) : null;
    },
    async listColorOptions() {
      const products = await fetchProducts();
      return Array.from(new Map(products.flatMap((p) => p.colorways.map((c) => [c.slug, { slug: c.slug, name: c.name, hex: c.hex }] as const))).values());
    },
    async listCollections() {
      const data = must(await db().from("collections").select("*, collection_products(product_id)").eq("is_active", true), "listCollections");
      return ((data ?? []) as CollectionRow[]).map((c): Collection => ({ id: c.id, slug: c.slug, name: c.name, description: c.description, image: c.image ?? "", productIds: (c.collection_products ?? []).map((x) => x.product_id), isActive: c.is_active }));
    },

    async createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
      const settings = await this.getSettings();
      const ids = Array.from(new Set(input.lines.map((l) => l.productId)));
      const data = must(await db().from("products").select(PRODUCT_SELECT).in("id", ids), "createOrder.products");
      const products = new Map((data ?? []).map(toProduct).map((p) => [p.id, p]));
      const built = buildOrderItems(input.lines, products);
      if (!built.ok) return built;
      const totals = computeTotals(built.items, settings, input.shippingMethodId);
      if (!totals) return { ok: false, code: "SHIPPING" };
      const payment = settings.paymentMethods.find((m) => m.type === input.paymentMethod && m.enabled);
      if (!payment) return { ok: false, code: "PAYMENT" };

      const now = new Date().toISOString();
      const id = generateId("ord_");
      const base: Omit<Order, "number"> = {
        id, status: "pending", paymentStatus: payment.live ? "unpaid" : "test",
        paymentMethod: input.paymentMethod, paymentReference: null, customerId: null, email: input.email.trim().toLowerCase(),
        locale: input.locale, shippingAddress: input.shippingAddress, shippingMethodId: totals.method.id,
        shippingMethodName: totals.method.name, items: built.items, subtotal: totals.subtotal, shippingFee: totals.shippingFee,
        total: totals.total, currency: "QAR", isTest: !payment.live, notes: input.notes, giftNote: input.giftNote,
        timeline: [{ at: now, status: "created" }, { at: now, status: "pending" }], createdAt: now, updatedAt: now,
      };
      // The create_order() function reserves stock and writes order, items and payment atomically.
      for (let attempt = 0; attempt < 4; attempt++) {
        const number = generateOrderNumber();
        const { error } = await db().rpc("create_order", {
          p_order: {
            id, number, email: base.email, locale: base.locale, status: base.status, payment_status: base.paymentStatus,
            payment_method: base.paymentMethod, shipping_address: base.shippingAddress, shipping_method_id: base.shippingMethodId,
            shipping_method_name: base.shippingMethodName, subtotal: base.subtotal, shipping_fee: base.shippingFee, total: base.total,
            is_test: base.isTest, notes: base.notes ?? null, gift_note: base.giftNote ?? null, timeline: base.timeline,
          },
          p_items: base.items.map((i) => ({
            id: `${id}-${i.id}`, product_id: i.productId, variant_id: i.variantId, sku: i.sku, slug: i.slug, name: i.name,
            color_name: i.colorName, size: i.size, quantity: i.quantity, unit_price: i.unitPrice, line_total: i.lineTotal, image: i.image,
          })),
          p_payment: { provider: payment.provider || payment.type, method: payment.type, status: base.paymentStatus, amount: base.total },
        });
        if (!error) {
          logger.info("order.created", { number, items: base.items.length, total: base.total, provider: "supabase" });
          return { ok: true, order: { ...base, number } };
        }
        if (error.message.includes("OUT_OF_STOCK")) return { ok: false, code: "STOCK", detail: error.message.split(":")[1] };
        if (error.code === "23505") continue; // order number collision — try another
        logger.error("supabase.createOrder", error);
        throw new Error("Database error during createOrder");
      }
      throw new Error("Could not allocate an order number");
    },
    async getOrderByNumber(number, email) {
      let q = db().from("orders").select("*, order_items(*)").eq("number", number.trim().toUpperCase());
      if (email) q = q.eq("email", email.trim().toLowerCase());
      const data = must(await q.maybeSingle(), "getOrderByNumber");
      return data ? toOrder(data) : null;
    },
    async getOrderById(id) {
      const data = must(await db().from("orders").select("*, order_items(*)").eq("id", id).maybeSingle(), "getOrderById");
      return data ? toOrder(data as OrderRow) : null;
    },
    async listOrders(filters: OrderFilters = {}) {
      let q = db().from("orders").select("*, order_items(*)").order("created_at", { ascending: false });
      if (filters.status && filters.status !== "all") q = q.eq("status", filters.status);
      const term = filters.query ? sanitiseSearch(filters.query) : "";
      if (term) q = q.or(`number.ilike.%${term}%,email.ilike.%${term}%`);
      if (filters.limit) q = q.limit(filters.limit);
      const data = must(await q, "listOrders");
      return (data ?? []).map(toOrder);
    },
    async updateOrder(id, patch) {
      const existing = must(await db().from("orders").select("*, order_items(*)").eq("id", id).maybeSingle(), "updateOrder.read");
      if (!existing) return null;
      const order = toOrder(existing);
      const now = new Date().toISOString();
      const update: OrderUpdate = {};
      if (patch.status && patch.status !== order.status) {
        if (shouldReturnStock(order, patch.status)) {
          for (const item of order.items) must(await db().rpc("reserve_stock", { p_variant_id: item.variantId, p_quantity: -item.quantity, p_order_id: order.id }), "updateOrder.returnStock");
        }
        update.status = patch.status;
        update.timeline = [...order.timeline, { at: now, status: patch.status, note: patch.note }];
      } else if (patch.note) {
        update.timeline = [...order.timeline, { at: now, status: "note", note: patch.note }];
      }
      if (patch.paymentStatus) update.payment_status = patch.paymentStatus;
      const data = must(await db().from("orders").update(update).eq("id", id).select("*, order_items(*)").single(), "updateOrder.write");
      return data ? toOrder(data) : null;
    },

    async listCustomers(query) {
      const orders = await this.listOrders({ query });
      const map = new Map<string, Customer>();
      for (const o of orders) {
        const c = map.get(o.email) ?? { id: `cust_${o.email}`, email: o.email, fullName: o.shippingAddress.fullName, phone: o.shippingAddress.phone, locale: o.locale, ordersCount: 0, totalSpent: 0, createdAt: o.createdAt, lastOrderAt: o.createdAt };
        c.ordersCount += 1;
        if (o.status !== "cancelled" && o.status !== "refunded") c.totalSpent += o.total;
        map.set(o.email, c);
      }
      return Array.from(map.values());
    },
    async getCustomerOrders(email) {
      const data = must(await db().from("orders").select("*, order_items(*)").eq("email", email.trim().toLowerCase()).order("created_at", { ascending: false }), "getCustomerOrders");
      return (data ?? []).map(toOrder);
    },

    async subscribeNewsletter(email, locale) {
      const { error } = await db().from("newsletter_subscribers").insert({ email: email.trim().toLowerCase(), locale });
      if (error && error.code === "23505") return { ok: true, already: true };
      if (error) throw error;
      return { ok: true };
    },
    async listSubscribers() {
      const data = must(await db().from("newsletter_subscribers").select("*").order("created_at", { ascending: false }), "listSubscribers");
      return ((data ?? []) as NewsletterRow[]).map((s): NewsletterSubscriber => ({ id: s.id, email: s.email, locale: s.locale, consent: s.consent, createdAt: s.created_at }));
    },

    async createEnquiry(input) {
      const { data, error } = await db().from("contact_enquiries").insert({
        full_name: input.fullName, email: input.email, phone: input.phone, subject: input.subject, order_number: input.orderNumber ?? null, message: input.message, locale: input.locale,
      }).select().single();
      if (error) throw error;
      return { ...input, id: data.id, status: "new", createdAt: data.created_at };
    },
    async listEnquiries() {
      const data = must(await db().from("contact_enquiries").select("*").order("created_at", { ascending: false }), "listEnquiries");
      return ((data ?? []) as EnquiryRow[]).map((e): ContactEnquiry => ({ id: e.id, fullName: e.full_name, email: e.email, phone: e.phone, subject: e.subject, orderNumber: e.order_number ?? undefined, message: e.message, locale: e.locale, status: e.status, createdAt: e.created_at }));
    },
    async updateEnquiryStatus(id, status) {
      must(await db().from("contact_enquiries").update({ status }).eq("id", id), "updateEnquiryStatus");
    },

    async getSettings() {
      const data = must(await db().from("site_settings").select("data").eq("id", 1).maybeSingle(), "getSettings");
      return (data?.data as SiteSettings) ?? defaultSettings;
    },
    async updateSettings(patch) {
      const current = await this.getSettings();
      const next: SiteSettings = { ...current, ...patch, updatedAt: new Date().toISOString() };
      must(await db().from("site_settings").upsert({ id: 1, data: next }), "updateSettings");
      return next;
    },
    async getContent() {
      const data = must(await db().from("site_content").select("data").eq("id", 1).maybeSingle(), "getContent");
      return (data?.data as SiteContent) ?? defaultContent;
    },
    async updateContent(patch) {
      const current = await this.getContent();
      const next = { ...current, ...patch };
      must(await db().from("site_content").upsert({ id: 1, data: next }), "updateContent");
      return next;
    },

    async getAdminStats(): Promise<AdminStats> {
      const orders = await this.listOrders();
      const products = await fetchProducts({ includeInactive: false });
      const enquiries = await this.listEnquiries();
      const { count, error } = await db().from("newsletter_subscribers").select("*", { count: "exact", head: true });
      if (error) logger.warn("supabase.countSubscribers", { message: error.message });
      const live = orders.filter((o) => o.status !== "cancelled" && o.status !== "refunded");
      const statusIs = (s: OrderStatus[]) => orders.filter((o) => s.includes(o.status)).length;
      return {
        totalOrders: orders.length,
        totalSales: live.reduce((s, o) => s + o.total, 0),
        pendingOrders: statusIs(["pending", "confirmed", "processing"]),
        completedOrders: statusIs(["delivered"]),
        lowStockVariants: products.flatMap((p) => p.variants.filter((v) => v.stock <= 2).map((v) => ({ product: p.name, sku: v.sku, size: v.size, stock: v.stock }))).slice(0, 12),
        recentOrders: orders.slice(0, 6),
        recentEnquiries: enquiries.slice(0, 5),
        subscribers: count ?? 0,
      };
    },
  };
}
