"use server";
import { cookies, headers } from "next/headers";
import { after } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ADMIN_COOKIE, demoAdminPassword, signAdminToken, type AdminSession } from "@/features/admin/auth";
import { requirePermission } from "@/features/admin/session";
import { isAdminRole } from "@/features/admin/permissions";
import { getProvider, isSupabaseConfigured, type OrderPatch } from "@/services/data/provider";
import { DEMO_OWNER } from "@/services/data/demo-provider";
import { notifyOrderStatus } from "@/services/email/notify";
import { ALL_SIZES, ORDER_STATUSES, type Category, type Collection, type DiscountCode, type HomepageBanner, type InventoryReason, type OrderStatus, type PaymentStatus, type Product, type ProductImage, type SiteSettings, type Size } from "@/types/index";
import { generateId, slugify } from "@/lib/utils";
import { safeHttpUrl, safeImageSrc } from "@/lib/url";
import { logger } from "@/lib/logger";
import { BRAND } from "@/constants/index";
import { storeProductImage } from "@/features/admin/uploads";

export type ActionState = { status: "idle" | "success" | "error"; message?: string };

/** Every administrator change goes to the audit log; failures to log never fail the change. */
async function audit(session: AdminSession, action: string, entityType: string, entityId: string, summary: string, data?: Record<string, unknown>) {
  try {
    await (await getProvider()).logAudit({ actorId: session.sub, actorName: session.name, action, entityType, entityId, summary, data: data ?? null });
  } catch (err) {
    logger.warn("audit.failed", { action, message: String(err) });
  }
}

const str = (formData: FormData, k: string) => String(formData.get(k) ?? "").trim();
const localized = (formData: FormData, key: string) => ({ en: str(formData, `${key}_en`), ar: str(formData, `${key}_ar`) });
const on = (formData: FormData, k: string) => formData.get(k) === "on";
const fail = (message: string): ActionState => ({ status: "error", message });

/* ───────────── Auth ───────────── */
/** Constant-time string comparison via fixed-length digests. */
function safeEqual(a: string, b: string) {
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
}

