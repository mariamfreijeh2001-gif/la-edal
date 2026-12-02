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
    name: { en: "Evening dresses", ar: "فساتين السهرة" },
    description: {
      en: "Floor-length evening dresses in Doha for galas, weddings and dinners, cut in crepe, satin and chiffon. Priced in QAR, with delivery across Qatar.",
      ar: "فساتين سهرة طويلة في الدوحة لحفلات الغالا والأعراس والعشاء، من الكريب والساتان والشيفون. الأسعار بالريال القطري، مع التوصيل إلى كلّ أنحاء قطر.",
    },
    image: "/assets/products/elodie/01.webp",
    heroImage: "/assets/campaigns/collection-evening.webp",
    seo: {
      title: { en: "Evening Dresses & Gowns in Doha | LA EDEL", ar: "فساتين سهرة في الدوحة | لا إيدل" },
      description: { en: "Floor-length evening dresses and gowns in crepe, satin and chiffon, cut for Doha's galas, weddings and dinners. Prices in QAR; delivery across Qatar.", ar: "فساتين سهرة طويلة من الكريب والساتان والشيفون، مصمّمة لأمسيات الدوحة وأعراسها وحفلاتها. الأسعار بالريال القطري والتوصيل إلى كلّ قطر." },
    },
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "cat_occasion",
    slug: "occasion-dresses",
    kind: "dresses",
    name: { en: "Occasion dresses", ar: "فساتين المناسبات" },
    description: {
      en: "Occasion dresses in Qatar for engagements, henna nights, graduations and National Day. Midi and floor lengths in satin, chiffon and crepe, priced in QAR with delivery across the country.",
      ar: "فساتين مناسبات في قطر للخطوبة وليالي الحنّاء وحفلات التخرّج واليوم الوطني. أطوال ميدي وطويلة من الساتان والشيفون والكريب، بالريال القطري ومع التوصيل إلى كلّ أنحاء البلاد.",
    },
    image: "/assets/products/rosalie/01.webp",
    heroImage: "/assets/campaigns/collection-occasion.webp",
    seo: {
      title: { en: "Occasion Dresses for Weddings & Celebrations | LA EDEL", ar: "فساتين مناسبات للأعراس والاحتفالات | لا إيدل" },
      description: { en: "Occasion dresses for engagements, henna nights, graduations and National Day in Doha. Midi and floor lengths, in satin, chiffon and crepe, priced in QAR.", ar: "فساتين مناسبات للخطوبة وليالي الحنّاء وحفلات التخرّج واليوم الوطني في الدوحة. أطوال ميدي وطويلة، من الساتان والشيفون والكريب، بالريال القطري." },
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
    image: "/assets/products/sofia/01.webp",
    heroImage: "/assets/campaigns/collection-day.webp",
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
    id: "cat_bridal",
    slug: "bridal-henna",
    kind: "dresses",
    name: { en: "Bridal and henna", ar: "العروس وليلة الحنّاء" },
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
