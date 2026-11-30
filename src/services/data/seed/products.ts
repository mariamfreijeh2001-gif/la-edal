import type { Colorway, Localized, Product, ProductImage, ProductVariant, Size } from "@/types/index";
import { SIZES } from "@/types/index";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SAMPLE CATALOGUE — DEMONSTRATION CONTENT
 *  Twelve sample dresses used while the real LA EDEL collection is prepared.
 *  Every price is a placeholder (QAR 100). Images are AI-generated editorial
 *  samples living in /public/products/<slug>/ and are meant to be replaced by
 *  official photography. Fabric, care and stock are intentionally not asserted.
 *  This file is also the source for `supabase/seed.ts`.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const SAMPLE_PRICE = 100;
const CREATED = "2026-11-01T09:00:00.000Z";

type Seed = {
  n: number;
  slug: string;
  name: Localized;
  category: "evening-dresses" | "occasion-dresses" | "everyday-elegance";
  color: { slug: string; name: Localized; hex: string };
  description: Localized;
  details: Localized[];
  featured?: boolean;
  newArrival?: boolean;
  /** Demo units per size, in SIZES order (default colourway). */
  stock?: number[];
  /** Additional colourways; images live in /public/products/<base>/<slug>/. Demo stock per size in SIZES order. */
  extraColorways?: Array<{ slug: string; name: Localized; hex: string; stock?: number[] }>;
};

const categoryIds: Record<Seed["category"], string> = {
  "evening-dresses": "cat_evening",
  "occasion-dresses": "cat_occasion",
  "everyday-elegance": "cat_everyday",
};

