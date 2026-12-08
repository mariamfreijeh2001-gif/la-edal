export type Locale = "en" | "ar";
export type Localized = { en: string; ar: string };

/** Three sizes for the demonstration catalogue; extend here (e.g. XS, XL) when the real size range is confirmed. */
export const SIZES = ["S", "M", "L"] as const;
export const ALL_SIZES = ["XS", "S", "M", "L", "XL"] as const;
export type Size = (typeof ALL_SIZES)[number];

export type CategoryKind = "dresses" | "hair-care";

export interface Category {
  id: string;
  slug: string;
  kind: CategoryKind;
  name: Localized;
  description: Localized;
  image: string;
  /** Wide editorial image for the category landing page header. */
  heroImage?: string;
  /** Search titles/descriptions per locale; falls back to name/description. */
  seo?: { title: Localized; description: Localized };
  sortOrder: number;
  isActive: boolean;
  /** Slug of the category this one sits inside (its listing is shown under the parent's, and the parent's page lists both). */
  parentSlug?: string;
}

/** A colour available somewhere in the catalogue, used by filters. */
export interface ColorOption { slug: string; name: Localized; hex: string }

export interface Collection {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  image: string;
  productIds: string[];
  isActive: boolean;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: Localized;
  /** "worn" is an AI visualisation of the gown on a model, generated from its photograph. */
  kind: "front" | "back" | "detail" | "worn";
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  sku: string;
  /** Colourway this variant belongs to (matches Colorway.slug). */
  colorSlug: string;
  size: Size;
  /** Units available. Demo stock — not a verified inventory figure. */
  stock: number;
}

/** A colour option of a product, with its own photography; stock is held per colour × size in variants. */
export interface Colorway {
  slug: string;
  name: Localized;
  hex: string;
  images: ProductImage[];
}

export interface ProductColor {
  slug: string;
  name: Localized;
  hex: string;
}

export type ProductStatus = "active" | "draft" | "archived";

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: Localized;
  description: Localized;
  /** Short editable bullet points ("Product details"). */
  details: Localized[];
  categoryId: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number | null;
  currency: "QAR";
  /** Default colourway summary (equals colorways[0]); kept for cards, search and SEO. */
  color: ProductColor;
  /** All colour options. */
  colorways: Colorway[];
  sizes: Size[];
  /** Default colourway images (equals colorways[0].images). */
  images: ProductImage[];
  variants: ProductVariant[];
  featured: boolean;
  newArrival: boolean;
  status: ProductStatus;
  seo: { title: Localized; description: Localized };
  createdAt: string;
  updatedAt: string;
}

export const ORDER_STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

/**
 * The order pipeline. A status may only move along these edges; the admin form
 * offers only the allowed next steps and the data layer refuses anything else.
 *   pending → confirmed → processing → shipped → delivered
 *   pending | confirmed | processing → cancelled
 *   confirmed | processing | shipped | delivered | cancelled → refunded
 */
export const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ["confirmed", "processing", "cancelled"],
  confirmed: ["processing", "shipped", "cancelled", "refunded"],
  processing: ["shipped", "cancelled", "refunded"],
  shipped: ["delivered", "refunded"],
  delivered: ["refunded"],
  cancelled: ["refunded"],
  refunded: [],
};

/** What the admin records when an order is dispatched or refunded. */
export interface Fulfilment {
  courier?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  shippedAt?: string;
  deliveredAt?: string;
}
export interface Refund {
  reference?: string;
  amount?: number;
  at?: string;
}

export type DiscountType = "percent" | "fixed" | "free_shipping";
export interface DiscountCode {
  id: string;
  /** Stored upper-case; customers may type it in any case. */
  code: string;
  type: DiscountType;
  /** Percent (0–100) or a QAR amount; ignored for free shipping. */
  value: number;
  minSubtotal: number | null;
  startsAt: string | null;
  endsAt: string | null;
  usageLimit: number | null;
  usedCount: number;
  active: boolean;
  note?: string;
  createdAt: string;
}
/** The discount as it was applied to one order (frozen, so later edits to the code never change past orders). */
export interface AppliedDiscount {
  code: string;
  type: DiscountType;
  value: number;
  amount: number;
}

export type PaymentStatus = "unpaid" | "test" | "authorised" | "paid" | "refunded" | "failed";
export type PaymentMethodType = "cod" | "card" | "wallet";

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string;
  sku: string;
  slug: string;
  name: Localized;
  colorName: Localized;
  size: Size;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  image: string;
}

export interface Address {
  fullName: string;
  phone: string;
  area: string;
  zone?: string;
  street: string;
  building: string;
  apartment?: string;
  notes?: string;
  country: "QA";
}

export interface Order {
  id: string;
  number: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethodType;
  paymentReference?: string | null;
  customerId?: string | null;
  email: string;
  locale: Locale;
  shippingAddress: Address;
  shippingMethodId: string;
  shippingMethodName: Localized;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  /** Amount taken off by a discount code, already reflected in `total`. */
  discountAmount: number;
  discount?: AppliedDiscount | null;
  total: number;
  currency: "QAR";
  isTest: boolean;
  notes?: string;
  /** Message handwritten on the thank-you card, in the customer's words. */
  giftNote?: string;
  fulfilment: Fulfilment;
  refund?: Refund | null;
  cancelReason?: string | null;
  timeline: Array<{ at: string; status: OrderStatus | "created" | "note"; note?: string; by?: string }>;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  locale: Locale;
  ordersCount: number;
  totalSpent: number;
  createdAt: string;
  lastOrderAt?: string;
}

