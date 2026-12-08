import "server-only";
import type {
  AdminRole, AdminStats, AuditEntry, Category, Collection, Colorway, ContactEnquiry, Customer, DiscountCode, InventoryMovement,
  NewsletterSubscriber, NotificationLogEntry, Order, Product, ProductImage, ProductVariant, SiteContent, SiteSettings, TeamMember,
} from "@/types/index";
import { ALL_SIZES } from "@/types/index";
import { supabaseAdmin } from "@/services/supabase/admin";
import { defaultContent, defaultSettings } from "@/services/data/seed/settings";
import { buildOrderItems, canTransition, checkDiscount, computeTotals, generateOrderNumber, formatOrderNumber } from "@/services/data/order-utils";
import { buildAdminStats, buildSalesReport } from "@/services/data/reporting";
import type { CreateOrderInput, CreateOrderResult, DataProvider, ListProductsOptions, OrderFilters, OrderPatch, OrderUpdateResult } from "@/services/data/provider";
import { generateId } from "@/lib/utils";
import { logger } from "@/lib/logger";
import { adminUrl } from "@/lib/admin-host";
import type { AuditRow, CategoryRow, CollectionRow, DiscountRow, EnquiryRow, MovementRow, NewsletterRow, NotificationRow, OrderRow, ProductRow, ProfileRow } from "@/services/supabase/types";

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
    id: row.id, sku: row.sku, slug: row.slug, name: row.name, description: row.description, details: row.details ?? [],
    categoryId: row.category_id, categorySlug: row.categories?.slug ?? "",
    price: Number(row.price), compareAtPrice: row.compare_at_price === null ? null : Number(row.compare_at_price), currency: "QAR",
    color: { slug: colorways[0].slug, name: colorways[0].name, hex: colorways[0].hex }, colorways,
    sizes: Array.from(new Set(variants.map((v) => v.size))), images: colorways[0].images ?? images, variants,
    featured: row.featured, newArrival: row.new_arrival, status: row.status,
    seo: { title: row.seo_title ?? { en: "", ar: "" }, description: row.seo_description ?? { en: "", ar: "" } },
    createdAt: row.created_at, updatedAt: row.updated_at,
  };
}

function toCategory(c: CategoryRow): Category {
  const seo = c.seo_title?.en || c.seo_title?.ar
    ? { title: { en: c.seo_title.en ?? "", ar: c.seo_title.ar ?? "" }, description: { en: c.seo_description?.en ?? "", ar: c.seo_description?.ar ?? "" } }
    : undefined;
  return { id: c.id, slug: c.slug, kind: c.kind, name: c.name, description: c.description, image: c.image ?? "", heroImage: c.hero_image ?? undefined, seo, sortOrder: c.sort_order, isActive: c.is_active, parentSlug: c.parent_slug ?? undefined };
}

function toOrder(row: OrderRow): Order {
  const num = (v: number | string | null | undefined) => (v === null || v === undefined ? undefined : Number(v));
  return {
    id: row.id, number: row.number, status: row.status, paymentStatus: row.payment_status, paymentMethod: row.payment_method,
    paymentReference: row.payment_reference ?? undefined, customerId: row.profile_id ?? undefined, email: row.email, locale: row.locale,
    shippingAddress: row.shipping_address, shippingMethodId: row.shipping_method_id, shippingMethodName: row.shipping_method_name,
    items: (row.order_items ?? []).map((i) => ({
      id: i.id, productId: i.product_id, variantId: i.variant_id, sku: i.sku, slug: i.slug, name: i.name,
      colorName: i.color_name, size: i.size, quantity: i.quantity, unitPrice: Number(i.unit_price), lineTotal: Number(i.line_total), image: i.image,
    })),
    subtotal: Number(row.subtotal), shippingFee: Number(row.shipping_fee), discountAmount: Number(row.discount_amount ?? 0), discount: row.discount ?? null,
    total: Number(row.total), currency: "QAR", isTest: row.is_test, notes: row.notes ?? undefined, giftNote: row.gift_note ?? undefined,
    fulfilment: { courier: row.courier ?? undefined, trackingNumber: row.tracking_number ?? undefined, trackingUrl: row.tracking_url ?? undefined, shippedAt: row.shipped_at ?? undefined, deliveredAt: row.delivered_at ?? undefined },
    refund: row.refund_reference || row.refund_amount || row.refunded_at ? { reference: row.refund_reference ?? undefined, amount: num(row.refund_amount), at: row.refunded_at ?? undefined } : null,
    cancelReason: row.cancel_reason ?? null,
    timeline: row.timeline ?? [], createdAt: row.created_at, updatedAt: row.updated_at,
  };
}