const seeds: Seed[] = [
  {
    n: 1, slug: "elodie-dress", name: { en: "The Élodie Dress", ar: "فستان إيلودي" }, category: "evening-dresses",
    color: { slug: "emerald-green", name: { en: "Emerald Green", ar: "أخضر زمرّدي" }, hex: "#1E5A44" },
    description: {
      en: "An elegant statement in deep emerald, featuring a flowing silhouette and a refined feminine aesthetic. A beautiful choice for memorable evenings and special celebrations.",
      ar: "إطلالة أنيقة بلون الزمرّد العميق، بقصّة انسيابية وطابع أنثوي راقٍ. خيار بديع للأمسيات التي لا تُنسى والاحتفالات الخاصة.",
    },
    details: [
      { en: "Floor-length evening silhouette", ar: "قصّة سهرة بطول الأرض" },
      { en: "Draped cowl neckline", ar: "فتحة عنق منسدلة" },
      { en: "Softly flowing skirt", ar: "تنّورة انسيابية ناعمة" },
    ],
    featured: true, newArrival: true,
    extraColorways: [
      { slug: "midnight-blue", name: { en: "Midnight Blue", ar: "أزرق ليلي" }, hex: "#1E2A4A", stock: [4, 5, 0] },
      { slug: "bordeaux", name: { en: "Bordeaux", ar: "بوردو" }, hex: "#6B2131", stock: [0, 3, 4] },
    ],
  },
  {
    n: 2, slug: "amelie-dress", name: { en: "The Amélie Dress", ar: "فستان أميلي" }, category: "occasion-dresses",
    color: { slug: "champagne", name: { en: "Champagne", ar: "شامبانيا" }, hex: "#E6D3B3" },
    description: {
      en: "Understated sophistication meets romantic elegance. A graceful silhouette in a soft champagne tone, perfect for celebrating life's special moments.",
      ar: "رقيّ هادئ يلتقي بأناقة رومانسية. قصّة رشيقة بدرجة شامبانيا ناعمة، مثالية للاحتفال بأجمل لحظات الحياة.",
    },
    details: [
      { en: "Satin finish", ar: "لمسة ساتان" },
      { en: "Cowl neckline with fine straps", ar: "فتحة عنق منسدلة وحمّالات رفيعة" },
      { en: "Gentle A-line skirt", ar: "تنّورة بقصّة A ناعمة" },
    ],
    featured: true, newArrival: true,
  },
  {
    n: 3, slug: "victoria-dress", name: { en: "The Victoria Dress", ar: "فستان فيكتوريا" }, category: "evening-dresses",
    color: { slug: "black", name: { en: "Black", ar: "أسود" }, hex: "#161616" },
    description: {
      en: "A timeless black dress with a confident, sophisticated silhouette. An effortless expression of evening elegance.",
      ar: "فستان أسود خالد بقصّة واثقة وراقية. تعبير سلس عن أناقة المساء.",
    },
    details: [
      { en: "Column silhouette", ar: "قصّة مستقيمة" },
      { en: "Boat neckline, long sleeves", ar: "فتحة عنق قاربية وأكمام طويلة" },
      { en: "Matte crepe finish", ar: "لمسة كريب مطفأة" },
    ],
    featured: true, newArrival: true,
  },
  {
    n: 4, slug: "rosalie-dress", name: { en: "The Rosalie Dress", ar: "فستان روزالي" }, category: "occasion-dresses",
    color: { slug: "dusty-rose", name: { en: "Dusty Rose", ar: "وردي باهت" }, hex: "#C9A0A4" },
    description: {
      en: "Soft romantic tones and graceful lines come together in a beautifully feminine piece for special occasions.",
      ar: "درجات رومانسية ناعمة وخطوط رشيقة تجتمع في قطعة أنثوية بديعة للمناسبات الخاصة.",
    },
    details: [
      { en: "Delicately pleated chiffon", ar: "شيفون بطيّات رقيقة" },
      { en: "Flutter sleeves", ar: "أكمام مرفرفة" },
      { en: "Defined waist", ar: "خصر محدّد" },
    ],
    featured: true, newArrival: true,
  },
  {
    n: 5, slug: "celeste-dress", name: { en: "The Celeste Dress", ar: "فستان سيليست" }, category: "evening-dresses",
    color: { slug: "midnight-blue", name: { en: "Midnight Blue", ar: "أزرق ليلي" }, hex: "#1E2A4A" },
    description: {
      en: "Inspired by the quiet beauty of the evening, Celeste offers a refined silhouette in a captivating midnight-blue tone.",
      ar: "مستوحى من جمال المساء الهادئ، يقدّم سيليست قصّة راقية بدرجة أزرق ليلي آسرة.",
    },
    details: [
      { en: "Off-the-shoulder neckline", ar: "فتحة عنق مكشوفة الكتفين" },
      { en: "Fitted through the bodice", ar: "قصّة ملائمة عند الصدر" },
      { en: "Subtle satin sheen", ar: "لمعة ساتان خفيفة" },
    ],
    featured: true, newArrival: true,
    extraColorways: [
      { slug: "emerald-green", name: { en: "Emerald Green", ar: "أخضر زمرّدي" }, hex: "#1E5A44", stock: [2, 6, 5] },
      { slug: "bordeaux", name: { en: "Bordeaux", ar: "بوردو" }, hex: "#6B2131", stock: [5, 0, 2] },
    ],
  },
  {
    n: 6, slug: "isabelle-dress", name: { en: "The Isabelle Dress", ar: "فستان إيزابيل" }, category: "everyday-elegance",
    color: { slug: "ivory", name: { en: "Ivory", ar: "عاجي" }, hex: "#F1EBE0" },
    description: {
      en: "Clean lines and understated femininity create an effortlessly sophisticated look that transitions beautifully between occasions.",
      ar: "خطوط نقية وأنوثة هادئة تصنعان إطلالة راقية بلا تكلّف، تنتقل بجمال بين المناسبات.",
    },
    details: [
      { en: "Tailored midi length", ar: "طول ميدي مفصّل" },
      { en: "Short sleeves", ar: "أكمام قصيرة" },
      { en: "Structured crepe", ar: "كريب منظّم" },
    ],
    featured: true, newArrival: true,
  },
  {
    n: 7, slug: "valentina-dress", name: { en: "The Valentina Dress", ar: "فستان فالنتينا" }, category: "evening-dresses",
    color: { slug: "bordeaux", name: { en: "Bordeaux", ar: "بوردو" }, hex: "#6B2131" },
    description: {
      en: "Rich Bordeaux tones meet a confident feminine silhouette. A statement of timeless romance and modern sophistication.",
      ar: "درجات البوردو الغنية تلتقي بقصّة أنثوية واثقة. تعبير عن رومانسية خالدة ورقيّ معاصر.",
    },
    details: [
      { en: "Wrap-effect bodice", ar: "صدر بأسلوب الالتفاف" },
      { en: "V neckline", ar: "فتحة عنق على شكل V" },
      { en: "Silk-satin drape", ar: "انسدال ساتان حريري" },
    ],
    featured: true, newArrival: true,
    extraColorways: [
      { slug: "emerald-green", name: { en: "Emerald Green", ar: "أخضر زمرّدي" }, hex: "#1E5A44", stock: [3, 4, 3] },
      { slug: "midnight-blue", name: { en: "Midnight Blue", ar: "أزرق ليلي" }, hex: "#1E2A4A", stock: [0, 0, 2] },
    ],
  },
  {
    n: 8, slug: "sofia-dress", name: { en: "The Sofia Dress", ar: "فستان صوفيا" }, category: "everyday-elegance",
    color: { slug: "sand-beige", name: { en: "Sand Beige", ar: "بيج رملي" }, hex: "#D7C8B0" },
    description: {
      en: "A versatile neutral silhouette that celebrates simplicity, elegance and effortless everyday dressing.",
      ar: "قصّة محايدة متعدّدة الاستخدام تحتفي بالبساطة والأناقة وسهولة الارتداء اليومي.",
    },
    details: [
      { en: "Relaxed midi silhouette", ar: "قصّة ميدي مريحة" },
      { en: "Self-tie belt", ar: "حزام من القماش نفسه" },
      { en: "Linen-look texture", ar: "ملمس يشبه الكتّان" },
    ],
    featured: true, newArrival: true,
  },
  {
    n: 9, slug: "aurora-dress", name: { en: "The Aurora Dress", ar: "فستان أورورا" }, category: "occasion-dresses",
    color: { slug: "soft-gold", name: { en: "Soft Gold", ar: "ذهبي ناعم" }, hex: "#D8C08E" },
    description: {
      en: "A radiant expression of occasion dressing, combining a soft golden tone with an elegant feminine silhouette.",
      ar: "تعبير متألّق عن أزياء المناسبات، يجمع درجة ذهبية ناعمة بقصّة أنثوية أنيقة.",
    },
    details: [
      { en: "Finely pleated fabric", ar: "قماش بطيّات دقيقة" },
      { en: "Halter neckline", ar: "فتحة عنق هولتر" },
      { en: "Floor-length skirt", ar: "تنّورة بطول الأرض" },
    ],
    newArrival: true,
  },
  {
    n: 10, slug: "camille-dress", name: { en: "The Camille Dress", ar: "فستان كاميل" }, category: "everyday-elegance",
    color: { slug: "olive-green", name: { en: "Olive Green", ar: "أخضر زيتوني" }, hex: "#6B6D3F" },
    description: {
      en: "Modern refinement in a beautiful earthy tone. A sophisticated piece for understated, confident styling.",
      ar: "رقيّ معاصر بدرجة ترابية بديعة. قطعة راقية لإطلالة هادئة وواثقة.",
    },
    details: [
      { en: "Wrap midi dress", ar: "فستان ميدي ملفوف" },
      { en: "Long sleeves", ar: "أكمام طويلة" },
      { en: "Fine knit", ar: "تريكو ناعم" },
    ],
    newArrival: true,
  },
  {
    n: 11, slug: "florence-dress", name: { en: "The Florence Dress", ar: "فستان فلورنس" }, category: "occasion-dresses",
    color: { slug: "pearl-white", name: { en: "Pearl White", ar: "أبيض لؤلؤي" }, hex: "#F4F0E8" },
    description: {
      en: "Graceful, delicate and timeless. Florence offers an elegant expression of femininity for life's meaningful moments.",
      ar: "رشيق ورقيق وخالد. يقدّم فلورنس تعبيرًا أنيقًا عن الأنوثة للحظات الحياة ذات المعنى.",
    },
    details: [
      { en: "Silk-satin finish", ar: "لمسة ساتان حريري" },
      { en: "Delicate lace trim", ar: "حافة دانتيل رقيقة" },
      { en: "Fine straps", ar: "حمّالات رفيعة" },
    ],
    newArrival: true,
  },
  {
    n: 12, slug: "margot-dress", name: { en: "The Margot Dress", ar: "فستان مارغو" }, category: "evening-dresses",
    color: { slug: "chocolate-brown", name: { en: "Chocolate Brown", ar: "بنّي شوكولاتة" }, hex: "#4A2E22" },
    description: {
      en: "A rich, sophisticated colour palette paired with a refined silhouette for a contemporary evening look.",
      ar: "لوحة ألوان غنية وراقية مع قصّة مصقولة لإطلالة مسائية معاصرة.",
    },
    details: [
      { en: "Column silhouette", ar: "قصّة مستقيمة" },
      { en: "Cowl neckline", ar: "فتحة عنق منسدلة" },
      { en: "Satin finish", ar: "لمسة ساتان" },
    ],
    newArrival: true,
  },
];

