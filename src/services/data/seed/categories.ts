import type { Category, Collection } from "@/types/index";

/**
 * Categories. The hair-care category anticipated by the packaging document is
 * defined here but inactive, so it is never shown until products exist.
 */
export const categories: Category[] = [
  {
    id: "cat_evening",
    slug: "evening-dresses",
    kind: "dresses",
    name: { en: "Evening Dresses", ar: "فساتين السهرة" },
    description: {
      en: "Make an unforgettable entrance with silhouettes that bring sophistication to your most memorable evenings.",
      ar: "ادخلي بإطلالة لا تُنسى، بتصاميم تضفي رقيًّا على أجمل أمسياتك.",
    },
    image: "/assets/products/elodie/01.webp",
    heroImage: "/assets/campaigns/campaign-gold.webp",
    seo: {
      title: { en: "Evening Dresses in Qatar — Elegant Evening Gowns", ar: "فساتين سهرة في قطر — فساتين سهرة أنيقة" },
      description: { en: "Evening gowns and dresses designed in Doha for galas, weddings and the nights that matter. Delivered in the LA EDEL signature box.", ar: "فساتين سهرة مصمّمة في الدوحة للحفلات والأعراس والأمسيات المميّزة. تصل في علبة لا إيدل المميّزة." },
    },
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "cat_occasion",
    slug: "occasion-dresses",
    kind: "dresses",
    name: { en: "Occasion Dresses", ar: "فساتين المناسبات" },
    description: {
      en: "For celebrations, special gatherings and the moments that deserve something extraordinary.",
      ar: "للاحتفالات واللقاءات الخاصة واللحظات التي تستحق شيئًا استثنائيًّا.",
    },
    image: "/assets/products/rosalie/01.webp",
    heroImage: "/assets/campaigns/campaign-rose.webp",
    seo: {
      title: { en: "Occasion Dresses in Qatar — Dresses for Celebrations", ar: "فساتين مناسبات في قطر — فساتين للاحتفالات" },
      description: { en: "Occasion dresses for engagements, Eid gatherings and celebrations across Qatar and the GCC.", ar: "فساتين مناسبات للخطوبة ولقاءات العيد والاحتفالات في قطر والخليج." },
    },
    sortOrder: 2,
    isActive: true,
  },
  {
    id: "cat_everyday",
    slug: "everyday-elegance",
    kind: "dresses",
    name: { en: "Everyday Elegance", ar: "أناقة كلّ يوم" },
    description: {
      en: "Discover effortless silhouettes that bring a touch of elegance to everyday moments.",
      ar: "اكتشفي تصاميم سلسة تمنح لحظاتك اليومية لمسة من الأناقة.",
    },
    image: "/assets/products/sofia/01.webp",
    heroImage: "/assets/products/isabelle/01.webp",
    seo: {
      title: { en: "Everyday Elegance — Refined Dresses for Every Day", ar: "أناقة كلّ يوم — فساتين راقية لكلّ يوم" },
      description: { en: "Refined everyday dresses with the LA EDEL finish: considered silhouettes for brunches, offices and Doha afternoons.", ar: "فساتين يومية راقية بلمسة لا إيدل: قصّات مدروسة للغداء والعمل وأمسيات الدوحة." },
    },
    sortOrder: 3,
    isActive: true,
  },
  {
    id: "cat_kaftans",
    slug: "kaftans-jalabiyas",
    kind: "dresses",
    name: { en: "Kaftans & Jalabiyas", ar: "قفاطين وجلابيات" },
    description: {
      en: "Covered, graceful silhouettes for Ramadan evenings, Eid mornings and gatherings at home.",
      ar: "قصّات محتشمة رشيقة لأمسيات رمضان وصباحات العيد واللقاءات في البيت.",
    },
    image: "",
    sortOrder: 4,
    isActive: false, // proposed second-season category — activate when products exist
  },
  {
    id: "cat_bridal",
    slug: "bridal-henna",
    kind: "dresses",
    name: { en: "Bridal & Henna", ar: "العروس وليلة الحنّاء" },
    description: {
      en: "Pearl, ivory and gold for henna nights, engagements and women-only receptions.",
      ar: "لؤلؤي وعاجي وذهبي لليالي الحنّاء والخطوبة وحفلات الاستقبال النسائية.",
    },
    image: "",
    sortOrder: 5,
    isActive: false, // proposed third-season category — activate when products exist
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
    image: "/assets/products/aurora/01.webp",
    productIds: [],
    isActive: true,
  },
];

export const activeCategories = () => categories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
/** Seed lookup for the demo provider and the seed script; routes and components go through the provider. */
export const findCategory = (slug: string) => categories.find((c) => c.slug === slug && c.isActive);
