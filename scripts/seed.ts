/**
 * Seed — loads the catalogue (the photographed gowns and the day samples),
 * categories, collections, default settings and content into Supabase.
 * Safe to re-run: every write is an upsert and existing stock is kept.
 *
 *   NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npm run db:seed
 *
 * Optionally promote an admin:  ADMIN_EMAIL=you@example.com npm run db:seed
 * (the user must already exist in Supabase Auth).
 */
import { createClient } from "@supabase/supabase-js";
import { products } from "@/services/data/seed/products";
import { categories, collections } from "@/services/data/seed/categories";
import { defaultContent, defaultSettings } from "@/services/data/seed/settings";

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE;
  if (!url || !key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
  const db = createClient(url, key, { auth: { persistSession: false } });

  const fail = (step: string, error: unknown) => {
    if (error) throw new Error(`${step}: ${JSON.stringify(error)}`);
  };

  fail("categories", (await db.from("categories").upsert(categories.map((c) => ({
    id: c.id, slug: c.slug, kind: c.kind, name: c.name, description: c.description, image: c.image, hero_image: c.heroImage ?? null,
    seo_title: c.seo?.title ?? {}, seo_description: c.seo?.description ?? {}, sort_order: c.sortOrder, is_active: c.isActive, parent_slug: c.parentSlug ?? null,
  })))).error);

  fail("collections", (await db.from("collections").upsert(collections.map((c) => ({
    id: c.id, slug: c.slug, name: c.name, description: c.description, image: c.image, is_active: c.isActive,
  })))).error);

  fail("products", (await db.from("products").upsert(products.map((p) => ({
    id: p.id, sku: p.sku, slug: p.slug, name: p.name, description: p.description, details: p.details,
    category_id: p.categoryId, price: p.price, compare_at_price: p.compareAtPrice ?? null, currency: p.currency,
    color_slug: p.color.slug, color_name: p.color.name, color_hex: p.color.hex, colorways: p.colorways,
    featured: p.featured, new_arrival: p.newArrival, status: p.status,
    seo_title: p.seo.title, seo_description: p.seo.description, created_at: p.createdAt, updated_at: p.updatedAt,
  })))).error);

  // Variants: new ones take the seed's opening stock; existing ones keep the stock the ledger says they have.
  const { data: existingVariants } = await db.from("product_variants").select("id");
  const known = new Set((existingVariants ?? []).map((v: { id: string }) => v.id));
  fail("variants", (await db.from("product_variants").upsert(products.flatMap((p) => p.variants.map((v) => ({
    id: v.id, product_id: p.id, sku: v.sku, color_slug: v.colorSlug, size: v.size, ...(known.has(v.id) ? {} : { stock: v.stock }),
  }))), { onConflict: "id" })).error);

  fail("images", (await db.from("product_images").upsert(products.flatMap((p) => p.images.map((i) => ({
    id: i.id, product_id: p.id, url: i.url, alt: i.alt, kind: i.kind, sort_order: i.sortOrder,
  }))))).error);

  fail("collection_products", (await db.from("collection_products").upsert(
    products.filter((p) => p.newArrival).map((p) => ({ collection_id: "col_new", product_id: p.id })),
  )).error);

  fail("settings", (await db.from("site_settings").upsert({ id: 1, data: defaultSettings })).error);
  fail("content", (await db.from("site_content").upsert({ id: 1, data: defaultContent })).error);

  // The first administrator: ADMIN_EMAIL becomes the owner. The user must already exist in Supabase Auth
  // (Authentication → Users → Add user), or be invited later from Admin → Team by an owner.
  if (process.env.ADMIN_EMAIL) {
    const { data, error } = await db.from("profiles").update({ role: "owner" }).eq("email", process.env.ADMIN_EMAIL).select("id");
    fail("admin", error);
    if (!data?.length) console.warn(`No profile for ${process.env.ADMIN_EMAIL}: create the user in Supabase Auth first, then re-run.`);
    else console.log(`${process.env.ADMIN_EMAIL} is the owner`);
  }
  console.log(`Seeded ${products.length} products, ${categories.length} categories, ${collections.length} collections, settings and content.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