function imagesFor(seed: Seed, colorSlug: string, colorName: Localized, sub = ""): ProductImage[] {
  const base = `/assets/products/${seed.slug.replace(/-dress$/, "")}${sub}`;
  const n = seed.name;
  const key = sub ? `${seed.slug}-${colorSlug}` : seed.slug;
  return [
    { id: `${key}-img-1`, url: `${base}/01.webp`, kind: "front", sortOrder: 1,
      alt: { en: `${n.en} in ${colorName.en}, full-length front view (sample imagery)`, ar: `${n.ar} بلون ${colorName.ar}، إطلالة أمامية كاملة (صورة تجريبية)` } },
    { id: `${key}-img-2`, url: `${base}/02.webp`, kind: "detail", sortOrder: 2,
      alt: { en: `${n.en} in ${colorName.en} — bodice and neckline detail`, ar: `${n.ar} بلون ${colorName.ar} — تفاصيل الصدر وفتحة العنق` } },
    { id: `${key}-img-3`, url: `${base}/03.webp`, kind: "detail", sortOrder: 3,
      alt: { en: `${n.en} in ${colorName.en} — skirt and fabric detail`, ar: `${n.ar} بلون ${colorName.ar} — تفاصيل التنّورة والقماش` } },
  ];
}

function buildColorways(seed: Seed): Colorway[] {
  const first: Colorway = { slug: seed.color.slug, name: seed.color.name, hex: seed.color.hex, images: imagesFor(seed, seed.color.slug, seed.color.name) };
  const extras = (seed.extraColorways ?? []).map((c) => ({ slug: c.slug, name: c.name, hex: c.hex, images: imagesFor(seed, c.slug, c.name, `/${c.slug}`) }));
  return [first, ...extras];
}

