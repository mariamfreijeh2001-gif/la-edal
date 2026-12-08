import type { Colorway, Localized, Product, ProductImage, ProductVariant, Size } from "@/types/index";
import { SIZES } from "@/types/index";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE CATALOGUE
 *  Eighteen evening gowns and four white dresses from the owner's photography
 *  (`laedel-media/`, prepared under /public/assets/products/<code>/), shown by
 *  style code until names exist (owner, 2 December 2026), plus three day-dress
 *  samples kept with generated imagery until real day dresses arrive (owner,
 *  2 December 2026). Every price is a placeholder (QAR 100) and every stock
 *  figure is a placeholder until the owner confirms prices, stock and which
 *  gowns are made to order. Descriptions state only what the photographs show.
 *  This file is also the source for `scripts/seed.ts`.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const SAMPLE_PRICE = 100;
const CREATED = "2026-12-02T09:00:00.000Z";
/** Placeholder units per size (S, M, L) until stock is confirmed. */
const PLACEHOLDER_STOCK = [4, 4, 4]; // above the "only a few left" thresholds, so no scarcity is claimed

/** AI visualisations of the gown on a model, generated from its photograph (worn-front.webp / worn-back.webp beside it). */
type WornView = "front" | "back";
type ColourSeed = { slug: string; name: Localized; hex: string; stock?: number[]; worn?: WornView[] };

type Seed = {
  n: number;
  /** The style code (the product's reference and, for now, its name) or a sample slug. */
  code: string;
  name?: Localized;
  category: "evening-dresses" | "white-dresses" | "everyday-elegance";
  color: ColourSeed;
  description: Localized;
  details: Localized[];
  /** What the photographs show, for alt text; "{view}" is replaced per view. */
  alt?: Localized;
  /** Number of photographs of the default colourway (01.webp …). */
  views?: number;
  featured?: boolean;
  newArrival?: boolean;
  /** Additional colourways; images live in /public/assets/products/<code>/<colour>/. */
  extraColorways?: ColourSeed[];
  /** A demonstration product with generated imagery, labelled as such on the site. */
  sample?: boolean;
};

const categoryIds: Record<Seed["category"], string> = {
  "evening-dresses": "cat_evening",
  "white-dresses": "cat_white",
  "everyday-elegance": "cat_everyday",
};

// Colour names shared across the catalogue (the filter groups products by slug).
const dustyRose = { slug: "dusty-rose", name: { en: "Dusty rose", ar: "وردي باهت" } };
const cream = { slug: "cream", name: { en: "Cream", ar: "كريمي" } };
const pink = { slug: "pink", name: { en: "Pink", ar: "وردي" } };
const blue = { slug: "blue", name: { en: "Blue", ar: "أزرق" } };
const lilac = { slug: "lilac", name: { en: "Lilac", ar: "ليلكي" } };
const paleBlue = { slug: "pale-blue", name: { en: "Pale blue", ar: "أزرق فاتح" } };
const champagne = { slug: "champagne", name: { en: "Champagne", ar: "شامبانيا" } };
const pastel = { slug: "pastel", name: { en: "Pastel", ar: "ألوان باستيل" } };
const silver = { slug: "silver", name: { en: "Silver", ar: "فضّي" } };
const blush = { slug: "blush", name: { en: "Blush", ar: "وردي فاتح" } };
const green = { slug: "green", name: { en: "Green", ar: "أخضر" } };
const white = { slug: "white", name: { en: "White", ar: "أبيض" } };
const ivory = { slug: "ivory", name: { en: "Ivory", ar: "عاجي" } };
const silverGrey = { slug: "silver-grey", name: { en: "Silver grey", ar: "رمادي فضّي" } };