export async function adminLogin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const email = str(formData, "email").toLowerCase();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const provider = await getProvider();
  // Five failures per client and account in fifteen minutes; keyed by client so a flood cannot lock a real admin out.
  const limitKey = `admin-login:${ip}:${email || "demo"}`;
  if (!(await provider.hitRateLimit(limitKey, 5, 15 * 60))) return fail("Too many attempts. Please try again in 15 minutes.");
  const password = String(formData.get("password") ?? "");
  const next = str(formData, "next") || "/admin";
  let session: Omit<AdminSession, "exp"> | null = null;

  if (isSupabaseConfigured() && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const { supabaseServer } = await import("@/services/supabase/server");
    const sb = await supabaseServer();
    const { data, error } = await sb!.auth.signInWithPassword({ email, password });
    if (error || !data.user) return fail("Invalid email or password.");
    const role = await provider.getAdminRole(data.user.id);
    if (!role) { await sb!.auth.signOut(); return fail("This account does not have administrator access."); }
    const name = (data.user.user_metadata?.full_name as string | undefined) || email;
    session = { sub: data.user.id, name, mode: "supabase", role };
  } else {
    const demo = demoAdminPassword();
    if (!demo) return fail("Admin access is not configured. Set ADMIN_DEMO_PASSWORD or Supabase credentials.");
    if (!safeEqual(password, demo)) return fail("Invalid password.");
    session = { sub: DEMO_OWNER.id, name: email || DEMO_OWNER.fullName, mode: "demo", role: "owner" };
  }
  await provider.resetRateLimit(limitKey);
  logger.info("admin.login", { mode: session.mode, role: session.role });
  const token = await signAdminToken(session);
  (await cookies()).set(ADMIN_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 12 });
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function adminLogout() {
  if (isSupabaseConfigured() && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try { const { supabaseServer } = await import("@/services/supabase/server"); await (await supabaseServer())?.auth.signOut(); } catch (err) { logger.warn("admin.logout.supabase", { message: String(err) }); }
  }
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

/* ───────────── Products ───────────── */
const productSchema = z.object({
  id: z.string().optional(),
  sku: z.string().trim().min(2).max(40).regex(/^[A-Za-z0-9-]+$/, "letters, digits and hyphens only"),
  slug: z.string().trim().min(2).max(80),
  name_en: z.string().trim().min(1), name_ar: z.string().trim().min(1),
  description_en: z.string().trim().min(1), description_ar: z.string().trim().min(1),
  categorySlug: z.string().min(1),
  price: z.coerce.number().min(0).max(1_000_000),
  compareAtPrice: z.union([z.literal(""), z.coerce.number().min(0).max(1_000_000)]).optional(),
  status: z.enum(["active", "draft", "archived"]),
});

export async function saveProduct(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requirePermission("products.edit");
  const parsed = productSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return fail(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
  const d = parsed.data;
  const provider = await getProvider();
  const categories = await provider.listCategories(true);
  const category = categories.find((c) => c.slug === d.categorySlug);
  if (!category) return fail("Unknown category.");
  const existing = d.id ? await provider.getProductById(d.id) : null;
  if (d.id && !existing) return fail("This product no longer exists.");
  const slug = slugify(d.slug);
  const conflict = await provider.findProductConflict(d.sku, slug, existing?.id);
  if (conflict === "sku") return fail(`Another product already uses the SKU ${d.sku}.`);
  if (conflict === "slug") return fail(`Another product already uses the URL slug ${slug}.`);
  const id = existing?.id ?? generateId("prod_");
  const now = new Date().toISOString();

  const sizes = ALL_SIZES.filter((s) => on(formData, `size_${s}`));
  if (!sizes.length) return fail("Choose at least one size.");

  const details = [0, 1, 2, 3].map((i) => ({ en: str(formData, `detail_${i}_en`), ar: str(formData, `detail_${i}_ar`) })).filter((x) => x.en || x.ar);

  // Up to four colourways, each with its own photography; opening stock per size applies to new variants only.
  // An image already on the product keeps its kind and alt text (the on-body visualisations carry a "worn" kind).
  const prior = new Map((existing?.colorways ?? []).flatMap((c) => c.images).map((i) => [i.url, i]));
  const colorways = [0, 1, 2, 3]
    .map((i) => {
      const nameEn = str(formData, `cw_${i}_name_en`);
      if (!nameEn) return null;
      const cwSlug = slugify(str(formData, `cw_${i}_slug`) || nameEn);
      const hex = /^#[0-9a-fA-F]{6}$/.test(str(formData, `cw_${i}_hex`)) ? str(formData, `cw_${i}_hex`) : BRAND.green;
      const nameAr = str(formData, `cw_${i}_name_ar`) || nameEn;
      const images = str(formData, `cw_${i}_images`).split("\n").map((l) => safeImageSrc(l)).filter(Boolean)
        .map((url, k) => {
          const kept = prior.get(url);
          const kind: ProductImage["kind"] = kept?.kind ?? (/\/worn-(front|back)\.webp$/.test(url) ? "worn" : k === 0 ? "front" : "detail");
          return { id: kept?.id ?? `${id}-${cwSlug}-img-${k + 1}`, url, kind, sortOrder: k + 1, alt: kept?.alt ?? { en: `${d.name_en} in ${nameEn}, view ${k + 1}`, ar: `${d.name_ar} بلون ${nameAr}، صورة ${k + 1}` } };
        });
      const stock = Object.fromEntries(sizes.map((size) => { const n = Math.floor(Number(formData.get(`cw_${i}_stock_${size}`) ?? 0)); return [size, Number.isFinite(n) ? Math.min(100_000, Math.max(0, n)) : 0]; })) as Record<Size, number>;
      return { slug: cwSlug, name: { en: nameEn, ar: nameAr }, hex, images, stock };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null);
  if (colorways.length === 0) return fail("Add at least one colourway.");
  if (new Set(colorways.map((c) => c.slug)).size !== colorways.length) return fail("Two colourways have the same name.");

  // An existing colour and size keeps its variant id, SKU and stock (orders and the ledger point at them); only new combinations are minted.
  const variants = colorways.flatMap((c) => sizes.map((size) => {
    const old = existing?.variants.find((v) => v.colorSlug === c.slug && v.size === size);
    if (old) return { id: old.id, sku: old.sku, colorSlug: c.slug, size, stock: old.stock };
    return { id: `${id}-${c.slug}-${size.toLowerCase()}`, sku: `${d.sku}-${c.slug.toUpperCase()}-${size}`, colorSlug: c.slug, size, stock: c.stock[size] ?? 0 };
  }));

  const product: Product = {
    id, sku: d.sku, slug,
    name: localized(formData, "name"), description: localized(formData, "description"), details,
    categoryId: category.id, categorySlug: category.slug,
    price: d.price, compareAtPrice: d.compareAtPrice === "" || d.compareAtPrice === undefined ? null : d.compareAtPrice, currency: "QAR",
    color: { slug: colorways[0].slug, name: colorways[0].name, hex: colorways[0].hex },
    colorways: colorways.map(({ slug: s, name, hex, images }) => ({ slug: s, name, hex, images })),
    sizes, images: colorways[0].images, variants,
    featured: on(formData, "featured"), newArrival: on(formData, "newArrival"),
    status: d.status,
    seo: { title: localized(formData, "seoTitle"), description: localized(formData, "seoDescription") },
    createdAt: existing?.createdAt ?? now, updatedAt: now,
  };
  try {
    await provider.upsertProduct(product);
  } catch (err) {
    logger.error("admin.product.failed", err, { id });
    return fail("The product could not be saved. Please try again.");
  }
  await audit(session, existing ? "product.update" : "product.create", "product", id, `${existing ? "Updated" : "Created"} ${product.sku} (${product.name.en})`, { price: product.price, status: product.status });
  revalidatePath("/", "layout");
  redirect(`/admin/products/${product.id}?saved=1`);
}

export async function setProductStatus(id: string, status: Product["status"]) {
  const session = await requirePermission("products.edit");
  if (!["active", "draft", "archived"].includes(status)) return;
  const provider = await getProvider();
  await provider.setProductStatus(id, status);
  await audit(session, "product.status", "product", id, `Set ${id} to ${status}`);
  revalidatePath("/", "layout");
  revalidatePath("/admin/products");
}

/** Receives one image file, makes a web version and stores it; returns the URL to paste into the product. */
export async function uploadProductImage(_prev: { status: "idle" | "success" | "error"; url?: string; message?: string }, formData: FormData): Promise<{ status: "idle" | "success" | "error"; url?: string; message?: string }> {
  await requirePermission("products.edit");
  const file = formData.get("file");
  const folder = slugify(str(formData, "folder") || "uploads") || "uploads";
  if (!(file instanceof File) || file.size === 0) return { status: "error", message: "Choose an image file." };
  if (file.size > 15 * 1024 * 1024) return { status: "error", message: "The file is larger than 15 MB." };
  if (!/^image\/(jpeg|png|webp|avif|heic|heif)$/.test(file.type)) return { status: "error", message: "Use a JPEG, PNG or WebP photograph." };
  try {
    const url = await storeProductImage(Buffer.from(await file.arrayBuffer()), folder);
    return { status: "success", url };
  } catch (err) {
    logger.error("admin.upload.failed", err);
    return { status: "error", message: "The image could not be stored." };
  }
}

/* ───────────── Inventory ───────────── */
const REASONS: InventoryReason[] = ["received", "adjustment", "damaged", "returned", "correction"];

export async function adjustStock(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requirePermission("inventory.adjust");
  const parsed = z.object({
    variantId: z.string().min(1),
    delta: z.coerce.number().int().min(-10_000).max(10_000).refine((n) => n !== 0, "Enter a quantity other than zero."),
    reason: z.enum(["received", "adjustment", "damaged", "returned", "correction"]),
    note: z.string().trim().max(300).optional(),
  }).safeParse({ variantId: formData.get("variantId"), delta: formData.get("delta"), reason: formData.get("reason"), note: formData.get("note") ?? "" });
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Invalid adjustment.");
  const { variantId, delta, reason, note } = parsed.data;
  if (!REASONS.includes(reason)) return fail("Unknown reason.");
  const result = await (await getProvider()).adjustStock({ variantId, delta, reason, note: note || undefined, actor: session.name });
  if (!result.ok) return fail(result.code === "NEGATIVE" ? "That would take stock below zero." : "Variant not found.");
  await audit(session, "inventory.adjust", "variant", variantId, `${delta > 0 ? "+" : ""}${delta} (${reason}) → ${result.balance}`, { note });
  revalidatePath("/", "layout");
  revalidatePath("/admin/inventory");
  return { status: "success", message: `Stock updated: ${result.balance} in stock.` };
}

/* ───────────── Orders ───────────── */
const orderUpdateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["", ...ORDER_STATUSES]),
  paymentStatus: z.enum(["", "unpaid", "test", "authorised", "paid", "refunded", "failed"]),
  note: z.string().trim().max(1000),
  courier: z.string().trim().max(80),
  trackingNumber: z.string().trim().max(80),
  trackingUrl: z.string().trim().max(500),
  refundReference: z.string().trim().max(120),
  refundAmount: z.union([z.literal(""), z.coerce.number().min(0).max(1_000_000)]),
  cancelReason: z.string().trim().max(300),
});

