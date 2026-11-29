"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ADMIN_COOKIE, demoAdminPassword, signAdminToken } from "@/lib/admin-auth";
import { requireAdmin } from "@/lib/admin-session";
import { getProvider, isSupabaseConfigured } from "@/lib/data/provider";
import { SIZES, type Product, type OrderStatus, type PaymentStatus, type SiteSettings, type Size } from "@/lib/types";
import { slugify } from "@/lib/utils";

export type ActionState = { status: "idle" | "success" | "error"; message?: string };

/* ───────────── Auth ───────────── */
export async function adminLogin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");
  let session: { sub: string; name: string; mode: "demo" | "supabase" } | null = null;

  if (isSupabaseConfigured() && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const { supabaseServer } = await import("@/lib/supabase/server");
    const { supabaseAdmin } = await import("@/lib/supabase/admin");
    const sb = await supabaseServer();
    const { data, error } = await sb!.auth.signInWithPassword({ email, password });
    if (error || !data.user) return { status: "error", message: "Invalid email or password." };
    const { data: profile } = await supabaseAdmin().from("profiles").select("role, full_name").eq("id", data.user.id).maybeSingle();
    if (profile?.role !== "admin") { await sb!.auth.signOut(); return { status: "error", message: "This account does not have administrator access." }; }
    session = { sub: data.user.id, name: profile.full_name || email, mode: "supabase" };
  } else {
    const demo = demoAdminPassword();
    if (!demo) return { status: "error", message: "Admin access is not configured. Set ADMIN_DEMO_PASSWORD or Supabase credentials." };
    if (password !== demo) return { status: "error", message: "Invalid password." };
    session = { sub: "demo-admin", name: email || "Demo administrator", mode: "demo" };
  }
  const token = await signAdminToken(session);
  (await cookies()).set(ADMIN_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 12 });
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function adminLogout() {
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
  price: z.coerce.number().min(0),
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
      const hex = /^#[0-9a-fA-F]{6}$/.test(str(`cw_${i}_hex`)) ? str(`cw_${i}_hex`) : "#1F3F34";
      const images = str(`cw_${i}_images`).split("\n").map((l) => l.trim()).filter(Boolean)
        .map((url, k) => ({ id: `${id}-${slug}-img-${k + 1}`, url, kind: (k === 0 ? "front" : "detail") as "front" | "detail", sortOrder: k + 1, alt: { en: `${d.name_en} in ${nameEn} — view ${k + 1}`, ar: `${d.name_ar} بلون ${str(`cw_${i}_name_ar`) || nameEn} — صورة ${k + 1}` } }));
      return { slug, name: { en: nameEn, ar: str(`cw_${i}_name_ar`) || nameEn }, hex, images, stock: SIZES.map((size) => Math.max(0, Number(formData.get(`cw_${i}_stock_${size}`) ?? 0) || 0)) };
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
  await provider.upsertProduct(product);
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
export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const status = String(formData.get("status")) as OrderStatus;
  const paymentStatus = String(formData.get("paymentStatus") || "") as PaymentStatus | "";
  const note = String(formData.get("note") ?? "").trim();
  await (await getProvider()).updateOrder(id, { status, paymentStatus: paymentStatus || undefined, note: note || undefined });
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}

/* ───────────── Enquiries ───────────── */
export async function setEnquiryStatus(formData: FormData) {
  await requireAdmin();
  await (await getProvider()).updateEnquiryStatus(String(formData.get("id")), String(formData.get("status")) as "new" | "read" | "replied" | "closed");
  revalidatePath("/admin/enquiries");
}

/* ───────────── Settings ───────────── */
export async function saveSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const provider = await getProvider();
  const current = await provider.getSettings();
  const num = (k: string) => { const n = Number(formData.get(k)); return Number.isFinite(n) ? n : 0; };
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const patch: Partial<SiteSettings> = {
    freeShippingThreshold: str("freeShippingThreshold") ? num("freeShippingThreshold") : null,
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
    social: { instagram: str("instagram"), tiktok: str("tiktok"), snapchat: str("snapchat"), pinterest: str("pinterest") },
    seo: { allowIndexing: formData.get("allowIndexing") === "on", siteUrl: str("siteUrl") || current.seo.siteUrl },
    announcement: { en: str("announcement_en"), ar: str("announcement_ar") },
  };
  await provider.updateSettings(patch);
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
    ctaHref: str("hero_href") || "/shop",
    image: str("hero_image") || banner.image,
    imagePortrait: str("hero_image_portrait") || banner.imagePortrait,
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
  await provider.updateContent({ banners, policies });
  revalidatePath("/", "layout");
  return { status: "success", message: "Content saved." };
}
