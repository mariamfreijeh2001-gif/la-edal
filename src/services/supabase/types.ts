import type { AppliedDiscount, DiscountType, Localized, Order, OrderStatus, PaymentMethodType, PaymentStatus, Product, Size, ContactEnquiry, Address } from "@/types/index";

type OrderTimelineEntry = Order["timeline"][number];

/**
 * Row shapes for the tables the storefront reads, written from
 * supabase/migrations/*.sql. Regenerate with `supabase gen types` once a
 * project is linked and replace this file; the mappers in the provider only
 * depend on the column names below.
 */
export interface CategoryRow {
  id: string; slug: string; kind: "dresses" | "hair-care"; name: Localized; description: Localized; image: string | null;
  hero_image: string | null; seo_title: Partial<Localized>; seo_description: Partial<Localized>; sort_order: number; is_active: boolean; parent_slug?: string | null;
}
export interface CollectionRow {
  id: string; slug: string; name: Localized; description: Localized; image: string | null; is_active: boolean;
  collection_products?: Array<{ product_id: string }>;
}
export interface ProductVariantRow { id: string; product_id: string; sku: string; size: Size; stock: number; color_slug: string | null }
export interface ProductImageRow { id: string; product_id: string; url: string; alt: Localized | null; kind: string; sort_order: number }
export interface ProductRow {
  id: string; sku: string; slug: string; name: Localized; description: Localized; details: Localized[]; category_id: string;
  price: number | string; compare_at_price: number | string | null; currency: string; color_slug: string; color_name: Localized; color_hex: string;
  colorways: Product["colorways"] | null; featured: boolean; new_arrival: boolean; status: Product["status"];
  seo_title: Localized | null; seo_description: Localized | null; created_at: string; updated_at: string;
  categories?: { slug: string } | null; product_variants?: ProductVariantRow[]; product_images?: ProductImageRow[];
}
export interface OrderItemRow {
  id: string; order_id: string; product_id: string; variant_id: string; sku: string; slug: string; name: Localized; color_name: Localized;
  size: Size; quantity: number; unit_price: number | string; line_total: number | string; image: string;
}
export interface OrderRow {
  id: string; number: string; profile_id: string | null; email: string; locale: "en" | "ar"; status: OrderStatus; payment_status: PaymentStatus;
  payment_method: PaymentMethodType; payment_reference: string | null; shipping_address: Address; shipping_method_id: string; shipping_method_name: Localized;
  subtotal: number | string; shipping_fee: number | string; total: number | string; currency: string; is_test: boolean; notes: string | null; gift_note: string | null;
  timeline: OrderTimelineEntry[] | null; created_at: string; updated_at: string; order_items?: OrderItemRow[];
  courier?: string | null; tracking_number?: string | null; tracking_url?: string | null; shipped_at?: string | null; delivered_at?: string | null;
  refund_reference?: string | null; refund_amount?: number | string | null; refunded_at?: string | null; cancel_reason?: string | null;
  discount_code?: string | null; discount_amount?: number | string | null; discount?: AppliedDiscount | null;
}
export interface DiscountRow {
  id: string; code: string; type: DiscountType; value: number | string; min_subtotal: number | string | null; starts_at: string | null; ends_at: string | null;
  usage_limit: number | null; used_count: number; active: boolean; note: string | null; created_at: string;
}
export interface MovementRow {
  id: string; variant_id: string; delta: number; reason: string; order_id: string | null; note: string | null; actor: string | null; balance_after: number | null; created_at: string;
  product_variants?: { sku: string; color_slug: string | null; size: Size; product_id: string; products?: { name: Localized } | null } | null;
  orders?: { number: string } | null;
}
export interface AuditRow { id: string; actor_id: string; actor_name: string; action: string; entity_type: string; entity_id: string; summary: string; data: Record<string, unknown> | null; created_at: string }
export interface NotificationRow { id: string; kind: string; recipient: string; subject: string; status: "sent" | "skipped" | "failed"; provider_id: string | null; error: string | null; order_id: string | null; created_at: string }
export interface ProfileRow { id: string; email: string; full_name: string | null; phone: string | null; locale: "en" | "ar"; role: "customer" | "owner" | "admin" | "staff"; created_at: string }
export interface NewsletterRow { id: string; email: string; locale: "en" | "ar"; consent: boolean; created_at: string }
export interface EnquiryRow {
  id: string; full_name: string; email: string; phone: string; subject: string; order_number: string | null; message: string;
  locale: "en" | "ar"; status: ContactEnquiry["status"]; created_at: string;
}
export interface OrderUpdate { status?: OrderStatus; payment_status?: PaymentStatus; timeline?: OrderTimelineEntry[]; updated_at?: string }
