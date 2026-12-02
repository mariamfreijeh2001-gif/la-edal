import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { isSupabaseConfigured } from "@/services/data/provider";
import { generateId } from "@/lib/utils";
import { logger } from "@/lib/logger";

/**
 * Product photographs uploaded from the admin. The file is re-encoded as WebP
 * at the catalogue's working size (no larger than 1600 px on the long side,
 * quality 86, metadata stripped) and stored in the Supabase "products" bucket
 * when the database is configured, otherwise under public/uploads so a local
 * demo works without any account. Returns the URL to put on the product.
 */
const MAX_SIDE = 1600;

export async function storeProductImage(input: Buffer, folder: string): Promise<string> {
  const image = sharp(input, { failOn: "none" }).rotate();
  const meta = await image.metadata();
  if (!meta.width || !meta.height) throw new Error("Not an image");
  const webp = await image.resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true }).webp({ quality: 86, effort: 5 }).toBuffer();
  const name = `${Date.now().toString(36)}-${generateId()}.webp`;
  const key = `${folder}/${name}`;

  if (isSupabaseConfigured()) {
    const { supabaseAdmin } = await import("@/services/supabase/admin");
    const storage = supabaseAdmin().storage.from("products");
    const { error } = await storage.upload(key, webp, { contentType: "image/webp", cacheControl: "31536000", upsert: false });
    if (error) { logger.error("upload.supabase", error); throw new Error(error.message); }
    return storage.getPublicUrl(key).data.publicUrl;
  }
  const dir = path.join(process.cwd(), "public", "uploads", "products", folder);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), webp);
  return `/uploads/products/${key}`;
}
