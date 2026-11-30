"use server";
import { cookies, headers } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ADMIN_COOKIE, demoAdminPassword, signAdminToken } from "@/features/admin/auth";
import { requireAdmin } from "@/features/admin/session";
import { getProvider, isSupabaseConfigured } from "@/services/data/provider";
import { SIZES, type Product, type OrderStatus, type PaymentStatus, type SiteSettings, type Size } from "@/types/index";
import { slugify } from "@/lib/utils";
import { safeHttpUrl, safeImageSrc } from "@/lib/url";
import { logger } from "@/lib/logger";
import { BRAND } from "@/constants/index";

export type ActionState = { status: "idle" | "success" | "error"; message?: string };

/* ───────────── Auth ───────────── */
/** Constant-time string comparison via fixed-length digests. */
function safeEqual(a: string, b: string) {
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
}

const attempts = new Map<string, { count: number; until: number }>();
function throttled(key: string) {
  const a = attempts.get(key);
  return a ? a.count >= 5 && Date.now() < a.until : false;
}
function recordFailure(key: string) {
  const a = attempts.get(key) ?? { count: 0, until: 0 };
  a.count += 1;
  if (a.count >= 5) a.until = Date.now() + 15 * 60 * 1000;
  attempts.set(key, a);
}

export async function adminLogin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  // Keyed by client, not by target account, so a flood cannot lock a real admin out.
  const key = `${ip}:${email || "demo"}`;
  if (throttled(key)) return { status: "error", message: "Too many attempts. Please try again in 15 minutes." };
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");
  let session: { sub: string; name: string; mode: "demo" | "supabase" } | null = null;

  if (isSupabaseConfigured() && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const { supabaseServer } = await import("@/services/supabase/server");
    const { supabaseAdmin } = await import("@/services/supabase/admin");
    const sb = await supabaseServer();
    const { data, error } = await sb!.auth.signInWithPassword({ email, password });
    if (error || !data.user) { recordFailure(key); return { status: "error", message: "Invalid email or password." }; }
    const { data: profile } = await supabaseAdmin().from("profiles").select("role, full_name").eq("id", data.user.id).maybeSingle();
    if (profile?.role !== "admin") { await sb!.auth.signOut(); return { status: "error", message: "This account does not have administrator access." }; }
    session = { sub: data.user.id, name: profile.full_name || email, mode: "supabase" };
  } else {
    const demo = demoAdminPassword();
    if (!demo) return { status: "error", message: "Admin access is not configured. Set ADMIN_DEMO_PASSWORD or Supabase credentials." };
    if (!safeEqual(password, demo)) { recordFailure(key); return { status: "error", message: "Invalid password." }; }
    session = { sub: "demo-admin", name: email || "Demo administrator", mode: "demo" };
  }
  attempts.delete(key);
  logger.info("admin.login", { mode: session.mode });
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
const localized = (formData: FormData, key: string) => ({ en: String(formData.get(`${key}_en`) ?? "").trim(), ar: String(formData.get(`${key}_ar`) ?? "").trim() });

const productSchema = z.object({
  id: z.string().optional(),
  sku: z.string().trim().min(2).max(40),
  slug: z.string().trim().min(2).max(80),
  name_en: z.string().trim().min(1), name_ar: z.string().trim().min(1),
  description_en: z.string().trim().min(1), description_ar: z.string().trim().min(1),
  categorySlug: z.string().min(1),
  price: z.coerce.number().min(0).max(1_000_000),
  status: z.enum(["active", "draft", "archived"]),
});

const colorCode = (slug: string) => slug.split("-").map((w) => w[0]).join("").toUpperCase().padEnd(2, "X");