const seeds: Seed[] = [
  // ── Evening gowns: the owner's photographs, one front view each, by style code ──
  {
    n: 1, code: "SS082", category: "evening-dresses", color: { ...dustyRose, hex: "#9A7979", worn: ["front", "back"] },
    description: { en: "A fully beaded column with a jewelled neckline, feathered cape sleeves and feather trim at the hem.", ar: "قصّة عمودية مطرّزة بالخرز بالكامل، بفتحة عنق مرصّعة، وأكمام كاب من الريش، وحافة من الريش." },
    details: [
      { en: "Fully beaded", ar: "مطرّز بالخرز بالكامل" },
      { en: "Feathered cape sleeves", ar: "أكمام كاب من الريش" },
      { en: "Jewelled neckline", ar: "فتحة عنق مرصّعة" },
    ],
    alt: { en: "SS082, a fully beaded dusty-rose gown with feathered cape sleeves, {view} on a dress form", ar: "SS082، فستان وردي باهت مطرّز بالخرز بالكامل بأكمام كاب من الريش، {view} على قالب العرض" },
    featured: true, newArrival: true,
  },
  {
    n: 2, code: "SS236", category: "evening-dresses", color: { ...cream, hex: "#DBD7CD", worn: ["front", "back"] },
    description: { en: "A beaded corset bodice over a column, with a ruffled organza overskirt and train.", ar: "صدّارة كورسيه مطرّزة بالخرز فوق قصّة عمودية، مع تنّورة علوية من الأورغانزا بالكشاكش وذيل." },
    details: [
      { en: "Beaded corset bodice", ar: "صدّارة كورسيه مطرّزة بالخرز" },
      { en: "Ruffled organza overskirt", ar: "تنّورة علوية من الأورغانزا بالكشاكش" },
      { en: "Train", ar: "ذيل" },
    ],
    alt: { en: "SS236, a beaded corset gown with a ruffled organza overskirt, {view} on a dress form", ar: "SS236، فستان بصدّارة كورسيه مطرّزة وتنّورة علوية من الأورغانزا بالكشاكش، {view} على قالب العرض" },
    featured: true, newArrival: true,
    extraColorways: [{ ...pink, hex: "#DFBBB6", worn: ["front"] }],
  },
  {
    n: 3, code: "SS239", category: "evening-dresses", color: { ...blue, hex: "#8DAAD7", worn: ["front"] },
    description: { en: "A strapless bodice with floral appliqué, a tulle skirt and a sheer cape from a high collar.", ar: "صدّارة بلا حمّالات بزخارف زهرية، وتنّورة من التول، وكاب شفاف من ياقة عالية." },
    details: [
      { en: "Floral appliqué bodice", ar: "صدّارة بزخارف زهرية" },
      { en: "Tulle skirt", ar: "تنّورة من التول" },
      { en: "Sheer cape from a high collar", ar: "كاب شفاف من ياقة عالية" },
    ],
    alt: { en: "SS239, a strapless gown with floral appliqué, a tulle skirt and a sheer cape, {view} on a dress form", ar: "SS239، فستان بلا حمّالات بزخارف زهرية وتنّورة من التول وكاب شفاف، {view} على قالب العرض" },
    newArrival: true,
    extraColorways: [{ ...pink, hex: "#BEABC0", worn: ["front"] }],
  },
  {
    n: 4, code: "SS246", category: "evening-dresses", color: { ...lilac, hex: "#A081A4", worn: ["front"] },
    description: { en: "A strapless column with a beaded drape, two organza roses at the shoulders and organza streamers.", ar: "قصّة عمودية بلا حمّالات مع ثنيات مطرّزة بالخرز، ووردتان من الأورغانزا عند الكتفين، وشرائط من الأورغانزا." },
    details: [
      { en: "Beaded drape", ar: "ثنيات مطرّزة بالخرز" },
      { en: "Organza roses at the shoulders", ar: "وردتان من الأورغانزا عند الكتفين" },
      { en: "Organza streamers", ar: "شرائط من الأورغانزا" },
    ],
    alt: { en: "SS246, a lilac strapless column with organza roses at the shoulders, {view} on a dress form", ar: "SS246، فستان ليلكي عمودي بلا حمّالات بوردتين من الأورغانزا عند الكتفين، {view} على قالب العرض" },
    newArrival: true,
  },
  {
    n: 5, code: "SS255", category: "evening-dresses", color: { ...paleBlue, hex: "#B9BFC8", worn: ["front"] },
    description: { en: "A beaded strapless column with a fringed peplum at the waist.", ar: "قصّة عمودية بلا حمّالات مطرّزة بالخرز، مع بيبلوم بشراشيب عند الخصر." },
    details: [
      { en: "Beaded throughout", ar: "مطرّز بالخرز بالكامل" },
      { en: "Strapless", ar: "بلا حمّالات" },
      { en: "Fringed peplum", ar: "بيبلوم بشراشيب" },
    ],
    alt: { en: "SS255, a beaded pale-blue strapless column with a fringed peplum, {view} on a dress form", ar: "SS255، فستان أزرق فاتح عمودي بلا حمّالات مطرّز بالخرز مع بيبلوم بشراشيب، {view} على قالب العرض" },
    newArrival: true,
  },
  {
    n: 6, code: "SS257", category: "evening-dresses", color: { ...champagne, hex: "#C7BAAF", worn: ["front"] },
    description: { en: "A ball gown of ruffled organza with a beaded lattice bodice.", ar: "فستان بقصّة الأميرات من الأورغانزا بالكشاكش، بصدّارة بتطريز شبكي بالخرز." },
    details: [
      { en: "Ruffled organza skirt", ar: "تنّورة من الأورغانزا بالكشاكش" },
      { en: "Beaded lattice bodice", ar: "صدّارة بتطريز شبكي بالخرز" },
      { en: "Ball-gown silhouette", ar: "قصّة الأميرات" },
    ],
    alt: { en: "SS257, a champagne ball gown of ruffled organza with a beaded lattice bodice, {view} on a dress form", ar: "SS257، فستان شامبانيا بقصّة الأميرات من الأورغانزا بالكشاكش بصدّارة بتطريز شبكي، {view} على قالب العرض" },
    featured: true, newArrival: true,
  },
  {
    n: 7, code: "SS296", category: "evening-dresses", color: { ...pastel, hex: "#D2C5BC", worn: ["front"] },
    description: { en: "An embroidered ball gown in pink, yellow and blue, with a square neckline and cap sleeves.", ar: "فستان بقصّة الأميرات مطرّز بالوردي والأصفر والأزرق، بفتحة عنق مربّعة وأكمام قصيرة." },
    details: [
      { en: "Embroidered in pink, yellow and blue", ar: "تطريز بالوردي والأصفر والأزرق" },
      { en: "Square neckline", ar: "فتحة عنق مربّعة" },
      { en: "Cap sleeves", ar: "أكمام قصيرة" },
    ],
    alt: { en: "SS296, an embroidered pastel ball gown with a square neckline and cap sleeves, {view} on a dress form", ar: "SS296، فستان باستيل بقصّة الأميرات مطرّز بفتحة عنق مربّعة وأكمام قصيرة، {view} على قالب العرض" },
    newArrival: true,
  },
  {
    n: 8, code: "SS363", category: "evening-dresses", color: { ...silver, hex: "#BFBBB5", worn: ["front"] },
    description: { en: "Two pieces: a long-sleeve beaded crop top and a tiered feathered skirt.", ar: "قطعتان: توب قصير مطرّز بالخرز بأكمام طويلة، وتنّورة من طبقات الريش." },
    details: [
      { en: "Two pieces", ar: "قطعتان" },
      { en: "Long-sleeve beaded top", ar: "توب مطرّز بالخرز بأكمام طويلة" },
      { en: "Tiered feathered skirt", ar: "تنّورة من طبقات الريش" },
    ],
    alt: { en: "SS363, a silver two-piece of a beaded long-sleeve top and a tiered feathered skirt, {view} on a dress form", ar: "SS363، طقم فضّي من قطعتين: توب مطرّز بأكمام طويلة وتنّورة من طبقات الريش، {view} على قالب العرض" },
    newArrival: true,
  },
  {
    n: 9, code: "SS367", category: "evening-dresses", color: { ...blush, hex: "#EADBD7", worn: ["front"] },
    description: { en: "A beaded corset bodice with sheer cape sleeves and a chiffon skirt.", ar: "صدّارة كورسيه مطرّزة بالخرز بأكمام كاب شفافة وتنّورة من الشيفون." },
    details: [
      { en: "Beaded corset bodice", ar: "صدّارة كورسيه مطرّزة بالخرز" },
      { en: "Sheer cape sleeves", ar: "أكمام كاب شفافة" },
      { en: "Chiffon skirt", ar: "تنّورة من الشيفون" },
    ],
    alt: { en: "SS367, a blush gown with a beaded corset bodice, sheer cape sleeves and a chiffon skirt, {view} on a dress form", ar: "SS367، فستان وردي فاتح بصدّارة كورسيه مطرّزة وأكمام كاب شفافة وتنّورة من الشيفون، {view} على قالب العرض" },
    newArrival: true,
  },
  {
    n: 10, code: "SS480", category: "evening-dresses", color: { ...green, hex: "#6A9393", worn: ["front"] },
    description: { en: "A strapless bodice with floral embroidery, a pleated chiffon skirt and a matching stole.", ar: "صدّارة بلا حمّالات بتطريز زهري، وتنّورة من الشيفون المطوّي، وشال مطابق." },
    details: [
      { en: "Floral-embroidered bodice", ar: "صدّارة بتطريز زهري" },
      { en: "Pleated chiffon skirt", ar: "تنّورة من الشيفون المطوّي" },
      { en: "Matching stole", ar: "شال مطابق" },
    ],
    alt: { en: "SS480, a strapless gown with a floral-embroidered bodice, a pleated chiffon skirt and a stole, {view} on a dress form", ar: "SS480، فستان بلا حمّالات بصدّارة بتطريز زهري وتنّورة من الشيفون المطوّي وشال، {view} على قالب العرض" },
    newArrival: true,
    extraColorways: [{ ...pink, hex: "#E4BDCB", worn: ["front"] }],
  },
  {
    n: 11, code: "SS506", category: "evening-dresses", color: { ...silver, hex: "#9AA4B1", worn: ["front"] },
    description: { en: "A beaded lattice column with a pale blue organza stole.", ar: "قصّة عمودية بتطريز شبكي بالخرز مع شال من الأورغانزا بأزرق فاتح." },
    details: [
      { en: "Beaded lattice", ar: "تطريز شبكي بالخرز" },
      { en: "Column silhouette", ar: "قصّة عمودية" },
      { en: "Organza stole", ar: "شال من الأورغانزا" },
    ],
    alt: { en: "SS506, a silver beaded lattice column with a pale blue organza stole, {view} on a mannequin", ar: "SS506، فستان فضّي عمودي بتطريز شبكي مع شال من الأورغانزا بأزرق فاتح، {view} على مانيكان" },
    newArrival: true,
  },
  {
    n: 12, code: "SS508", category: "evening-dresses", color: { ...white, hex: "#DCDCDC", worn: ["front"] },
    description: { en: "A beaded strapless gown with long sheer cape sleeves and a tulle skirt.", ar: "فستان بلا حمّالات مطرّز بالخرز بأكمام كاب شفافة طويلة وتنّورة من التول." },
    details: [
      { en: "Beaded bodice", ar: "صدّارة مطرّزة بالخرز" },
      { en: "Long sheer cape sleeves", ar: "أكمام كاب شفافة طويلة" },
      { en: "Tulle skirt", ar: "تنّورة من التول" },
    ],
    alt: { en: "SS508, a white beaded strapless gown with long sheer cape sleeves and a tulle skirt, {view} on a dress form", ar: "SS508، فستان أبيض بلا حمّالات مطرّز بالخرز بأكمام كاب شفافة طويلة وتنّورة من التول، {view} على قالب العرض" },
    newArrival: true,
  },
  {
    n: 13, code: "SS523", category: "evening-dresses", color: { ...ivory, hex: "#DFDCDC", worn: ["front"] },
    description: { en: "A beaded column with sheer cape sleeves.", ar: "قصّة عمودية مطرّزة بالخرز بأكمام كاب شفافة." },
    details: [
      { en: "Beaded throughout", ar: "مطرّز بالخرز بالكامل" },
      { en: "Sheer cape sleeves", ar: "أكمام كاب شفافة" },
      { en: "Column silhouette", ar: "قصّة عمودية" },
    ],
    alt: { en: "SS523, an ivory beaded column with sheer cape sleeves, {view} on a dress form", ar: "SS523، فستان عاجي عمودي مطرّز بالخرز بأكمام كاب شفافة، {view} على قالب العرض" },
    newArrival: true,
  },
  {
    n: 14, code: "SS534", category: "evening-dresses", color: { ...paleBlue, hex: "#C0C1C9", worn: ["front", "back"] },
    description: { en: "A beaded column with floral embroidery and a pink stole.", ar: "قصّة عمودية مطرّزة بالخرز بتطريز زهري وشال وردي." },
    details: [
      { en: "Beaded with floral embroidery", ar: "خرز وتطريز زهري" },
      { en: "Column silhouette", ar: "قصّة عمودية" },
      { en: "Pink stole", ar: "شال وردي" },
    ],
    alt: { en: "SS534, a pale-blue beaded column with floral embroidery and a pink stole, {view} on a dress form", ar: "SS534، فستان أزرق فاتح عمودي مطرّز بالخرز بتطريز زهري وشال وردي، {view} على قالب العرض" },
    newArrival: true,
  },
  {
    n: 15, code: "SS557", category: "evening-dresses", color: { ...silverGrey, hex: "#868688", worn: ["front", "back"] },
    description: { en: "A beaded gown with a jewelled high neck, cape sleeves and a tulle overlay.", ar: "فستان مطرّز بالخرز بياقة عالية مرصّعة، وأكمام كاب، وطبقة من التول." },
    details: [
      { en: "Jewelled high neck", ar: "ياقة عالية مرصّعة" },
      { en: "Cape sleeves", ar: "أكمام كاب" },
      { en: "Tulle overlay", ar: "طبقة من التول" },
    ],
    alt: { en: "SS557, a silver-grey beaded gown with a jewelled high neck, cape sleeves and a tulle overlay, {view} on a dress form", ar: "SS557، فستان رمادي فضّي مطرّز بالخرز بياقة عالية مرصّعة وأكمام كاب وطبقة من التول، {view} على قالب العرض" },
    featured: true, newArrival: true,
  },
  {
    n: 16, code: "SS558", category: "evening-dresses", color: { ...silverGrey, hex: "#9C989A", worn: ["front", "back"] },
    description: { en: "A beaded strapless gown with a high collar, detached sleeves and a square train.", ar: "فستان بلا حمّالات مطرّز بالخرز بياقة عالية، وأكمام منفصلة، وذيل مربّع." },
    details: [
      { en: "High collar", ar: "ياقة عالية" },
      { en: "Detached sleeves", ar: "أكمام منفصلة" },
      { en: "Square train", ar: "ذيل مربّع" },
    ],
    alt: { en: "SS558, a silver-grey beaded strapless gown with a high collar, detached sleeves and a square train, {view} on a dress form", ar: "SS558، فستان رمادي فضّي بلا حمّالات مطرّز بالخرز بياقة عالية وأكمام منفصلة وذيل مربّع، {view} على قالب العرض" },
    newArrival: true,
  },
  {
    n: 17, code: "SS643", category: "evening-dresses", color: { ...blush, hex: "#C6B1AF", worn: ["front", "back"] },
    description: { en: "A mermaid gown with three-dimensional flowers and puffed cap sleeves.", ar: "فستان بقصّة حورية البحر بزهور مجسّمة وأكمام كاب منفوخة." },
    details: [
      { en: "Mermaid silhouette", ar: "قصّة حورية البحر" },
      { en: "Three-dimensional flowers", ar: "زهور مجسّمة" },
      { en: "Puffed cap sleeves", ar: "أكمام كاب منفوخة" },
    ],
    alt: { en: "SS643, a blush mermaid gown with three-dimensional flowers and puffed cap sleeves, {view} on a dress form", ar: "SS643، فستان وردي فاتح بقصّة حورية البحر بزهور مجسّمة وأكمام كاب منفوخة، {view} على قالب العرض" },
    featured: true, newArrival: true,
  },
  {
    n: 18, code: "SS654", category: "evening-dresses", color: { ...cream, hex: "#CCC2A6", worn: ["front"] },
    description: { en: "A tiered lace gown with three-dimensional flowers and sheer cape sleeves.", ar: "فستان من الدانتيل بطبقات، بزهور مجسّمة وأكمام كاب شفافة." },
    details: [
      { en: "Tiered lace", ar: "دانتيل بطبقات" },
      { en: "Three-dimensional flowers", ar: "زهور مجسّمة" },
      { en: "Sheer cape sleeves", ar: "أكمام كاب شفافة" },
    ],
    alt: { en: "SS654, a cream tiered lace gown with three-dimensional flowers and sheer cape sleeves, {view} on a dress form", ar: "SS654، فستان كريمي من الدانتيل بطبقات بزهور مجسّمة وأكمام كاب شفافة، {view} على قالب العرض" },
    newArrival: true,
  },

  // ── White dresses: the owner's photographs from `laedel-media/white dresses/`. The codes WD01 to WD04
  //    are provisional (assigned here, not by the house) until the owner supplies style codes. ──
  {
    n: 19, code: "WD01", category: "white-dresses", color: { ...blush, hex: "#E8D3D2", worn: ["front"] },
    description: { en: "A blush ball gown with silver embroidery, off-the-shoulder sleeves, tiered organza ruffles and a lace-up back.", ar: "فستان بقصّة الأميرات بلون وردي فاتح وتطريز فضّي، بأكمام مكشوفة الكتفين، وكشاكش من الأورغانزا بطبقات، وظهر برباط." },
    details: [
      { en: "Silver embroidery", ar: "تطريز فضّي" },
      { en: "Tiered organza ruffles", ar: "كشاكش من الأورغانزا بطبقات" },
      { en: "Lace-up back", ar: "ظهر برباط" },
    ],
    alt: { en: "WD01, a blush ball gown with silver embroidery and tiered organza ruffles, {view} on a dress form", ar: "WD01، فستان وردي فاتح بقصّة الأميرات بتطريز فضّي وكشاكش من الأورغانزا، {view} على قالب العرض" },
    views: 2, featured: true, newArrival: true,
  },
  {
    n: 20, code: "WD02", category: "white-dresses", color: { ...white, hex: "#F1EDE6", worn: ["front", "back"] },
    description: { en: "A white lace ball gown with long sleeves, a high neckline and a long train.", ar: "فستان بقصّة الأميرات من الدانتيل الأبيض بأكمام طويلة وفتحة عنق عالية وذيل طويل." },
    details: [
      { en: "Lace throughout", ar: "دانتيل بالكامل" },
      { en: "Long sleeves and a high neckline", ar: "أكمام طويلة وفتحة عنق عالية" },
      { en: "Long train", ar: "ذيل طويل" },
    ],
    alt: { en: "WD02, a white lace ball gown with long sleeves and a long train, {view}", ar: "WD02، فستان بقصّة الأميرات من الدانتيل الأبيض بأكمام طويلة وذيل طويل، {view}" },
    views: 3, newArrival: true,
  },
  {
    n: 21, code: "WD03", category: "white-dresses", color: { ...white, hex: "#F3F0EA", worn: ["front", "back"] },
    description: { en: "A white lace mermaid gown with short sleeves and a long train.", ar: "فستان بقصّة حورية البحر من الدانتيل الأبيض بأكمام قصيرة وذيل طويل." },
    details: [
      { en: "Mermaid silhouette", ar: "قصّة حورية البحر" },
      { en: "Lace throughout", ar: "دانتيل بالكامل" },
      { en: "Long train", ar: "ذيل طويل" },
    ],
    alt: { en: "WD03, a white lace mermaid gown with a long train, {view}", ar: "WD03، فستان بقصّة حورية البحر من الدانتيل الأبيض بذيل طويل، {view}" },
    newArrival: true,
  },
  {
    n: 22, code: "WD04", category: "white-dresses", color: { ...white, hex: "#EFECE7", worn: ["front"] },
    description: { en: "A white gown with long sleeves, lace appliqué, a long train and a cathedral veil.", ar: "فستان أبيض بأكمام طويلة وزخارف من الدانتيل وذيل طويل وطرحة كاتدرائية." },
    details: [
      { en: "Long sleeves", ar: "أكمام طويلة" },
      { en: "Lace appliqué", ar: "زخارف من الدانتيل" },
      { en: "Cathedral veil", ar: "طرحة كاتدرائية" },
    ],
    alt: { en: "WD04, a white gown with lace appliqué, a long train and a cathedral veil, {view}", ar: "WD04، فستان أبيض بزخارف من الدانتيل وذيل طويل وطرحة كاتدرائية، {view}" },
    newArrival: true,
  },

  // ── Day dresses: three demonstration samples with generated imagery, kept until the real day
  //    dresses arrive (owner, 2 December 2026). Labelled "Sample" on the site. ──
  {
    n: 23, code: "isabelle-dress", name: { en: "The Isabelle Dress", ar: "فستان إيزابيل" }, category: "everyday-elegance", sample: true, views: 3,
    color: { slug: "ivory", name: { en: "Ivory", ar: "عاجي" }, hex: "#F1EBE0", stock: [6, 8, 6] },
    description: {
      en: "Clean lines and understated femininity create an effortlessly sophisticated look that transitions beautifully between occasions.",
      ar: "خطوط نقية وأنوثة هادئة تصنعان إطلالة راقية بلا تكلّف، تنتقل بجمال بين المناسبات.",
    },
    details: [
      { en: "Tailored midi length", ar: "طول ميدي مفصّل" },
      { en: "Short sleeves", ar: "أكمام قصيرة" },
      { en: "Structured crepe", ar: "كريب منظّم" },
    ],
  },
  {
    n: 24, code: "sofia-dress", name: { en: "The Sofia Dress", ar: "فستان صوفيا" }, category: "everyday-elegance", sample: true, views: 3,
    color: { slug: "sand-beige", name: { en: "Sand Beige", ar: "بيج رملي" }, hex: "#D7C8B0", stock: [6, 8, 6] },
    description: {
      en: "A versatile neutral silhouette that celebrates simplicity, elegance and effortless everyday dressing.",
      ar: "قصّة محايدة متعدّدة الاستخدام تحتفي بالبساطة والأناقة وسهولة الارتداء اليومي.",
    },
    details: [
      { en: "Relaxed midi silhouette", ar: "قصّة ميدي مريحة" },
      { en: "Self-tie belt", ar: "حزام من القماش نفسه" },
      { en: "Linen-look texture", ar: "ملمس يشبه الكتّان" },
    ],
  },
  {
    n: 25, code: "camille-dress", name: { en: "The Camille Dress", ar: "فستان كاميل" }, category: "everyday-elegance", sample: true, views: 3,
    color: { slug: "olive-green", name: { en: "Olive Green", ar: "أخضر زيتوني" }, hex: "#6B6D3F", stock: [6, 8, 6] },
    description: {
      en: "Modern refinement in a beautiful earthy tone. A sophisticated piece for understated, confident styling.",
      ar: "رقيّ معاصر بدرجة ترابية بديعة. قطعة راقية لإطلالة هادئة وواثقة.",
    },
    details: [
      { en: "Wrap midi dress", ar: "فستان ميدي ملفوف" },
      { en: "Long sleeves", ar: "أكمام طويلة" },
      { en: "Fine knit", ar: "تريكو ناعم" },
    ],
  },
];

