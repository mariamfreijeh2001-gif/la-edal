import type { Category, Collection } from "@/lib/types";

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
    image: "/products/elodie/01.webp",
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
    image: "/products/rosalie/01.webp",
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
    image: "/products/sofia/01.webp",
    sortOrder: 3,
    isActive: true,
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
    image: "/products/aurora/01.webp",
    productIds: [],
    isActive: true,
  },
];

export const activeCategories = () => categories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
export const findCategory = (slug: string) => categories.find((c) => c.slug === slug && c.isActive);
