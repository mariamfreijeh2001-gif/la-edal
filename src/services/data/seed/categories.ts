import type { Category, Collection } from "@/types/index";

/**
 * Categories: evening gowns (the owner's photographed collection), white dresses
 * (the owner's white-dress photographs) and day dresses (kept with sample products
 * until real ones arrive; owner, 2 December 2026). The hair-care category anticipated by
 * the packaging document is defined here but inactive, so it is never shown until products exist.
 */
export const categories: Category[] = [
  {
    id: "cat_evening",
    slug: "evening-dresses",
    kind: "dresses",
    name: { en: "Evening dresses", ar: "فساتين السهرة" },
    description: {
      en: "Beaded and embroidered evening gowns in Doha for galas, weddings and dinners: columns, ball gowns and a mermaid, with cape sleeves, organza ruffles and feather trim. Priced in QAR, with delivery across Qatar.",
      ar: "فساتين سهرة مطرّزة بالخرز والتطريز في الدوحة لحفلات الغالا والأعراس والعشاء: قصّات عمودية وقصّة الأميرات وحورية البحر، بأكمام كاب وكشاكش من الأورغانزا وحواف من الريش. الأسعار بالريال القطري، مع التوصيل إلى كلّ أنحاء قطر.",
    },
    image: "/assets/products/ss082/worn-front.webp",
    heroImage: "/assets/campaigns/hero-evening.webp",
    seo: {
      title: { en: "Evening Dresses & Gowns in Doha | LA EDEL", ar: "فساتين سهرة في الدوحة | لا إيدل" },
      description: { en: "Beaded and embroidered evening gowns for Doha's galas, weddings and dinners: columns, ball gowns and a mermaid with cape sleeves and organza. Prices in QAR; delivery across Qatar.", ar: "فساتين سهرة مطرّزة بالخرز لأمسيات الدوحة وأعراسها وحفلاتها: قصّات عمودية وقصّة الأميرات وحورية البحر بأكمام كاب وأورغانزا. الأسعار بالريال القطري والتوصيل إلى كلّ قطر." },
    },
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "cat_white",
    slug: "white-dresses",
    kind: "dresses",
    name: { en: "White dresses", ar: "الفساتين البيضاء" },
    description: {
      en: "White and blush dresses in Doha: lace ball gowns with long sleeves and trains, a lace mermaid, and an embroidered ball gown with organza ruffles. Priced in QAR, with delivery across Qatar.",
      ar: "فساتين بيضاء ووردية فاتحة في الدوحة: فساتين بقصّة الأميرات من الدانتيل بأكمام طويلة وذيول، وفستان حورية البحر من الدانتيل، وفستان مطرّز بكشاكش من الأورغانزا. الأسعار بالريال القطري، مع التوصيل إلى كلّ أنحاء قطر.",
    },
    image: "/assets/products/wd02/worn-front.webp",
    heroImage: "/assets/campaigns/hero-white.webp",
    seo: {
      title: { en: "White Dresses & Lace Gowns in Doha | LA EDEL", ar: "فساتين بيضاء وفساتين دانتيل في الدوحة | لا إيدل" },
      description: { en: "White and blush dresses in Doha: lace ball gowns with long sleeves and trains, a lace mermaid and an embroidered ball gown. Prices in QAR; delivery across Qatar.", ar: "فساتين بيضاء ووردية فاتحة في الدوحة: فساتين دانتيل بقصّة الأميرات بأكمام طويلة وذيول، وفستان حورية البحر، وفستان مطرّز. الأسعار بالريال القطري والتوصيل إلى كلّ قطر." },
    },
    sortOrder: 2,
    isActive: true,
  },
  {
    id: "cat_everyday",
    slug: "everyday-elegance",
    kind: "dresses",
    name: { en: "Day dresses", ar: "فساتين النهار" },
    description: {
      en: "Elegant everyday dresses for Doha's offices, brunches and travel: midi and day dresses in linen-look weaves and soft crepe, with modest lengths and sleeves. Priced in QAR, with delivery across Qatar.",
      ar: "فساتين يومية أنيقة لدوام الدوحة وفطورها المتأخّر وسفرها: فساتين ميدي ونهارية من أنسجة تشبه الكتّان والكريب الناعم، بأطوال وأكمام محتشمة. الأسعار بالريال القطري، مع التوصيل إلى كلّ أنحاء قطر.",
    },
    image: "/assets/products/sofia/01.webp", // generated sample imagery until the real day dresses arrive
    heroImage: "/assets/campaigns/hero-day.webp",
    seo: {
      title: { en: "Everyday Elegance | Midi & Day Dresses in Qatar | LA EDEL", ar: "أناقة كلّ يوم | فساتين ميدي ونهارية في قطر | لا إيدل" },
      description: { en: "Midi and day dresses in linen-look weaves and soft crepe for Doha's offices, brunches and travel. Modest lengths and sleeves, priced in QAR.", ar: "فساتين ميدي ونهارية من أنسجة تشبه الكتّان والكريب الناعم، لدوام الدوحة وفطورها المتأخّر وسفرها. أطوال وأكمام محتشمة، بالريال القطري." },
    },
    sortOrder: 3,
    isActive: true,
  },
  {
    id: "cat_kaftans",
    slug: "kaftans-jalabiyas",
    kind: "dresses",
    name: { en: "Kaftans and jalabiyas", ar: "قفاطين وجلابيات" },
    description: {
      en: "Covered, graceful silhouettes for Ramadan evenings, Eid mornings and gatherings at home.",
      ar: "قصّات محتشمة رشيقة لأمسيات رمضان وصباحات العيد واللقاءات في البيت.",
    },
    image: "",
    sortOrder: 4,
    isActive: false, // proposed second-season category — activate when products exist
  },
  {
    id: "cat_hair_care",
    slug: "hair-care",
    kind: "hair-care",
    name: { en: "Hair Care", ar: "العناية بالشعر" },
    description: { en: "Coming soon.", ar: "قريبًا." },
    image: "",
    sortOrder: 10,
    isActive: false,
  },
];

export const collections: Collection[] = [
  {
    id: "col_new",
    slug: "new-arrivals",
    name: { en: "New Arrivals", ar: "أحدث التصاميم" },
    description: {
      en: "Discover new expressions of femininity, thoughtfully styled for every kind of occasion.",
      ar: "اكتشفي تعبيرات جديدة عن الأنوثة، صُمّمت بعناية لكلّ مناسبة.",
    },
    image: "/assets/products/ss236/cream/worn-front.webp",
    productIds: [],
    isActive: true,
  },
];

export const activeCategories = () => categories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
/** Seed lookup for the demo provider and the seed script; routes and components go through the provider. */
export const findCategory = (slug: string) => categories.find((c) => c.slug === slug && c.isActive);