const slugOf = (seed: Seed) => seed.code.toLowerCase();
const nameOf = (seed: Seed): Localized => seed.name ?? { en: seed.code, ar: seed.code };

const VIEW_WORDS: Array<{ kind: ProductImage["kind"]; en: string; ar: string }> = [
  { kind: "front", en: "front view", ar: "إطلالة أمامية" },
  { kind: "back", en: "from behind", ar: "من الخلف" },
  { kind: "detail", en: "second view", ar: "إطلالة ثانية" },
];

function imagesFor(seed: Seed, colour: ColourSeed, sub = ""): ProductImage[] {
  const base = `/assets/products/${seed.code.replace(/-dress$/, "").toLowerCase()}${sub}`;
  const name = nameOf(seed);
  const key = sub ? `${slugOf(seed)}-${colour.slug}` : slugOf(seed);
  if (seed.sample) {
    return [
      { id: `${key}-img-1`, url: `${base}/01.webp`, kind: "front", sortOrder: 1,
        alt: { en: `${name.en} in ${colour.name.en}, full-length front view (sample imagery)`, ar: `${name.ar} بلون ${colour.name.ar}، إطلالة أمامية كاملة (صورة تجريبية)` } },
      { id: `${key}-img-2`, url: `${base}/02.webp`, kind: "detail", sortOrder: 2,
        alt: { en: `${name.en} in ${colour.name.en}, bodice and neckline detail (sample imagery)`, ar: `${name.ar} بلون ${colour.name.ar}، تفاصيل الصدر وفتحة العنق (صورة تجريبية)` } },
      { id: `${key}-img-3`, url: `${base}/03.webp`, kind: "detail", sortOrder: 3,
        alt: { en: `${name.en} in ${colour.name.en}, skirt and fabric detail (sample imagery)`, ar: `${name.ar} بلون ${colour.name.ar}، تفاصيل التنّورة والقماش (صورة تجريبية)` } },
    ];
  }
  const views = sub ? 1 : seed.views ?? 1;
  const alt = seed.alt ?? { en: `${name.en} in ${colour.name.en}, {view}`, ar: `${name.ar} بلون ${colour.name.ar}، {view}` };
  const photos = Array.from({ length: views }, (_, i) => {
    const v = VIEW_WORDS[Math.min(i, VIEW_WORDS.length - 1)];
    return {
      id: `${key}-img-${i + 1}`,
      url: `${base}/${String(i + 1).padStart(2, "0")}.webp`,
      kind: v.kind,
      sortOrder: i + 1,
      alt: { en: alt.en.replace("{view}", v.en), ar: alt.ar.replace("{view}", v.ar) },
    };
  });
  // The on-body visualisations (owner, 8 Dec 2026): the front view leads, the rear view follows, the
  // photograph of the gown on its form comes last. Until a front view exists the photograph stays first.
  const subject = alt.en.replace(/, \{view\}.*$/, "");
  const subjectAr = alt.ar.replace(/، \{view\}.*$/, "");
  const worn = (colour.worn ?? []).map((view) => ({
    id: `${key}-worn-${view}`,
    url: `${base}/worn-${view}.webp`,
    kind: "worn" as const,
    sortOrder: 0,
    alt: {
      en: `${subject}, worn by a model, ${view === "front" ? "seen from the front" : "seen from behind"} (AI visualisation of the gown on the body)`,
      ar: `${subjectAr}، على عارضة، ${view === "front" ? "من الأمام" : "من الخلف"} (تصوّر بالذكاء الاصطناعي للفستان على الجسم)`,
    },
  }));
  const fronts = worn.filter((w) => w.id.endsWith("-front"));
  const backs = worn.filter((w) => w.id.endsWith("-back"));
  const ordered = fronts.length ? [...fronts, ...backs, ...photos] : [...photos, ...backs];
  return ordered.map((img, i) => ({ ...img, sortOrder: i + 1 }));
}