export async function saveProduct(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const raw = Object.fromEntries(formData.entries());
  const parsed = productSchema.safeParse(raw);
  if (!parsed.success) return { status: "error", message: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ") };
  const d = parsed.data;
  const provider = await getProvider();
  const categories = await provider.listCategories();
  const category = categories.find((c) => c.slug === d.categorySlug);
  if (!category) return { status: "error", message: "Unknown category." };
  const existing = d.id ? await provider.getProductById(d.id) : null;
  const id = existing?.id ?? `prod_${slugify(d.sku)}`;
  const now = new Date().toISOString();
  const str = (k: string) => String(formData.get(k) ?? "").trim();

  const details = [0, 1, 2, 3]
    .map((i) => ({ en: str(`detail_${i}_en`), ar: str(`detail_${i}_ar`) }))
    .filter((x) => x.en || x.ar);

  // Up to four colourways, each with its own photography and per-size stock.
  const colorways = [0, 1, 2, 3]
    .map((i) => {
      const nameEn = str(`cw_${i}_name_en`);
      if (!nameEn) return null;
      const slug = slugify(str(`cw_${i}_slug`) || nameEn);
      const hex = /^#[0-9a-fA-F]{6}$/.test(str(`cw_${i}_hex`)) ? str(`cw_${i}_hex`) : BRAND.green;
      const images = str(`cw_${i}_images`).split("\n").map((l) => safeImageSrc(l)).filter(Boolean)
        .map((url, k) => ({ id: `${id}-${slug}-img-${k + 1}`, url, kind: (k === 0 ? "front" : "detail") as "front" | "detail", sortOrder: k + 1, alt: { en: `${d.name_en} in ${nameEn} — view ${k + 1}`, ar: `${d.name_ar} بلون ${str(`cw_${i}_name_ar`) || nameEn} — صورة ${k + 1}` } }));
      return { slug, name: { en: nameEn, ar: str(`cw_${i}_name_ar`) || nameEn }, hex, images, stock: SIZES.map((size) => { const n = Math.floor(Number(formData.get(`cw_${i}_stock_${size}`) ?? 0)); return Number.isFinite(n) ? Math.min(100_000, Math.max(0, n)) : 0; }) };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null);
  if (colorways.length === 0) return { status: "error", message: "Add at least one colourway." };

  const variants = colorways.flatMap((c) => SIZES.map((size: Size, i) => ({
    id: `${slugify(d.slug)}-${c.slug}-${size.toLowerCase()}`, sku: `${d.sku}-${colorCode(c.slug)}-${size}`, colorSlug: c.slug, size, stock: c.stock[i] ?? 0,
  })));

  const product: Product = {
    id, sku: d.sku, slug: slugify(d.slug),
    name: localized(formData, "name"), description: localized(formData, "description"), details,
    categoryId: category.id, categorySlug: category.slug,
    price: d.price, compareAtPrice: null, currency: "QAR",
    color: { slug: colorways[0].slug, name: colorways[0].name, hex: colorways[0].hex },
    colorways: colorways.map(({ slug, name, hex, images }) => ({ slug, name, hex, images })),
    sizes: [...SIZES], images: colorways[0].images, variants,
    featured: formData.get("featured") === "on", newArrival: formData.get("newArrival") === "on",
    status: d.status,
    seo: { title: localized(formData, "seoTitle"), description: localized(formData, "seoDescription") },
    createdAt: existing?.createdAt ?? now, updatedAt: now,
  };
  try {
    await provider.upsertProduct(product);
  } catch (err) {
    logger.error("admin.product.failed", err, { id });
    return { status: "error", message: "The product could not be saved. Please try again." };
  }
  revalidatePath("/", "layout");
  redirect(`/admin/products/${product.id}?saved=1`);
}

export async function setProductStatus(id: string, status: Product["status"]) {
  await requireAdmin();
  await (await getProvider()).setProductStatus(id, status);
  revalidatePath("/", "layout");
  revalidatePath("/admin/products");
}

/* ───────────── Orders ───────────── */
const orderUpdateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"]),
  paymentStatus: z.enum(["", "unpaid", "test", "authorised", "paid", "refunded", "failed"]).optional(),
  note: z.string().trim().max(1000).optional(),
});

export async function updateOrderStatus(formData: FormData) {
  const admin = await requireAdmin();
  const parsed = orderUpdateSchema.safeParse({ id: formData.get("id"), status: formData.get("status"), paymentStatus: formData.get("paymentStatus") ?? "", note: formData.get("note") ?? "" });
  if (!parsed.success) { logger.warn("admin.order.invalid", { issues: parsed.error.issues.length }); return; }
  const { id, status, paymentStatus, note } = parsed.data;
  await (await getProvider()).updateOrder(id, { status: status as OrderStatus, paymentStatus: (paymentStatus || undefined) as PaymentStatus | undefined, note: note || undefined });
  logger.info("admin.order.updated", { id, status, by: admin.sub });
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}