const colorCode = (slug: string) => slug.split("-").map((w) => w[0]).join("").toUpperCase().padEnd(2, "X");

function buildVariants(seed: Seed, sku: string): ProductVariant[] {
  const sets = [{ slug: seed.color.slug, stock: seed.stock ?? [6, 8, 6] }, ...(seed.extraColorways ?? []).map((c) => ({ slug: c.slug, stock: c.stock ?? [3, 4, 3] }))];
  return sets.flatMap((set) =>
    SIZES.map((size: Size, i) => ({
      id: `${seed.slug}-${set.slug}-${size.toLowerCase()}`,
      sku: `${sku}-${colorCode(set.slug)}-${size}`,
      colorSlug: set.slug,
      size,
      stock: set.stock[i] ?? 0,
    })),
  );
}

export const products: Product[] = seeds.map((s) => {
  const id = `prod_${String(s.n).padStart(3, "0")}`;
  const sku = `LE-DR-${String(s.n).padStart(3, "0")}`;
  return {
    id,
    sku,
    slug: s.slug,
    name: s.name,
    description: s.description,
    details: s.details,
    categoryId: categoryIds[s.category],
    categorySlug: s.category,
    price: SAMPLE_PRICE,
    compareAtPrice: null,
    currency: "QAR",
    color: s.color,
    colorways: buildColorways(s),
    sizes: [...SIZES],
    images: buildColorways(s)[0].images,
    variants: buildVariants(s, sku),
    featured: Boolean(s.featured),
    newArrival: Boolean(s.newArrival),
    status: "active",
    seo: {
      title: { en: `${s.name.en} in ${s.color.name.en} | LA EDEL`, ar: `${s.name.ar} بلون ${s.color.name.ar} | لا إيدل` },
      description: { en: s.description.en, ar: s.description.ar },
    },
    createdAt: CREATED,
    updatedAt: CREATED,
  };
});

export const colorOptions = Array.from(new Map(products.flatMap((p) => p.colorways.map((c) => [c.slug, { slug: c.slug, name: c.name, hex: c.hex }] as const))).values());