function buildColorways(seed: Seed): Colorway[] {
  // A photographed gown with several colourways keeps every colourway in its own folder; a single colourway (and the samples' default) sits at the root.
  const firstSub = !seed.sample && seed.extraColorways?.length ? `/${seed.color.slug}` : "";
  const first: Colorway = { slug: seed.color.slug, name: seed.color.name, hex: seed.color.hex, images: imagesFor(seed, seed.color, firstSub) };
  const extras = (seed.extraColorways ?? []).map((c) => ({ slug: c.slug, name: c.name, hex: c.hex, images: imagesFor(seed, c, `/${c.slug}`) }));
  return [first, ...extras];
}

const colorCode = (slug: string) => slug.split("-").map((w) => w[0]).join("").toUpperCase().padEnd(2, "X");

function buildVariants(seed: Seed, sku: string): ProductVariant[] {
  const sets = [{ slug: seed.color.slug, stock: seed.color.stock ?? PLACEHOLDER_STOCK }, ...(seed.extraColorways ?? []).map((c) => ({ slug: c.slug, stock: c.stock ?? PLACEHOLDER_STOCK }))];
  return sets.flatMap((set) =>
    SIZES.map((size: Size, i) => ({
      id: `${slugOf(seed)}-${set.slug}-${size.toLowerCase()}`,
      sku: `${sku}-${colorCode(set.slug)}-${size}`,
      colorSlug: set.slug,
      size,
      stock: set.stock[i] ?? 0,
    })),
  );
}

