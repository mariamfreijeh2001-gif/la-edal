import { ALL_SIZES, type Category, type Colorway, type Product, type ProductVariant, type Size } from "@/types/index";

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc";

export interface CatalogueFilters {
  q?: string;
  categories?: string[];
  sizes?: Size[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: SortKey;
}

/** Case-, accent- and tashkeel-insensitive; Arabic letter variants folded (أإآ→ا, ى→ي, ة→ه), tatweel removed. */
const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u0655\u0670\u0640]/g, "") // tashkeel and the combining hamza/madda that NFD splits off alef
    .replace(/[\u0623\u0625\u0622]/g, "\u0627").replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647");

/** Common ways customers describe what they want, mapped to words that appear in the catalogue. */
const SYNONYMS: Record<string, string[]> = {
  gown: ["dress", "evening"], gowns: ["dress", "evening"], wedding: ["evening", "occasion"], weddings: ["evening", "occasion"],
  eid: ["occasion"], ramadan: ["occasion"], party: ["evening"], cocktail: ["occasion"], graduation: ["occasion"],
  emrald: ["emerald"], burgundy: ["bordeaux"], maroon: ["bordeaux"], wine: ["bordeaux"], navy: ["midnight"], cream: ["ivory", "champagne"],
  "فستان": ["فساتين"], "عرس": ["سهره"], "اعراس": ["سهره"], "عيد": ["مناسبات"], "حفله": ["سهره"],
};

/** The categories that hold products themselves: those with nothing inside them. A parent such as evening dresses is a listing of its children. */
export const leafCategories = (categories: Category[]) => categories.filter((c) => !categories.some((o) => o.parentSlug === c.slug));
/** The categories inside a parent, in order. */
export const childCategories = (categories: Category[], parentSlug: string) => categories.filter((c) => c.parentSlug === parentSlug);

export interface SearchContext { categoryNames?: Record<string, string[]> }

export function searchProducts(products: Product[], query: string, ctx: SearchContext = {}) {
  const q = norm(query);
  const terms = q.split(/\s+/).filter(Boolean).flatMap((t) => [t, ...(SYNONYMS[t] ?? []).map(norm)]);
  return products
    .map((p) => {
      const hay = norm([
        p.name.en, p.name.ar, p.color.name.en, p.color.name.ar, p.categorySlug.replace(/-/g, " "), ...(ctx.categoryNames?.[p.categorySlug] ?? []),
        ...p.colorways.flatMap((c) => [c.name.en, c.name.ar]),
        p.description.en, p.description.ar, p.sku, ...p.details.flatMap((d) => [d.en, d.ar]),
      ].join(" "));
      const score = terms.reduce((s, t) => s + (norm(p.name.en).includes(t) || norm(p.name.ar).includes(t) ? 3 : hay.includes(t) ? 1 : 0), 0);
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
}

export function applyFilters(products: Product[], f: CatalogueFilters) {
  let list = f.q ? searchProducts(products, f.q) : [...products];
  if (f.categories?.length) list = list.filter((p) => f.categories!.includes(p.categorySlug));
  if (f.sizes?.length) list = list.filter((p) => p.variants.some((v) => f.sizes!.includes(v.size) && v.stock > 0));
  if (f.colors?.length) list = list.filter((p) => p.colorways.some((c) => f.colors!.includes(c.slug) && p.variants.some((v) => v.colorSlug === c.slug && v.stock > 0)));
  if (typeof f.minPrice === "number") list = list.filter((p) => p.price >= f.minPrice!);
  if (typeof f.maxPrice === "number") list = list.filter((p) => p.price <= f.maxPrice!);
  switch (f.sort) {
    case "newest": list.sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.sku.localeCompare(a.sku)); break;
    case "price-asc": list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    default: if (!f.q) list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.sku.localeCompare(b.sku));
  }
  return list;
}

export function parseFilters(sp: Record<string, string | string[] | undefined>): CatalogueFilters {
  const list = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? v.split(",") : []).filter(Boolean);
  const num = (v: string | string[] | undefined) => { const n = Number(Array.isArray(v) ? v[0] : v); return Number.isFinite(n) ? n : undefined; };
  const sort = (Array.isArray(sp.sort) ? sp.sort[0] : sp.sort) as SortKey | undefined;
  return {
    q: Array.isArray(sp.q) ? sp.q[0] : sp.q,
    categories: list(sp.category),
    sizes: list(sp.size).filter((x): x is Size => (ALL_SIZES as readonly string[]).includes(x)),
    colors: list(sp.color),
    minPrice: num(sp.min),
    maxPrice: num(sp.max),
    sort: ["featured", "newest", "price-asc", "price-desc"].includes(sort ?? "") ? sort : "featured",
  };
}

export function isInStock(p: Product) {
  return p.variants.some((v) => v.stock > 0);
}
export function isLowStock(p: Product) {
  const total = p.variants.reduce((s, v) => s + v.stock, 0);
  return total > 0 && total <= 3;
}

/* ── Colour × size helpers ─────────────────────────────────────────────── */
export function getColorway(p: Product, slug?: string | null): Colorway {
  return p.colorways.find((c) => c.slug === slug) ?? p.colorways[0];
}
export function variantFor(p: Product, colorSlug: string, size: Size): ProductVariant | undefined {
  return p.variants.find((v) => v.colorSlug === colorSlug && v.size === size);
}
/** Stock of a size within a colourway (0 when the combination does not exist). */
export function stockFor(p: Product, colorSlug: string, size: Size) {
  return variantFor(p, colorSlug, size)?.stock ?? 0;
}
export function colorwayInStock(p: Product, colorSlug: string) {
  return p.variants.some((v) => v.colorSlug === colorSlug && v.stock > 0);
}
/** Colourways that still have the given size. */
export function colorsForSize(p: Product, size: Size) {
  return p.colorways.filter((c) => stockFor(p, c.slug, size) > 0);
}