export interface ShippingMethod {
  id: string;
  name: Localized;
  description: Localized;
  fee: number;
  /** Free text, approved by the business — e.g. "2–4 working days". Empty until confirmed. */
  estimate: Localized;
  enabled: boolean;
  sortOrder: number;
}

export interface PaymentMethodConfig {
  id: string;
  type: PaymentMethodType;
  name: Localized;
  description: Localized;
  /** e.g. "stripe", "tap", "myfatoorah", "qpay", "cod". Provider integration lives in lib/payments. */
  provider: string;
  enabled: boolean;
  /** When false, checkout creates orders with paymentStatus "test". */
  live: boolean;
  sortOrder: number;
}

export interface SiteSettings {
  currency: "QAR";
  freeShippingThreshold: number | null;
  shippingMethods: ShippingMethod[];
  paymentMethods: PaymentMethodConfig[];
  business: {
    legalName: string;
    tradeName: string;
    email: string;
    phone: string;
    whatsapp: string;
    addressLine: string;
    city: string;
    country: string;
    crNumber: string;
    vatNumber: string;
  };
  social: {
    instagram: string;
    tiktok: string;
    snapchat: string;
    pinterest: string;
  };
  seo: {
    /** Keep false until real products and business details are approved. */
    allowIndexing: boolean;
    siteUrl: string;
  };
  announcement: Localized;
  /** Who the house's own emails go to, and whether customers are emailed at all. */
  notifications: {
    fromName: string;
    /** Must be on a domain verified in Resend. */
    fromEmail: string;
    replyTo: string;
    orderRecipients: string[];
    enquiryRecipients: string[];
    customerEmails: boolean;
  };
  inventory: {
    /** A size is "low" at or below this many units. */
    lowStockThreshold: number;
  };
  updatedAt: string;
}

export interface HomepageBanner {
  id: string;
  eyebrow: Localized;
  title: Localized;
  body: Localized;
  ctaLabel: Localized;
  ctaHref: string;
  image: string;
  imagePortrait?: string;
  /** Optional additional views (e.g. profile, back) cross-faded in the hero. */
  frames?: Array<{ image: string; label: Localized }>;
  active: boolean;
}

export interface SiteContent {
  banners: HomepageBanner[];
  /** Category slugs shown in the home page's collections section, in this order (empty = every active dress category). */
  featuredCollectionSlugs: string[];
  policies: Record<"shipping" | "returns" | "privacy" | "terms", { title: Localized; body: Localized; approved: boolean; updatedAt: string }>;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  locale: Locale;
  consent: boolean;
  createdAt: string;
}

export interface ContactEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  orderNumber?: string;
  message: string;
  locale: Locale;
  status: "new" | "read" | "replied" | "closed";
  createdAt: string;
}

export interface CartLine {
  productId: string;
  variantId: string;
  slug: string;
  colorSlug: string;
  size: Size;
  quantity: number;
}

export type InventoryReason = "order" | "restock" | "received" | "adjustment" | "damaged" | "returned" | "correction";
export interface InventoryMovement {
  id: string;
  variantId: string;
  productId: string;
  productName: Localized;
  sku: string;
  colorSlug: string;
  size: Size;
  delta: number;
  balanceAfter: number | null;
  reason: InventoryReason | string;
  note?: string | null;
  orderId?: string | null;
  orderNumber?: string | null;
  actor?: string | null;
  createdAt: string;
}

export type AdminRole = "owner" | "admin" | "staff";
export interface TeamMember {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  createdAt: string;
  lastSignInAt?: string | null;
}

export interface AuditEntry {
  id: string;
  actorId: string;
  actorName: string;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  data?: Record<string, unknown> | null;
  createdAt: string;
}

export interface NotificationLogEntry {
  id: string;
  kind: string;
  to: string;
  subject: string;
  status: "sent" | "skipped" | "failed";
  providerId?: string | null;
  error?: string | null;
  orderId?: string | null;
  createdAt: string;
}

export interface ReportRange { from: string; to: string }
export interface SalesReport {
  range: ReportRange;
  /** Orders that count as sales: not test, not cancelled, not refunded. */
  orders: number;
  revenue: number;
  averageOrderValue: number;
  itemsSold: number;
  discounts: number;
  byDay: Array<{ day: string; orders: number; revenue: number }>;
  byStatus: Record<OrderStatus, number>;
  bestSellers: Array<{ productId: string; slug: string; name: Localized; quantity: number; revenue: number }>;
  newCustomers: number;
  returningCustomers: number;
  inventoryUnits: number;
  inventoryValue: number;
  lowStock: Array<{ product: Localized; sku: string; colorSlug: string; size: Size; stock: number }>;
  testOrders: number;
}

export interface AdminStats {
  totalOrders: number;
  totalSales: number;
  pendingOrders: number;
  completedOrders: number;
  lowStockVariants: Array<{ product: Localized; sku: string; size: Size; stock: number }>;
  recentOrders: Order[];
  recentEnquiries: ContactEnquiry[];
  subscribers: number;
  /** What needs a hand today. */
  toConfirm: number;
  toDispatch: number;
  newEnquiries: number;
  outOfStock: number;
  /** Net sales in the last 7 and 30 days (not test, not cancelled or refunded). */
  sales7d: number;
  sales30d: number;
  orders7d: number;
  orders30d: number;
}