export const products: Product[] = seeds.map((s) => {
  const id = `prod_${String(s.n).padStart(3, "0")}`;
  // The style code is the reference for the real gowns; the samples keep the old numbered form.
  const sku = s.sample ? `LE-DR-${String(s.n).padStart(3, "0")}` : s.code;
  const name = nameOf(s);
  const colorways = buildColorways(s);
  return {
    id,
    sku,
    slug: slugOf(s),
    name,
    description: s.description,
    details: s.details,
    categoryId: categoryIds[s.category],
    categorySlug: s.category,
    price: SAMPLE_PRICE,
    compareAtPrice: null,
    currency: "QAR",
    color: { slug: s.color.slug, name: s.color.name, hex: s.color.hex },
    colorways,
    sizes: [...SIZES],
    images: colorways[0].images,
    variants: buildVariants(s, sku),
    featured: Boolean(s.featured),
    newArrival: Boolean(s.newArrival),
    status: "active",
    seo: {
      title: { en: `${name.en} in ${s.color.name.en} | LA EDEL`, ar: `${name.ar} بلون ${s.color.name.ar} | لا إيدل` },
      description: { en: s.description.en, ar: s.description.ar },
    },
    createdAt: CREATED,
    updatedAt: CREATED,
  };
});

/** The demonstration products that still carry generated imagery; the site labels them "Sample". */
export const sampleProductSlugs: ReadonlySet<string> = new Set(seeds.filter((s) => s.sample).map(slugOf));
export const isSampleProduct = (slug: string) => sampleProductSlugs.has(slug);

export const colorOptions = Array.from(new Map(products.flatMap((p) => p.colorways.map((c) => [c.slug, { slug: c.slug, name: c.name, hex: c.hex }] as const))).values());
