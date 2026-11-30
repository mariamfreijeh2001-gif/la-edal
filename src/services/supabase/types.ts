import type { Localized, Order, OrderStatus, PaymentMethodType, PaymentStatus, Product, Size, ContactEnquiry, Address } from "@/types/index";

type OrderTimelineEntry = Order["timeline"][number];

/**
 * Row shapes for the tables the storefront reads, written from
 * supabase/migrations/*.sql. Regenerate with `supabase gen types` once a
 * project is linked and replace this file; the mappers in the provider only
 * depend on the column names below.
 */
export interface CategoryRow {
  id: string; slug: string; kind: "dresses" | "hair-care"; name: Localized; description: Localized; image: string | null;
  hero_image: string | null; seo_title: Partial<Localized>; seo_description: Partial<Localized>; sort_order: number; is_active: boolean;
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
}
export interface NewsletterRow { id: string; email: string; locale: "en" | "ar"; consent: boolean; created_at: string }
export interface EnquiryRow {
  id: string; full_name: string; email: string; phone: string; subject: string; order_number: string | null; message: string;
  locale: "en" | "ar"; status: ContactEnquiry["status"]; created_at: string;
}
export interface OrderUpdate { status?: OrderStatus; payment_status?: PaymentStatus; timeline?: OrderTimelineEntry[]; updated_at?: string }