export async function updateOrderStatus(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requirePermission("orders.update");
  const parsed = orderUpdateSchema.safeParse({
    id: formData.get("id"), status: formData.get("status") ?? "", paymentStatus: formData.get("paymentStatus") ?? "", note: formData.get("note") ?? "",
    courier: formData.get("courier") ?? "", trackingNumber: formData.get("trackingNumber") ?? "", trackingUrl: formData.get("trackingUrl") ?? "",
    refundReference: formData.get("refundReference") ?? "", refundAmount: formData.get("refundAmount") ?? "", cancelReason: formData.get("cancelReason") ?? "",
  });
  if (!parsed.success) return fail(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
  const d = parsed.data;
  const trackingUrl = d.trackingUrl ? safeHttpUrl(d.trackingUrl) : "";
  if (d.trackingUrl && !trackingUrl) return fail("The tracking link must be a full https:// address.");
  const provider = await getProvider();
  const before = await provider.getOrderById(d.id);
  if (!before) return fail("Order not found.");
  const patch: OrderPatch = {
    status: (d.status || undefined) as OrderStatus | undefined,
    paymentStatus: (d.paymentStatus || undefined) as PaymentStatus | undefined,
    note: d.note || undefined, courier: d.courier || undefined, trackingNumber: d.trackingNumber || undefined, trackingUrl: trackingUrl || undefined,
    refundReference: d.refundReference || undefined, refundAmount: d.refundAmount === "" ? undefined : d.refundAmount, cancelReason: d.cancelReason || undefined,
    actor: session.name,
  };
  if (patch.status === "cancelled" && before.status !== "cancelled" && !patch.cancelReason) return fail("Give a reason for the cancellation.");
  // Cash on delivery is paid when the dress is handed over, unless the administrator says otherwise.
  if (patch.status === "delivered" && before.paymentMethod === "cod" && !patch.paymentStatus && before.paymentStatus === "unpaid") patch.paymentStatus = "paid";
  if (patch.status === "shipped" && before.status !== "shipped" && !patch.courier && !before.fulfilment.courier) return fail("Name the courier before marking the order as shipped.");
  const result = await provider.updateOrder(d.id, patch);
  if (!result.ok) {
    if (result.code === "TRANSITION") return fail(`An order cannot go from ${before.status} to ${patch.status}.`);
    if (result.code === "STOCK") return fail("Stock could not be returned.");
    return fail("Order not found.");
  }
  const changed = patch.status && patch.status !== before.status;
  await audit(session, changed ? "order.status" : "order.update", "order", d.id, changed ? `${before.number}: ${before.status} → ${patch.status}` : `${before.number}: details updated`, { paymentStatus: patch.paymentStatus, courier: patch.courier, trackingNumber: patch.trackingNumber });
  logger.info("admin.order.updated", { id: d.id, status: patch.status, by: session.sub });
  if (changed) {
    const order = result.order;
    after(() => notifyOrderStatus(order, order.status));
  }
  revalidatePath(`/admin/orders/${d.id}`);
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  const label: Record<OrderStatus, string> = { pending: "received", confirmed: "confirmed", processing: "being prepared", shipped: "dispatched", delivered: "delivered", cancelled: "cancelled", refunded: "refunded" };
  return { status: "success", message: changed ? `Order marked as ${label[patch.status!]}.` : "Order updated." };
}

/* ───────────── Enquiries ───────────── */
export async function setEnquiryStatus(formData: FormData) {
  const session = await requirePermission("enquiries.update");
  const parsed = z.object({ id: z.string().min(1), status: z.enum(["new", "read", "replied", "closed"]) }).safeParse({ id: formData.get("id"), status: formData.get("status") });
  if (!parsed.success) return;
  await (await getProvider()).updateEnquiryStatus(parsed.data.id, parsed.data.status);
  await audit(session, "enquiry.status", "enquiry", parsed.data.id, `Enquiry marked ${parsed.data.status}`);
  revalidatePath("/admin/enquiries");
}

/* ───────────── Discounts ───────────── */
const discountSchema = z.object({
  id: z.string().optional(),
  code: z.string().trim().min(2).max(32).regex(/^[A-Za-z0-9-]+$/, "letters, digits and hyphens only"),
  type: z.enum(["percent", "fixed", "free_shipping"]),
  value: z.coerce.number().min(0).max(1_000_000),
  minSubtotal: z.union([z.literal(""), z.coerce.number().min(0)]),
  startsAt: z.string().trim().max(30),
  endsAt: z.string().trim().max(30),
  usageLimit: z.union([z.literal(""), z.coerce.number().int().min(0)]),
  note: z.string().trim().max(200),
});

export async function saveDiscount(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requirePermission("discounts.manage");
  const parsed = discountSchema.safeParse({
    id: formData.get("id") || undefined, code: formData.get("code"), type: formData.get("type"), value: formData.get("value") || "0", minSubtotal: formData.get("minSubtotal") ?? "",
    startsAt: formData.get("startsAt") ?? "", endsAt: formData.get("endsAt") ?? "", usageLimit: formData.get("usageLimit") ?? "", note: formData.get("note") ?? "",
  });
  if (!parsed.success) return fail(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
  const d = parsed.data;
  if (d.type === "percent" && d.value > 100) return fail("A percentage cannot exceed 100.");
  const toIso = (v: string) => (v ? new Date(v).toISOString() : null);
  const provider = await getProvider();
  const existing = d.id ? (await provider.listDiscounts()).find((x) => x.id === d.id) : undefined;
  const clash = await provider.getDiscountByCode(d.code);
  if (clash && clash.id !== existing?.id) return fail(`The code ${d.code.toUpperCase()} already exists.`);
  const discount: DiscountCode = {
    id: existing?.id ?? generateId("disc_"), code: d.code.toUpperCase(), type: d.type, value: d.type === "free_shipping" ? 0 : d.value,
    minSubtotal: d.minSubtotal === "" ? null : d.minSubtotal, startsAt: toIso(d.startsAt), endsAt: toIso(d.endsAt),
    usageLimit: d.usageLimit === "" ? null : d.usageLimit, usedCount: existing?.usedCount ?? 0, active: on(formData, "active"), note: d.note || undefined,
    createdAt: existing?.createdAt ?? new Date().toISOString(),
  };
  await provider.upsertDiscount(discount);
  await audit(session, existing ? "discount.update" : "discount.create", "discount", discount.id, `${discount.code}: ${discount.type} ${discount.value}`);
  revalidatePath("/admin/discounts");
  return { status: "success", message: `Code ${discount.code} saved.` };
}

export async function deleteDiscount(formData: FormData) {
  const session = await requirePermission("discounts.manage");
  const id = str(formData, "id");
  if (!id) return;
  await (await getProvider()).deleteDiscount(id);
  await audit(session, "discount.delete", "discount", id, `Deleted discount ${id}`);
  revalidatePath("/admin/discounts");
}

/* ───────────── Categories and collections ───────────── */
export async function saveCategory(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requirePermission("products.edit");
  const parsed = z.object({ id: z.string().optional(), slug: z.string().trim().min(2).max(60), name_en: z.string().trim().min(1), name_ar: z.string().trim().min(1), sortOrder: z.coerce.number().int().min(0).max(999) })
    .safeParse({ id: formData.get("id") || undefined, slug: formData.get("slug"), name_en: formData.get("name_en"), name_ar: formData.get("name_ar"), sortOrder: formData.get("sortOrder") || "0" });
  if (!parsed.success) return fail(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
  const d = parsed.data;
  const provider = await getProvider();
  const all = await provider.listCategories(true);
  const existing = d.id ? all.find((c) => c.id === d.id) : undefined;
  const slug = slugify(d.slug);
  if (all.some((c) => c.slug === slug && c.id !== existing?.id)) return fail(`Another category uses the slug ${slug}.`);
  const parentSlug = slugify(str(formData, "parentSlug")) || undefined;
  if (parentSlug && (parentSlug === slug || !all.some((c) => c.slug === parentSlug && !c.parentSlug))) return fail(`The parent must be an existing top-level category; ${parentSlug} is not.`);
  const seoTitle = localized(formData, "seoTitle"), seoDescription = localized(formData, "seoDescription");
  const category: Category = {
    id: existing?.id ?? `cat_${slug.replace(/-/g, "_")}`, slug, kind: "dresses",
    name: localized(formData, "name"), description: localized(formData, "description"),
    image: safeImageSrc(str(formData, "image")) || existing?.image || "", heroImage: safeImageSrc(str(formData, "heroImage")) || existing?.heroImage,
    seo: seoTitle.en || seoTitle.ar ? { title: seoTitle, description: seoDescription } : existing?.seo,
    sortOrder: d.sortOrder, isActive: on(formData, "isActive"), parentSlug,
  };
  await provider.upsertCategory(category);
  await audit(session, existing ? "category.update" : "category.create", "category", category.id, `${category.name.en} (${category.slug})`);
  revalidatePath("/", "layout");
  return { status: "success", message: `Category ${category.name.en} saved.` };
}

export async function saveCollection(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requirePermission("products.edit");
  const parsed = z.object({ id: z.string().optional(), slug: z.string().trim().min(2).max(60), name_en: z.string().trim().min(1), name_ar: z.string().trim().min(1) })
    .safeParse({ id: formData.get("id") || undefined, slug: formData.get("slug"), name_en: formData.get("name_en"), name_ar: formData.get("name_ar") });
  if (!parsed.success) return fail(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
  const d = parsed.data;
  const provider = await getProvider();
  const all = await provider.listCollections(true);
  const existing = d.id ? all.find((c) => c.id === d.id) : undefined;
  const slug = slugify(d.slug);
  if (all.some((c) => c.slug === slug && c.id !== existing?.id)) return fail(`Another collection uses the slug ${slug}.`);
  const productIds = formData.getAll("productIds").map(String).filter(Boolean).slice(0, 500);
  const collection: Collection = {
    id: existing?.id ?? `col_${slug.replace(/-/g, "_")}`, slug, name: localized(formData, "name"), description: localized(formData, "description"),
    image: safeImageSrc(str(formData, "image")) || existing?.image || "", productIds, isActive: on(formData, "isActive"),
  };
  await provider.upsertCollection(collection);
  await audit(session, existing ? "collection.update" : "collection.create", "collection", collection.id, `${collection.name.en}: ${productIds.length} products`);
  revalidatePath("/", "layout");
  return { status: "success", message: `Collection ${collection.name.en} saved.` };
}

/* ───────────── Team ───────────── */
export async function inviteTeamMember(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requirePermission("team.manage");
  const parsed = z.object({ email: z.string().trim().email().max(254), fullName: z.string().trim().min(1).max(120), role: z.enum(["owner", "admin", "staff"]) })
    .safeParse({ email: formData.get("email"), fullName: formData.get("fullName"), role: formData.get("role") });
  if (!parsed.success) return fail("Enter a name, a valid email and a role.");
  const result = await (await getProvider()).inviteTeamMember(parsed.data);
  if (!result.ok) return fail(result.message);
  await audit(session, "team.invite", "profile", result.member.id, `Invited ${parsed.data.email} as ${parsed.data.role}`);
  revalidatePath("/admin/team");
  return { status: "success", message: `Invitation sent to ${parsed.data.email}.` };
}

export async function setTeamRole(formData: FormData) {
  const session = await requirePermission("team.manage");
  const id = str(formData, "id"), role = str(formData, "role");
  if (!id || !(isAdminRole(role) || role === "customer")) return;
  if (id === session.sub && role !== "owner") return; // an owner cannot demote themselves and lock the team out
  await (await getProvider()).setTeamRole(id, role as "owner" | "admin" | "staff" | "customer");
  await audit(session, "team.role", "profile", id, role === "customer" ? "Removed from the team" : `Role set to ${role}`);
  revalidatePath("/admin/team");
}

/* ───────────── Settings ───────────── */
export async function saveSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requirePermission("settings.edit");
  const provider = await getProvider();
  const current = await provider.getSettings();
  const money = z.coerce.number().min(0).max(100000);
  const num = (k: string) => { const r = money.safeParse(str(formData, k) || "0"); return r.success ? r.data : 0; };
  const url = (k: string) => safeHttpUrl(str(formData, k));
  const emails = (k: string) => str(formData, k).split(/[\n,;]+/).map((s) => s.trim().toLowerCase()).filter((s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)).slice(0, 10);
  const email = (k: string) => { const v = str(formData, k); return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? v : ""; };
  const threshold = str(formData, "freeShippingThreshold") ? money.safeParse(str(formData, "freeShippingThreshold")) : null;

  // Shipping methods: existing ones by id, plus one new row when a name was typed.
  const shippingMethods = current.shippingMethods
    .filter((m) => !on(formData, `ship_${m.id}_remove`))
    .map((m) => ({
      ...m, fee: num(`ship_${m.id}_fee`), enabled: on(formData, `ship_${m.id}_enabled`),
      name: { en: str(formData, `ship_${m.id}_name_en`) || m.name.en, ar: str(formData, `ship_${m.id}_name_ar`) || m.name.ar },
      estimate: { en: str(formData, `ship_${m.id}_eta_en`), ar: str(formData, `ship_${m.id}_eta_ar`) },
    }));
  if (str(formData, "ship_new_name_en")) {
    shippingMethods.push({
      id: `ship_${slugify(str(formData, "ship_new_name_en")).slice(0, 24) || generateId()}`, name: { en: str(formData, "ship_new_name_en"), ar: str(formData, "ship_new_name_ar") || str(formData, "ship_new_name_en") },
      description: { en: "", ar: "" }, fee: num("ship_new_fee"), estimate: { en: str(formData, "ship_new_eta_en"), ar: str(formData, "ship_new_eta_ar") }, enabled: true, sortOrder: shippingMethods.length + 1,
    });
  }
  if (!shippingMethods.some((m) => m.enabled)) return fail("Keep at least one delivery method enabled.");

  const lowStock = z.coerce.number().int().min(0).max(1000).safeParse(str(formData, "lowStockThreshold") || "2");
  const patch: Partial<SiteSettings> = {
    freeShippingThreshold: threshold && threshold.success ? threshold.data : null,
    shippingMethods,
    paymentMethods: current.paymentMethods.map((m) => ({ ...m, enabled: on(formData, `pay_${m.id}_enabled`), live: on(formData, `pay_${m.id}_live`), provider: str(formData, `pay_${m.id}_provider`) })),
    business: {
      legalName: str(formData, "legalName"), tradeName: str(formData, "tradeName") || "LA EDEL", email: email("email"), phone: str(formData, "phone").slice(0, 30), whatsapp: str(formData, "whatsapp").slice(0, 30),
      addressLine: str(formData, "addressLine"), city: str(formData, "city") || "Doha", country: str(formData, "country") || "Qatar", crNumber: str(formData, "crNumber"), vatNumber: str(formData, "vatNumber"),
    },
    social: { instagram: url("instagram"), tiktok: url("tiktok"), snapchat: url("snapchat"), pinterest: url("pinterest") },
    seo: { allowIndexing: on(formData, "allowIndexing"), siteUrl: url("siteUrl") || current.seo.siteUrl },
    announcement: { en: str(formData, "announcement_en"), ar: str(formData, "announcement_ar") },
    notifications: {
      fromName: str(formData, "fromName") || "LA EDEL", fromEmail: email("fromEmail"), replyTo: email("replyTo"),
      orderRecipients: emails("orderRecipients"), enquiryRecipients: emails("enquiryRecipients"), customerEmails: on(formData, "customerEmails"),
    },
    inventory: { lowStockThreshold: lowStock.success ? lowStock.data : 2 },
  };
  if (!patch.paymentMethods?.some((m) => m.enabled)) return fail("Keep at least one payment method enabled.");
  try {
    await provider.updateSettings(patch);
  } catch (err) {
    logger.error("admin.settings.failed", err);
    return fail("Settings could not be saved. Please try again.");
  }
  await audit(session, "settings.update", "settings", "1", "Settings saved", { live: patch.paymentMethods?.filter((m) => m.live).map((m) => m.id) });
  revalidatePath("/", "layout");
  return { status: "success", message: "Settings saved." };
}

/* ───────────── Content ───────────── */
export async function saveContent(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requirePermission("content.edit");
  const provider = await getProvider();
  const current = await provider.getContent();
  const href = (v: string, fallback: string) => (/^\/(?!\/)[a-z0-9\-\/?=&,#]*$/i.test(v) ? v : fallback);

  // Homepage banners: every existing one by id, an added one when a title was typed; exactly one is active.
  const ids = formData.getAll("banner_id").map(String);
  let banners: HomepageBanner[] = ids.map((id) => {
    const b = current.banners.find((x) => x.id === id) ?? { id, eyebrow: { en: "", ar: "" }, title: { en: "", ar: "" }, body: { en: "", ar: "" }, ctaLabel: { en: "", ar: "" }, ctaHref: "/shop", image: "", active: false };
    return {
      ...b,
      eyebrow: localized(formData, `banner_${id}_eyebrow`), title: localized(formData, `banner_${id}_title`), body: localized(formData, `banner_${id}_body`),
      ctaLabel: localized(formData, `banner_${id}_cta`), ctaHref: href(str(formData, `banner_${id}_href`), b.ctaHref || "/shop"),
      image: safeImageSrc(str(formData, `banner_${id}_image`)) || b.image, imagePortrait: safeImageSrc(str(formData, `banner_${id}_image_portrait`)) || b.imagePortrait,
      active: str(formData, "activeBanner") === id,
    };
  }).filter((b) => !on(formData, `banner_${b.id}_remove`));
  if (str(formData, "banner_new_title_en")) {
    const id = generateId("banner_");
    banners.push({
      id, eyebrow: localized(formData, "banner_new_eyebrow"), title: localized(formData, "banner_new_title"), body: localized(formData, "banner_new_body"),
      ctaLabel: localized(formData, "banner_new_cta"), ctaHref: href(str(formData, "banner_new_href"), "/shop"),
      image: safeImageSrc(str(formData, "banner_new_image")) || current.banners[0]?.image || "", imagePortrait: safeImageSrc(str(formData, "banner_new_image_portrait")) || undefined,
      active: str(formData, "activeBanner") === "new",
    });
  }
  if (!banners.length) return fail("Keep at least one homepage banner.");
  if (!banners.some((b) => b.active)) banners = banners.map((b, i) => ({ ...b, active: i === 0 }));

  const featuredCollectionSlugs = formData.getAll("featuredCollectionSlugs").map(String).map(slugify).filter(Boolean).slice(0, 6);

  const policies = { ...current.policies };
  for (const k of ["shipping", "returns", "privacy", "terms"] as const) {
    policies[k] = {
      ...policies[k],
      title: { en: str(formData, `${k}_title_en`) || policies[k].title.en, ar: str(formData, `${k}_title_ar`) || policies[k].title.ar },
      body: { en: str(formData, `${k}_body_en`) || policies[k].body.en, ar: str(formData, `${k}_body_ar`) || policies[k].body.ar },
      approved: on(formData, `${k}_approved`),
      updatedAt: new Date().toISOString(),
    };
  }
  try {
    await provider.updateContent({ banners, featuredCollectionSlugs, policies });
  } catch (err) {
    logger.error("admin.content.failed", err);
    return fail("Content could not be saved. Please try again.");
  }
  await audit(session, "content.update", "content", "1", `Content saved: ${banners.length} banners, active ${banners.find((b) => b.active)?.title.en ?? ""}`);
  revalidatePath("/", "layout");
  return { status: "success", message: "Content saved." };
}