function toDiscount(d: DiscountRow): DiscountCode {
  return { id: d.id, code: d.code, type: d.type, value: Number(d.value), minSubtotal: d.min_subtotal === null ? null : Number(d.min_subtotal), startsAt: d.starts_at, endsAt: d.ends_at, usageLimit: d.usage_limit, usedCount: d.used_count, active: d.active, note: d.note ?? undefined, createdAt: d.created_at };
}

function toMovement(m: MovementRow): InventoryMovement {
  return {
    id: m.id, variantId: m.variant_id, productId: m.product_variants?.product_id ?? "", productName: m.product_variants?.products?.name ?? { en: "", ar: "" },
    sku: m.product_variants?.sku ?? "", colorSlug: m.product_variants?.color_slug ?? "", size: m.product_variants?.size ?? "M", delta: m.delta, balanceAfter: m.balance_after,
    reason: m.reason, note: m.note, orderId: m.order_id, orderNumber: m.orders?.number ?? null, actor: m.actor, createdAt: m.created_at,
  };
}

const PRODUCT_SELECT = "*, categories(slug), product_variants(*), product_images(*)";
const ORDER_SELECT = "*, order_items(*)";
const MOVEMENT_SELECT = "*, product_variants(sku, color_slug, size, product_id, products(name)), orders(number)";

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
    if (opts.category) {
      // A parent category (evening dresses) lists the gowns of the categories inside it as well as its own.
      const children = must(await db().from("categories").select("slug").eq("parent_slug", opts.category).eq("is_active", true), "listProducts.children") as Array<{ slug: string }> | null;
      const slugs = new Set([opts.category, ...(children ?? []).map((c) => c.slug)]);
      list = list.filter((p) => slugs.has(p.categorySlug));
    }
    return list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.createdAt.localeCompare(b.createdAt));
  }

  async function fetchOrders(filters: OrderFilters = {}) {
    let q = db().from("orders").select(ORDER_SELECT).order("created_at", { ascending: false });
    if (filters.status && filters.status !== "all") q = q.eq("status", filters.status);
    if (filters.paymentStatus) q = q.eq("payment_status", filters.paymentStatus);
    if (filters.from) q = q.gte("created_at", filters.from);
    if (filters.to) q = q.lt("created_at", filters.to);
    if (filters.includeTest === false) q = q.eq("is_test", false);
    const term = filters.query ? sanitiseSearch(filters.query) : "";
    if (term) q = q.or(`number.ilike.%${term}%,email.ilike.%${term}%,shipping_address->>fullName.ilike.%${term}%,shipping_address->>phone.ilike.%${term}%,tracking_number.ilike.%${term}%`);
    if (filters.limit) q = q.limit(filters.limit);
    const data = must(await q, "listOrders");
    return (data ?? []).map(toOrder);
  }

  async function getSettings(): Promise<SiteSettings> {
    const data = must(await db().from("site_settings").select("data").eq("id", 1).maybeSingle(), "getSettings");
    const s = (data?.data as Partial<SiteSettings> | undefined) ?? {};
    return { ...defaultSettings, ...s, notifications: { ...defaultSettings.notifications, ...(s.notifications ?? {}) }, inventory: { ...defaultSettings.inventory, ...(s.inventory ?? {}) } } as SiteSettings;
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
      // One transaction (migration 0010): product, variants and images together; existing stock is untouched, removed variants with order history are retired.
      must(await db().rpc("upsert_product", {
        p_product: {
          id: p.id, sku: p.sku, slug: p.slug, name: p.name, description: p.description, details: p.details,
          category_id: p.categoryId, price: p.price, compare_at_price: p.compareAtPrice ?? null,
          color_slug: p.color.slug, color_name: p.color.name, color_hex: p.color.hex, colorways: p.colorways,
          featured: p.featured, new_arrival: p.newArrival, status: p.status,
          seo_title: p.seo.title, seo_description: p.seo.description,
        },
        p_variants: p.variants.map((v) => ({ id: v.id, sku: v.sku, color_slug: v.colorSlug, size: v.size, stock: v.stock })),
        p_images: p.images.map((i) => ({ id: i.id, url: i.url, alt: i.alt, kind: i.kind, sort_order: i.sortOrder })),
      }), "upsertProduct");
      return (await this.getProductById(p.id))!;
    },
    async setProductStatus(id, status) {
      must(await db().from("products").update({ status }).eq("id", id), "setProductStatus");
    },
    async findProductConflict(sku, slug, exceptId) {
      let q = db().from("products").select("id, sku, slug").or(`sku.ilike.${sanitiseSearch(sku)},slug.eq.${sanitiseSearch(slug)}`);
      if (exceptId) q = q.neq("id", exceptId);
      const rows = must(await q, "findProductConflict") as Array<{ id: string; sku: string; slug: string }>;
      if (rows.some((r) => r.sku.toLowerCase() === sku.toLowerCase())) return "sku";
      if (rows.some((r) => r.slug === slug)) return "slug";
      return null;
    },

    async listCategories(includeInactive = false) {
      let q = db().from("categories").select("*").order("sort_order");
      if (!includeInactive) q = q.eq("is_active", true);
      const data = must(await q, "listCategories");
      return ((data ?? []) as CategoryRow[]).map(toCategory);
    },
    async getCategoryBySlug(slug) {
      const data = must(await db().from("categories").select("*").eq("slug", slug).eq("is_active", true).maybeSingle(), "getCategoryBySlug");
      return data ? toCategory(data as CategoryRow) : null;
    },
    async upsertCategory(c) {
      must(await db().from("categories").upsert({
        id: c.id, slug: c.slug, kind: c.kind, name: c.name, description: c.description, image: c.image, hero_image: c.heroImage ?? null,
        seo_title: c.seo?.title ?? {}, seo_description: c.seo?.description ?? {}, sort_order: c.sortOrder, is_active: c.isActive, parent_slug: c.parentSlug ?? null,
      }), "upsertCategory");
      return c;
    },
    async listCollections(includeInactive = false) {
      let q = db().from("collections").select("*, collection_products(product_id)");
      if (!includeInactive) q = q.eq("is_active", true);
      const data = must(await q, "listCollections");
      return ((data ?? []) as CollectionRow[]).map((c): Collection => ({ id: c.id, slug: c.slug, name: c.name, description: c.description, image: c.image ?? "", productIds: (c.collection_products ?? []).map((x) => x.product_id), isActive: c.is_active }));
    },
    async upsertCollection(c) {
      must(await db().from("collections").upsert({ id: c.id, slug: c.slug, name: c.name, description: c.description, image: c.image, is_active: c.isActive }), "upsertCollection");
      must(await db().rpc("set_collection_products", { p_collection_id: c.id, p_product_ids: c.productIds }), "upsertCollection.products");
      return c;
    },
    async listColorOptions() {
      const products = await fetchProducts();
      return Array.from(new Map(products.flatMap((p) => p.colorways.map((c) => [c.slug, { slug: c.slug, name: c.name, hex: c.hex }] as const))).values());
    },

    async adjustStock({ variantId, delta, reason, note, actor }) {
      const { data, error } = await db().rpc("adjust_stock", { p_variant_id: variantId, p_delta: delta, p_reason: reason, p_note: note ?? null, p_actor: actor ?? null, p_order_id: null });
      if (error) {
        if (error.message.includes("OUT_OF_STOCK")) return { ok: false, code: "NEGATIVE" };
        logger.error("supabase.adjustStock", error);
        throw new Error("Database error during adjustStock");
      }
      if (data === null || data === undefined) return { ok: false, code: "NOT_FOUND" };
      return { ok: true, balance: Number(data) };
    },
    async listInventoryMovements(filters = {}) {
      let q = db().from("inventory_movements").select(MOVEMENT_SELECT).order("created_at", { ascending: false }).limit(filters.limit ?? 200);
      if (filters.variantId) q = q.eq("variant_id", filters.variantId);
      if (filters.orderId) q = q.eq("order_id", filters.orderId);
      const data = must(await q, "listInventoryMovements") as MovementRow[];
      let list = (data ?? []).map(toMovement);
      if (filters.productId) list = list.filter((m) => m.productId === filters.productId);
      return list;
    },

    async createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
      const settings = await getSettings();
      const ids = Array.from(new Set(input.lines.map((l) => l.productId)));
      const data = must(await db().from("products").select(PRODUCT_SELECT).in("id", ids), "createOrder.products");
      const products = new Map((data ?? []).map(toProduct).map((p) => [p.id, p]));
      const built = buildOrderItems(input.lines, products);
      if (!built.ok) return built;
      let discount: DiscountCode | null = null;
      if (input.discountCode) {
        const code = await this.getDiscountByCode(input.discountCode);
        const check = checkDiscount(code, built.items.reduce((s, i) => s + i.lineTotal, 0));
        if (!check.ok) return { ok: false, code: "DISCOUNT", detail: check.reason };
        discount = check.discount;
      }
      const totals = computeTotals(built.items, settings, input.shippingMethodId, discount);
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
        discountAmount: totals.discountAmount, discount: totals.discount, total: totals.total, currency: "QAR", isTest: !payment.live,
        notes: input.notes, giftNote: input.giftNote, fulfilment: {}, refund: null, cancelReason: null,
        timeline: [{ at: now, status: "created" }, { at: now, status: "pending" }], createdAt: now, updatedAt: now,
      };
      // create_order() reserves stock, counts the discount use and writes order, items and payment atomically (migration 0010).
      for (let attempt = 0; attempt < 4; attempt++) {
        const number = generateOrderNumber();
        const { error } = await db().rpc("create_order", {
          p_order: {
            id, number, email: base.email, locale: base.locale, status: base.status, payment_status: base.paymentStatus,
            payment_method: base.paymentMethod, shipping_address: base.shippingAddress, shipping_method_id: base.shippingMethodId,
            shipping_method_name: base.shippingMethodName, subtotal: base.subtotal, shipping_fee: base.shippingFee,
            discount_code: base.discount?.code ?? null, discount_amount: base.discountAmount, discount: base.discount, total: base.total,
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
        if (error.message.includes("DISCOUNT_INVALID")) return { ok: false, code: "DISCOUNT", detail: "exhausted" };
        if (error.code === "23505") continue; // order number collision — try another
        logger.error("supabase.createOrder", error);
        throw new Error("Database error during createOrder");
      }
      throw new Error("Could not allocate an order number");
    },
    async getOrderByNumber(number, email) {
      let q = db().from("orders").select(ORDER_SELECT).eq("number", formatOrderNumber(number));
      if (email) q = q.eq("email", email.trim().toLowerCase());
      const data = must(await q.maybeSingle(), "getOrderByNumber");
      return data ? toOrder(data) : null;
    },
    async getOrderById(id) {
      const data = must(await db().from("orders").select(ORDER_SELECT).eq("id", id).maybeSingle(), "getOrderById");
      return data ? toOrder(data as OrderRow) : null;
    },
    listOrders: fetchOrders,
    async updateOrder(id, patch: OrderPatch): Promise<OrderUpdateResult> {
      const existing = await this.getOrderById(id);
      if (!existing) return { ok: false, code: "NOT_FOUND" };
      if (patch.status && patch.status !== existing.status && !canTransition(existing.status, patch.status)) return { ok: false, code: "TRANSITION", detail: `${existing.status}->${patch.status}` };
      // update_order_status() checks the pipeline again, returns stock once and writes the fields and the timeline in one transaction.
      const { error } = await db().rpc("update_order_status", {
        p_order_id: id, p_status: patch.status ?? null, p_note: patch.note ?? null, p_actor: patch.actor ?? null,
        p_fields: {
          payment_status: patch.paymentStatus ?? null, courier: patch.courier ?? null, tracking_number: patch.trackingNumber ?? null, tracking_url: patch.trackingUrl ?? null,
          refund_reference: patch.refundReference ?? null, refund_amount: patch.refundAmount ?? null, cancel_reason: patch.cancelReason ?? null,
        },
      });
      if (error) {
        if (error.message.includes("TRANSITION_NOT_ALLOWED")) return { ok: false, code: "TRANSITION", detail: error.message.split(":")[1] };
        if (error.message.includes("OUT_OF_STOCK")) return { ok: false, code: "STOCK" };
        logger.error("supabase.updateOrder", error);
        throw new Error("Database error during updateOrder");
      }
      return { ok: true, order: (await this.getOrderById(id))! };
    },

    async listDiscounts() {
      const data = must(await db().from("discount_codes").select("*").order("created_at", { ascending: false }), "listDiscounts");
      return ((data ?? []) as DiscountRow[]).map(toDiscount);
    },
    async getDiscountByCode(code) {
      const data = must(await db().from("discount_codes").select("*").eq("code", code.trim().toUpperCase()).maybeSingle(), "getDiscountByCode");
      return data ? toDiscount(data as DiscountRow) : null;
    },
    async upsertDiscount(d) {
      must(await db().from("discount_codes").upsert({
        id: d.id, code: d.code.trim().toUpperCase(), type: d.type, value: d.value, min_subtotal: d.minSubtotal, starts_at: d.startsAt, ends_at: d.endsAt,
        usage_limit: d.usageLimit, active: d.active, note: d.note ?? null,
      }), "upsertDiscount");
      return (await this.getDiscountByCode(d.code))!;
    },
    async deleteDiscount(id) {
      must(await db().from("discount_codes").delete().eq("id", id), "deleteDiscount");
    },

    async listCustomers(query) {
      const orders = await fetchOrders({ query });
      const map = new Map<string, Customer>();
      for (const o of [...orders].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
        const counts = o.status === "cancelled" || o.status === "refunded" || o.isTest ? 0 : o.total;
        const c = map.get(o.email) ?? { id: `cust_${o.email}`, email: o.email, fullName: o.shippingAddress.fullName, phone: o.shippingAddress.phone, locale: o.locale, ordersCount: 0, totalSpent: 0, createdAt: o.createdAt, lastOrderAt: o.createdAt };
        c.ordersCount += 1;
        c.totalSpent += counts;
        c.lastOrderAt = o.createdAt;
        c.fullName = o.shippingAddress.fullName || c.fullName;
        map.set(o.email, c);
      }
      return Array.from(map.values()).sort((a, b) => (b.lastOrderAt ?? "").localeCompare(a.lastOrderAt ?? ""));
    },
    async getCustomerOrders(email) {
      const data = must(await db().from("orders").select(ORDER_SELECT).eq("email", email.trim().toLowerCase()).order("created_at", { ascending: false }), "getCustomerOrders");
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

    getSettings,
    async updateSettings(patch) {
      const current = await getSettings();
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

    async listTeam() {
      const data = must(await db().from("profiles").select("*").in("role", ["owner", "admin", "staff"]).order("created_at"), "listTeam") as ProfileRow[];
      return (data ?? []).map((p): TeamMember => ({ id: p.id, email: p.email, fullName: p.full_name ?? "", role: p.role as AdminRole, createdAt: p.created_at }));
    },
    async inviteTeamMember({ email, fullName, role }) {
      const site = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
      const { data, error } = await db().auth.admin.inviteUserByEmail(email, { data: { full_name: fullName }, redirectTo: site ? adminUrl("/login", site, process.env.ADMIN_HOST) : undefined });
      if (error || !data.user) {
        logger.warn("supabase.inviteTeamMember", { message: error?.message });
        return { ok: false, message: error?.message ?? "The invitation could not be sent." };
      }
      // The signup trigger creates the profile; the role and name are set here.
      const { error: pErr } = await db().from("profiles").upsert({ id: data.user.id, email, full_name: fullName, role });
      if (pErr) { logger.error("supabase.inviteTeamMember.profile", pErr); return { ok: false, message: "Invited, but the role could not be saved." }; }
      return { ok: true, member: { id: data.user.id, email, fullName, role, createdAt: new Date().toISOString() } };
    },
    async setTeamRole(id, role) {
      must(await db().from("profiles").update({ role }).eq("id", id), "setTeamRole");
    },
    async getAdminRole(userId) {
      const data = must(await db().from("profiles").select("role").eq("id", userId).maybeSingle(), "getAdminRole") as { role: string } | null;
      return data && ["owner", "admin", "staff"].includes(data.role) ? (data.role as AdminRole) : null;
    },

    async logAudit(entry) {
      const { error } = await db().from("admin_audit_log").insert({ id: generateId("aud_"), actor_id: entry.actorId, actor_name: entry.actorName, action: entry.action, entity_type: entry.entityType, entity_id: entry.entityId, summary: entry.summary, data: entry.data ?? null });
      if (error) logger.warn("supabase.logAudit", { message: error.message });
    },
    async listAudit(limit = 200) {
      const data = must(await db().from("admin_audit_log").select("*").order("created_at", { ascending: false }).limit(limit), "listAudit") as AuditRow[];
      return (data ?? []).map((a): AuditEntry => ({ id: a.id, actorId: a.actor_id, actorName: a.actor_name, action: a.action, entityType: a.entity_type, entityId: a.entity_id, summary: a.summary, data: a.data, createdAt: a.created_at }));
    },
    async logNotification(entry) {
      const { error } = await db().from("notification_log").insert({ id: generateId("ntf_"), kind: entry.kind, recipient: entry.to, subject: entry.subject, status: entry.status, provider_id: entry.providerId ?? null, error: entry.error ?? null, order_id: entry.orderId ?? null });
      if (error) logger.warn("supabase.logNotification", { message: error.message });
    },
    async listNotifications(filters = {}) {
      let q = db().from("notification_log").select("*").order("created_at", { ascending: false }).limit(filters.limit ?? 100);
      if (filters.orderId) q = q.eq("order_id", filters.orderId);
      const data = must(await q, "listNotifications") as NotificationRow[];
      return (data ?? []).map((n): NotificationLogEntry => ({ id: n.id, kind: n.kind, to: n.recipient, subject: n.subject, status: n.status, providerId: n.provider_id, error: n.error, orderId: n.order_id, createdAt: n.created_at }));
    },
    async hitRateLimit(key, max, windowSeconds) {
      const { data, error } = await db().rpc("hit_rate_limit", { p_key: key, p_max: max, p_window_seconds: windowSeconds });
      if (error) { logger.warn("supabase.hitRateLimit", { message: error.message }); return true; }
      return Boolean(data);
    },

    async resetRateLimit(key) {
      const { error } = await db().from("rate_limits").delete().eq("key", key);
      if (error) logger.warn("supabase.resetRateLimit", { message: error.message });
    },

    async getAdminStats(): Promise<AdminStats> {
      const [orders, products, enquiries, settings] = await Promise.all([fetchOrders(), fetchProducts({ includeInactive: false }), this.listEnquiries(), getSettings()]);
      const { count, error } = await db().from("newsletter_subscribers").select("*", { count: "exact", head: true });
      if (error) logger.warn("supabase.countSubscribers", { message: error.message });
      return buildAdminStats(orders, products, enquiries, count ?? 0, settings.inventory.lowStockThreshold);
    },
    async getSalesReport(range) {
      const [inRange, all, products, settings] = await Promise.all([fetchOrders({ from: range.from, to: range.to }), fetchOrders(), fetchProducts({ includeInactive: false }), getSettings()]);
      return buildSalesReport(range, inRange, all, products, settings.inventory.lowStockThreshold);
    },
  };
}