/* ───────────── Enquiries ───────────── */
export async function setEnquiryStatus(formData: FormData) {
  await requireAdmin();
  const parsed = z.object({ id: z.string().min(1), status: z.enum(["new", "read", "replied", "closed"]) }).safeParse({ id: formData.get("id"), status: formData.get("status") });
  if (!parsed.success) return;
  await (await getProvider()).updateEnquiryStatus(parsed.data.id, parsed.data.status);
  revalidatePath("/admin/enquiries");
}

/* ───────────── Settings ───────────── */
export async function saveSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const provider = await getProvider();
  const current = await provider.getSettings();
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const money = z.coerce.number().min(0).max(100000);
  const num = (k: string) => { const r = money.safeParse(str(k) || "0"); return r.success ? r.data : 0; };
  const url = (k: string) => safeHttpUrl(str(k));
  const threshold = str("freeShippingThreshold") ? money.safeParse(str("freeShippingThreshold")) : null;
  const patch: Partial<SiteSettings> = {
    freeShippingThreshold: threshold && threshold.success ? threshold.data : null,
    shippingMethods: current.shippingMethods.map((m) => ({
      ...m,
      fee: num(`ship_${m.id}_fee`),
      enabled: formData.get(`ship_${m.id}_enabled`) === "on",
      name: { en: str(`ship_${m.id}_name_en`) || m.name.en, ar: str(`ship_${m.id}_name_ar`) || m.name.ar },
      estimate: { en: str(`ship_${m.id}_eta_en`), ar: str(`ship_${m.id}_eta_ar`) },
    })),
    paymentMethods: current.paymentMethods.map((m) => ({
      ...m,
      enabled: formData.get(`pay_${m.id}_enabled`) === "on",
      live: formData.get(`pay_${m.id}_live`) === "on",
      provider: str(`pay_${m.id}_provider`),
    })),
    business: {
      legalName: str("legalName"), tradeName: str("tradeName") || "LA EDEL", email: str("email"), phone: str("phone"), whatsapp: str("whatsapp"),
      addressLine: str("addressLine"), city: str("city") || "Doha", country: str("country") || "Qatar", crNumber: str("crNumber"), vatNumber: str("vatNumber"),
    },
    social: { instagram: url("instagram"), tiktok: url("tiktok"), snapchat: url("snapchat"), pinterest: url("pinterest") },
    seo: { allowIndexing: formData.get("allowIndexing") === "on", siteUrl: url("siteUrl") || current.seo.siteUrl },
    announcement: { en: str("announcement_en"), ar: str("announcement_ar") },
  };
  try {
    await provider.updateSettings(patch);
  } catch (err) {
    logger.error("admin.settings.failed", err);
    return { status: "error", message: "Settings could not be saved. Please try again." };
  }
  revalidatePath("/", "layout");
  return { status: "success", message: "Settings saved." };
}

/* ───────────── Content ───────────── */
export async function saveContent(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const provider = await getProvider();
  const current = await provider.getContent();
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const banner = current.banners[0];
  const banners = banner ? [{
    ...banner,
    eyebrow: { en: str("hero_eyebrow_en"), ar: str("hero_eyebrow_ar") },
    title: { en: str("hero_title_en"), ar: str("hero_title_ar") },
    body: { en: str("hero_body_en"), ar: str("hero_body_ar") },
    ctaLabel: { en: str("hero_cta_en"), ar: str("hero_cta_ar") },
    ctaHref: /^\/(?!\/)[a-z0-9\-\/?=&,]*$/i.test(str("hero_href")) ? str("hero_href") : "/shop",
    image: safeImageSrc(str("hero_image")) || banner.image,
    imagePortrait: safeImageSrc(str("hero_image_portrait")) || banner.imagePortrait,
  }, ...current.banners.slice(1)] : current.banners;
  const policies = { ...current.policies };
  for (const k of ["shipping", "returns", "privacy", "terms"] as const) {
    policies[k] = {
      ...policies[k],
      title: { en: str(`${k}_title_en`) || policies[k].title.en, ar: str(`${k}_title_ar`) || policies[k].title.ar },
      body: { en: str(`${k}_body_en`) || policies[k].body.en, ar: str(`${k}_body_ar`) || policies[k].body.ar },
      approved: formData.get(`${k}_approved`) === "on",
      updatedAt: new Date().toISOString(),
    };
  }
  try {
    await provider.updateContent({ banners, policies });
  } catch (err) {
    logger.error("admin.content.failed", err);
    return { status: "error", message: "Content could not be saved. Please try again." };
  }
  revalidatePath("/", "layout");
  return { status: "success", message: "Content saved." };
}
