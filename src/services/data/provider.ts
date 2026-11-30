import "server-only";
import type {
  AdminStats, Address, CartLine, Category, Collection, ColorOption, ContactEnquiry, Customer, Locale, NewsletterSubscriber,
  Order, OrderStatus, PaymentMethodType, PaymentStatus, Product, SiteContent, SiteSettings,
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
}

export type CreateOrderResult =
  | { ok: true; order: Order }
  | { ok: false; code: "EMPTY" | "STOCK" | "PRODUCT" | "SHIPPING" | "PAYMENT"; detail?: string };

export interface OrderFilters {
  status?: OrderStatus | "all";
  query?: string;
  limit?: number;
}

export interface DataProvider {
  readonly name: "demo" | "supabase";

  listProducts(opts?: ListProductsOptions): Promise<Product[]>;
  getProductBySlug(slug: string, includeInactive?: boolean): Promise<Product | null>;
  getProductById(id: string): Promise<Product | null>;
  upsertProduct(product: Product): Promise<Product>;
  setProductStatus(id: string, status: Product["status"]): Promise<void>;
  setVariantStock(productId: string, variantId: string, stock: number): Promise<void>;

  listCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  listCollections(): Promise<Collection[]>;
  /** Distinct colours across active products, for the colour filter. */
  listColorOptions(): Promise<ColorOption[]>;

  createOrder(input: CreateOrderInput): Promise<CreateOrderResult>;
  getOrderByNumber(number: string, email?: string): Promise<Order | null>;
  getOrderById(id: string): Promise<Order | null>;
  listOrders(filters?: OrderFilters): Promise<Order[]>;
  updateOrder(id: string, patch: { status?: OrderStatus; paymentStatus?: PaymentStatus; note?: string }): Promise<Order | null>;

  listCustomers(query?: string): Promise<Customer[]>;
  getCustomerOrders(email: string): Promise<Order[]>;

  subscribeNewsletter(email: string, locale: Locale): Promise<{ ok: boolean; already?: boolean }>;
  listSubscribers(): Promise<NewsletterSubscriber[]>;

  createEnquiry(input: Omit<ContactEnquiry, "id" | "status" | "createdAt">): Promise<ContactEnquiry>;
  listEnquiries(): Promise<ContactEnquiry[]>;
  updateEnquiryStatus(id: string, status: ContactEnquiry["status"]): Promise<void>;

  getSettings(): Promise<SiteSettings>;
  updateSettings(patch: Partial<SiteSettings>): Promise<SiteSettings>;

  getContent(): Promise<SiteContent>;
  updateContent(patch: Partial<SiteContent>): Promise<SiteContent>;

  getAdminStats(): Promise<AdminStats>;
}

export function isSupabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

let cached: DataProvider | null = null;

/**
 * Returns the active data provider. With Supabase credentials in the
 * environment the storefront and admin read and write the database;
 * otherwise a demo provider serves the sample catalogue from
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
