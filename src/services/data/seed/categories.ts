import type { Category, Collection } from "@/types/index";

/**
 * Categories: evening dresses (the owner's photographed collection), split by coverage into
 * capes and sleeves and strapless gowns, which sit inside it (owner, 8 December 2026: there are no
 * day dresses, so the catalogue is grouped by what exists), and white dresses. The day-dress
 * category is kept but inactive. The hair-care category anticipated by the packaging document is
 * defined here but inactive, so it is never shown until products exist.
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
    heroImage: "/assets/campaigns/owner/hero-evening.webp",
    seo: {
      title: { en: "Evening Dresses & Gowns in Doha | LA EDEL", ar: "فساتين سهرة في الدوحة | لا إيدل" },
      description: { en: "Beaded and embroidered evening gowns for Doha's galas, weddings and dinners: columns, ball gowns and a mermaid with cape sleeves and organza. Prices in QAR; delivery across Qatar.", ar: "فساتين سهرة مطرّزة بالخرز لأمسيات الدوحة وأعراسها وحفلاتها: قصّات عمودية وقصّة الأميرات وحورية البحر بأكمام كاب وأورغانزا. الأسعار بالريال القطري والتوصيل إلى كلّ قطر." },
    },
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "cat_capes",
    slug: "capes-and-sleeves",
    kind: "dresses",
    parentSlug: "evening-dresses",
    name: { en: "Capes and sleeves", ar: "كاب وأكمام" },
    description: {
      en: "Covered evening gowns in Doha: beaded columns and ball gowns with cape sleeves, long sheer sleeves, high collars and feathered capes, for Eid, Ramadan evenings and weddings. Priced in QAR, with delivery across Qatar.",
      ar: "فساتين سهرة محتشمة في الدوحة: قصّات عمودية وفساتين أميرات مطرّزة بالخرز، بأكمام كاب وأكمام طويلة شفافة وياقات عالية وكابات من الريش، للعيد وأمسيات رمضان والأعراس. الأسعار بالريال القطري، مع التوصيل إلى كلّ أنحاء قطر.",
    },
    image: "/assets/products/ss557/worn-front.webp",
    heroImage: "/assets/campaigns/owner/hero-capes.webp",
    seo: {
      title: { en: "Evening Gowns with Sleeves & Capes in Doha | LA EDEL", ar: "فساتين سهرة بأكمام وكاب في الدوحة | لا إيدل" },
      description: { en: "Covered evening gowns for Doha: beaded columns and ball gowns with cape sleeves, sheer long sleeves, high collars and feathers. Prices in QAR; delivery across Qatar.", ar: "فساتين سهرة محتشمة للدوحة: قصّات عمودية وفساتين أميرات مطرّزة بالخرز بأكمام كاب وأكمام طويلة شفافة وياقات عالية وريش. الأسعار بالريال القطري والتوصيل إلى كلّ قطر." },
    },
    sortOrder: 2,
    isActive: true,
  },
  {
    id: "cat_strapless",
    slug: "strapless-gowns",
    kind: "dresses",
    parentSlug: "evening-dresses",
    name: { en: "Strapless gowns", ar: "فساتين بلا حمّالات" },
    description: {
      en: "Strapless evening gowns in Doha: beaded corsets and columns with organza ruffles, pleated chiffon, fringed peplums and matching stoles, for galas, engagements and henna nights. Priced in QAR, with delivery across Qatar.",
      ar: "فساتين سهرة بلا حمّالات في الدوحة: كورسيهات وقصّات عمودية مطرّزة بالخرز، بكشاكش من الأورغانزا وشيفون مطوّي وبيبلوم بشراشيب وشالات مطابقة، للحفلات والخطوبة وليالي الحنّاء. الأسعار بالريال القطري، مع التوصيل إلى كلّ أنحاء قطر.",
    },
    image: "/assets/products/ss236/cream/worn-front.webp",
    heroImage: "/assets/campaigns/owner/hero-strapless.webp",
    seo: {
      title: { en: "Strapless Evening Gowns in Doha | LA EDEL", ar: "فساتين سهرة بلا حمّالات في الدوحة | لا إيدل" },
      description: { en: "Strapless evening gowns for Doha: beaded corsets and columns with organza ruffles, pleated chiffon and matching stoles, for galas, engagements and henna nights. Prices in QAR; delivery across Qatar.", ar: "فساتين سهرة بلا حمّالات للدوحة: كورسيهات وقصّات عمودية مطرّزة بالخرز بكشاكش من الأورغانزا وشيفون مطوّي وشالات مطابقة، للحفلات والخطوبة وليالي الحنّاء. الأسعار بالريال القطري والتوصيل إلى كلّ قطر." },
    },
    sortOrder: 3,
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
    sortOrder: 4,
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
    image: "",
    seo: {
      title: { en: "Everyday Elegance | Midi & Day Dresses in Qatar | LA EDEL", ar: "أناقة كلّ يوم | فساتين ميدي ونهارية في قطر | لا إيدل" },
      description: { en: "Midi and day dresses in linen-look weaves and soft crepe for Doha's offices, brunches and travel. Modest lengths and sleeves, priced in QAR.", ar: "فساتين ميدي ونهارية من أنسجة تشبه الكتّان والكريب الناعم، لدوام الدوحة وفطورها المتأخّر وسفرها. أطوال وأكمام محتشمة، بالريال القطري." },
    },
    sortOrder: 5,
    isActive: false, // no day dresses exist (owner, 8 December 2026); activate when they do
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
    sortOrder: 6,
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
