import "server-only";
import type {
  AdminRole, AdminStats, Address, AuditEntry, CartLine, Category, Collection, ColorOption, ContactEnquiry, Customer, DiscountCode,
  InventoryMovement, InventoryReason, Locale, NewsletterSubscriber, NotificationLogEntry, Order, OrderStatus, PaymentMethodType,
  PaymentStatus, Product, ReportRange, SalesReport, SiteContent, SiteSettings, TeamMember,
} from "@/types/index";

export interface ListProductsOptions {
  category?: string;
  newArrivals?: boolean;
  featured?: boolean;
  includeInactive?: boolean;
}

export interface CreateOrderInput {
  lines: CartLine[];
  email: string;
  locale: Locale;
  shippingAddress: Address;
  shippingMethodId: string;
  paymentMethod: PaymentMethodType;
  notes?: string;
  giftNote?: string;
  /** A discount code typed at checkout; validated and frozen onto the order. */
  discountCode?: string;
}

export type CreateOrderResult =
  | { ok: true; order: Order }
  | { ok: false; code: "EMPTY" | "STOCK" | "PRODUCT" | "SHIPPING" | "PAYMENT" | "DISCOUNT"; detail?: string };

export interface OrderFilters {
  status?: OrderStatus | "all";
  paymentStatus?: PaymentStatus;
  query?: string;
  /** ISO dates, inclusive from, exclusive to. */
  from?: string;
  to?: string;
  includeTest?: boolean;
  limit?: number;
}

/** What an administrator may change on an order, beside its status. */
export interface OrderPatch {
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  note?: string;
  courier?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  refundReference?: string;
  refundAmount?: number;
  cancelReason?: string;
  /** Who made the change, for the timeline and the audit log. */
  actor?: string;
}

export type OrderUpdateResult = { ok: true; order: Order } | { ok: false; code: "NOT_FOUND" | "TRANSITION" | "STOCK"; detail?: string };

export interface InventoryFilters {
  variantId?: string;
  productId?: string;
  orderId?: string;
  limit?: number;
}

export interface DataProvider {
  readonly name: "demo" | "supabase";

  // ── Catalogue ──
  listProducts(opts?: ListProductsOptions): Promise<Product[]>;
  getProductBySlug(slug: string, includeInactive?: boolean): Promise<Product | null>;
  getProductById(id: string): Promise<Product | null>;
  /** Creates or replaces the product; stock of existing variants is left to the inventory ledger. */
  upsertProduct(product: Product): Promise<Product>;
  setProductStatus(id: string, status: Product["status"]): Promise<void>;
  /** Whether a SKU or slug already belongs to another product (uniqueness check before a save). */
  findProductConflict(sku: string, slug: string, exceptId?: string): Promise<"sku" | "slug" | null>;

  listCategories(includeInactive?: boolean): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  upsertCategory(category: Category): Promise<Category>;
  listCollections(includeInactive?: boolean): Promise<Collection[]>;
  upsertCollection(collection: Collection): Promise<Collection>;
  /** Distinct colours across active products, for the colour filter. */
  listColorOptions(): Promise<ColorOption[]>;

  // ── Inventory ──
  /** Changes one variant's stock by `delta` and records the movement. Rejects a change below zero. */
  adjustStock(input: { variantId: string; delta: number; reason: InventoryReason; note?: string; actor?: string }): Promise<{ ok: true; balance: number } | { ok: false; code: "NOT_FOUND" | "NEGATIVE" }>;
  listInventoryMovements(filters?: InventoryFilters): Promise<InventoryMovement[]>;

  // ── Orders ──
  createOrder(input: CreateOrderInput): Promise<CreateOrderResult>;
  getOrderByNumber(number: string, email?: string): Promise<Order | null>;
  getOrderById(id: string): Promise<Order | null>;
  listOrders(filters?: OrderFilters): Promise<Order[]>;
  updateOrder(id: string, patch: OrderPatch): Promise<OrderUpdateResult>;

  // ── Discounts ──
  listDiscounts(): Promise<DiscountCode[]>;
  getDiscountByCode(code: string): Promise<DiscountCode | null>;
  upsertDiscount(discount: DiscountCode): Promise<DiscountCode>;
  deleteDiscount(id: string): Promise<void>;

  // ── Customers ──
  listCustomers(query?: string): Promise<Customer[]>;
  getCustomerOrders(email: string): Promise<Order[]>;

  // ── Newsletter and enquiries ──
  subscribeNewsletter(email: string, locale: Locale): Promise<{ ok: boolean; already?: boolean }>;
  listSubscribers(): Promise<NewsletterSubscriber[]>;
  createEnquiry(input: Omit<ContactEnquiry, "id" | "status" | "createdAt">): Promise<ContactEnquiry>;
  listEnquiries(): Promise<ContactEnquiry[]>;
  updateEnquiryStatus(id: string, status: ContactEnquiry["status"]): Promise<void>;

  // ── Settings and content ──
  getSettings(): Promise<SiteSettings>;
  updateSettings(patch: Partial<SiteSettings>): Promise<SiteSettings>;
  getContent(): Promise<SiteContent>;
  updateContent(patch: Partial<SiteContent>): Promise<SiteContent>;

  // ── Team (Supabase only; the demo has one owner) ──
  listTeam(): Promise<TeamMember[]>;
  inviteTeamMember(input: { email: string; fullName: string; role: AdminRole }): Promise<{ ok: true; member: TeamMember } | { ok: false; message: string }>;
  setTeamRole(id: string, role: AdminRole | "customer"): Promise<void>;
  /** The current role of a signed-in administrator, re-read on each request so a removed member is locked out at once. */
  getAdminRole(userId: string): Promise<AdminRole | null>;

  // ── Operations ──
  logAudit(entry: Omit<AuditEntry, "id" | "createdAt">): Promise<void>;
  listAudit(limit?: number): Promise<AuditEntry[]>;
  logNotification(entry: Omit<NotificationLogEntry, "id" | "createdAt">): Promise<void>;
  listNotifications(filters?: { orderId?: string; limit?: number }): Promise<NotificationLogEntry[]>;
  /** Returns true while `key` is under `max` hits per window. Durable in Supabase mode. */
  hitRateLimit(key: string, max: number, windowSeconds: number): Promise<boolean>;
  /** Forgets a key's window (after a successful sign-in, so only failures count towards the lockout). */
  resetRateLimit(key: string): Promise<void>;

  // ── Reporting ──
  getAdminStats(): Promise<AdminStats>;
  getSalesReport(range: ReportRange): Promise<SalesReport>;
}

export function isSupabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE));
}

let cached: DataProvider | null = null;

/**
 * Returns the active data provider. With Supabase credentials in the
 * environment the storefront and admin read and write the database;
 * otherwise a demo provider serves the catalogue from
 * `services/data/seed/products.ts` and keeps orders, enquiries and settings in a
 * local JSON file (`.data/store.json`, git-ignored).
 */
export async function getProvider(): Promise<DataProvider> {
  if (cached) return cached;
  if (isSupabaseConfigured()) {
    const { createSupabaseProvider } = await import("@/services/data/supabase-provider");
    cached = createSupabaseProvider();
  } else {
    const { createDemoProvider } = await import("@/services/data/demo-provider");
    cached = createDemoProvider();
  }
  return cached;
}
