import type { SiteContent, SiteSettings } from "@/types/index";

/**
 * Default business configuration. Everything here is a placeholder that the
 * business must confirm before launch — fees, timings, contact details and
 * social links are intentionally empty or marked as test values. They are
 * editable from the admin Settings module (and stored in the database when
 * Supabase is configured).
 */
export const defaultSettings: SiteSettings = {
  currency: "QAR",
  freeShippingThreshold: null,
  shippingMethods: [
    {
      id: "ship_doha_standard",
      name: { en: "Standard delivery — Qatar", ar: "توصيل عادي — قطر" },
      description: { en: "Delivered to your door within Qatar.", ar: "يصل إلى بابكِ داخل قطر." },
      fee: 0,
      estimate: { en: "Delivery time to be confirmed", ar: "سيتمّ تأكيد مدة التوصيل" },
      enabled: true,
      sortOrder: 1,
    },
    {
      id: "ship_doha_express",
      name: { en: "Express delivery — Doha", ar: "توصيل سريع — الدوحة" },
      description: { en: "Priority delivery within Doha.", ar: "توصيل ذو أولوية داخل الدوحة." },
      fee: 0,
      estimate: { en: "Delivery time to be confirmed", ar: "سيتمّ تأكيد مدة التوصيل" },
      enabled: false,
      sortOrder: 2,
    },
  ],
  paymentMethods: [
    {
      id: "pay_cod",
      type: "cod",
      name: { en: "Cash on delivery", ar: "الدفع عند الاستلام" },
      description: { en: "Pay in cash when your order arrives.", ar: "ادفعي نقدًا عند وصول طلبكِ." },
      provider: "cod",
      enabled: true,
      live: false,
      sortOrder: 1,
    },
    {
      id: "pay_card",
      type: "card",
      name: { en: "Credit or debit card", ar: "بطاقة ائتمان أو خصم" },
      description: { en: "Visa, Mastercard and local debit cards.", ar: "فيزا وماستركارد وبطاقات الخصم المحلية." },
      provider: "",
      enabled: true,
      live: false,
      sortOrder: 2,
    },
    {
      id: "pay_wallet",
      type: "wallet",
      name: { en: "Digital wallet", ar: "المحفظة الرقمية" },
      description: { en: "Apple Pay and Google Pay, where supported.", ar: "Apple Pay وGoogle Pay حيثما كانا مدعومين." },
      provider: "",
      enabled: true,
      live: false,
      sortOrder: 3,
    },
  ],
  business: {
    legalName: "",
    tradeName: "LA EDEL",
    email: "",
    phone: "",
    whatsapp: "",
    addressLine: "",
    city: "Doha",
    country: "Qatar",
    crNumber: "",
    vatNumber: "",
  },
  social: { instagram: "", tiktok: "", snapchat: "", pinterest: "" },
  seo: { allowIndexing: false, siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000" },
  announcement: {
    en: "Evening, occasion and day dresses from Doha. Delivery across Qatar, details to be confirmed.",
    ar: "فساتين سهرة ومناسبات ونهار من الدوحة. التوصيل إلى كلّ أنحاء قطر، والتفاصيل قيد التأكيد.",
  },
  updatedAt: "2026-11-01T09:00:00.000Z",
};

const policyStamp = "2026-11-01T09:00:00.000Z";

export const defaultContent: SiteContent = {
  banners: [
    {
      id: "banner_hero",
      eyebrow: { en: "Doha, Qatar", ar: "الدوحة، قطر" },
      title: { en: "Evening dresses, from Doha.", ar: "فساتين سهرة، من الدوحة." },
      body: {
        en: "Silk-satin, pleated chiffon and structured crepe, each dress shown on the form in three views. Sizes S, M and L.",
        ar: "ساتان حريري، وشيفون مطوّي، وكريب متماسك، وكلّ فستان مصوّر على القالب من ثلاث زوايا. المقاسات S وM وL.",
      },
      ctaLabel: { en: "Shop the collection", ar: "تسوّقي المجموعة" },
      ctaHref: "/shop",
      image: "/assets/campaigns/dress-front.webp",
      imagePortrait: "/assets/campaigns/dress-portrait.webp",
      frames: [
        { image: "/assets/campaigns/dress-front.webp", label: { en: "Front", ar: "من الأمام" } },
        { image: "/assets/campaigns/dress-profile.webp", label: { en: "Profile", ar: "من الجانب" } },
        { image: "/assets/campaigns/dress-back.webp", label: { en: "Back", ar: "من الخلف" } },
      ],
      portraitFrames: ["/assets/campaigns/dress-portrait-front.webp", "/assets/campaigns/dress-portrait-profile.webp", "/assets/campaigns/dress-portrait-back.webp"],
      active: true,
    },
  ],
  featuredCollectionSlugs: ["evening-dresses", "occasion-dresses", "everyday-elegance"],
  policies: {
    shipping: {
      title: { en: "Shipping and Delivery", ar: "الشحن والتوصيل" },
      approved: false,
      updatedAt: policyStamp,
      body: {
        en: `## Delivery within Qatar
LA EDEL will initially deliver within Qatar. Delivery areas, fees and estimated delivery times are being finalised and will be published here before launch.

## Delivery fees
[To be confirmed by the business — e.g. standard delivery fee, any complimentary delivery threshold.]

## Delivery times
[To be confirmed — e.g. orders placed before a cut-off time, working-day estimates, Doha versus other municipalities.]

## Order preparation
Each order is prepared in our signature packaging. You will receive a confirmation once your order is on its way.

## Questions
For any question about your delivery, please contact customer care through the Contact Us page.`,
        ar: `## التوصيل داخل قطر
ستوصل لا إيدل في البداية داخل قطر. يجري حاليًا تحديد مناطق التوصيل والرسوم والمدد التقديرية، وستُنشر هنا قبل الإطلاق.

## رسوم التوصيل
[يُحدَّد من قبل إدارة العلامة — مثل رسوم التوصيل العادي، وأي حدّ للتوصيل المجّاني.]

## مدة التوصيل
[يُحدَّد لاحقًا — مثل الطلبات المقدّمة قبل وقت معيّن، وتقديرات أيام العمل، والدوحة مقابل البلديات الأخرى.]

## تجهيز الطلب
يُجهَّز كلّ طلب في تغليفنا المميّز. ستصلكِ رسالة تأكيد عندما يكون طلبكِ في الطريق.

## استفسارات
لأي سؤال عن التوصيل، يرجى التواصل مع خدمة العملاء عبر صفحة تواصلي معنا.`,
      },
    },
    returns: {
      title: { en: "Returns and Exchanges", ar: "الاستبدال والإرجاع" },
      approved: false,
      updatedAt: policyStamp,
      body: {
        en: `## Our returns promise
LA EDEL wants every dress to feel unmistakably yours. Our returns and exchange conditions are being finalised and will be published here before launch.

## Return period
[To be confirmed by the business — number of days from delivery.]

## Conditions
[To be confirmed — e.g. unworn, with tags and original packaging, hygiene considerations.]

## Exchanges
[To be confirmed — size exchanges, availability, how to request.]

## Refunds
[To be confirmed — refund method and processing time.]

## How to start a return
Contact customer care through the Contact Us page with your order number.`,
        ar: `## وعدنا بالإرجاع
تريد لا إيدل أن يكون كلّ فستان مناسبًا لكِ تمامًا. يجري حاليًا تحديد شروط الاستبدال والإرجاع وستُنشر هنا قبل الإطلاق.

## مدة الإرجاع
[تُحدَّد من قبل إدارة العلامة — عدد الأيام من تاريخ التوصيل.]

## الشروط
[تُحدَّد لاحقًا — مثل عدم الارتداء، وبقاء البطاقات والتغليف الأصلي، واعتبارات النظافة.]

## الاستبدال
[يُحدَّد لاحقًا — استبدال المقاس، والتوفّر، وطريقة الطلب.]

## استرداد المبالغ
[يُحدَّد لاحقًا — طريقة الاسترداد ومدة المعالجة.]

## كيفية طلب الإرجاع
تواصلي مع خدمة العملاء عبر صفحة تواصلي معنا مع ذكر رقم الطلب.`,
      },
    },
    privacy: {
      title: { en: "Privacy Policy", ar: "سياسة الخصوصية" },
      approved: false,
      updatedAt: policyStamp,
      body: {
        en: `## Who we are
[Legal business name, registration details and contact address to be confirmed.]

## What we collect
When you shop with LA EDEL we collect the information needed to fulfil your order: your name, email address, phone number and delivery address, together with the details of your purchase.

## How we use it
To process and deliver your order, to answer your enquiries, to send order updates and — only with your consent — to share news and invitations from LA EDEL.

## Newsletter
You may unsubscribe at any time using the link in any email.

## Storage and security
[To be confirmed — hosting provider, retention periods, payment provider handling of card data.]

## Your rights
You may request access to, correction of or deletion of your personal information by contacting customer care.

## Changes
This policy will be reviewed and approved before launch and updated as our services evolve.`,
        ar: `## من نحن
[يُحدَّد الاسم القانوني للشركة وبيانات التسجيل وعنوان التواصل.]

## ما نجمعه
عند التسوّق مع لا إيدل، نجمع المعلومات اللازمة لتنفيذ طلبكِ: الاسم والبريد الإلكتروني ورقم الهاتف وعنوان التوصيل، إلى جانب تفاصيل مشترياتكِ.

## كيف نستخدمها
لمعالجة طلبكِ وتوصيله، والردّ على استفساراتكِ، وإرسال تحديثات الطلب، ولمشاركة أخبار ودعوات لا إيدل بموافقتكِ فقط.

## النشرة البريدية
يمكنكِ إلغاء الاشتراك في أي وقت عبر الرابط الموجود في أي رسالة.

## التخزين والأمان
[يُحدَّد لاحقًا — مزوّد الاستضافة، ومدد الاحتفاظ بالبيانات، وتعامل مزوّد الدفع مع بيانات البطاقات.]

## حقوقكِ
يمكنكِ طلب الاطّلاع على معلوماتكِ الشخصية أو تصحيحها أو حذفها عبر التواصل مع خدمة العملاء.

## التغييرات
ستُراجَع هذه السياسة وتُعتمد قبل الإطلاق، وتُحدَّث مع تطوّر خدماتنا.`,
      },
    },
    terms: {
      title: { en: "Terms and Conditions", ar: "الشروط والأحكام" },
      approved: false,
      updatedAt: policyStamp,
      body: {
        en: `## About these terms
These terms govern purchases made through the LA EDEL website. [Legal entity, jurisdiction and governing law to be confirmed.]

## Products and pricing
All prices are shown in Qatari Riyal (QAR). During the demonstration period, prices and product information are placeholders and do not constitute an offer for sale.

## Orders
An order is confirmed when you receive an order number. LA EDEL reserves the right to decline or cancel an order, for example where an item is unavailable.

## Payment
[To be confirmed — accepted payment methods, payment provider terms, cash on delivery conditions.]

## Delivery, returns and exchanges
Please refer to the Shipping and Delivery and Returns and Exchanges pages.

## Intellectual property
The LA EDEL name, logo, monogram, packaging design and website content are the property of LA EDEL.

## Contact
Questions about these terms may be sent through the Contact Us page.`,
        ar: `## عن هذه الشروط
تحكم هذه الشروط عمليات الشراء عبر موقع لا إيدل. [يُحدَّد الكيان القانوني والاختصاص القضائي والقانون الواجب التطبيق.]

## المنتجات والأسعار
تُعرض جميع الأسعار بالريال القطري (ر.ق). خلال الفترة التجريبية، الأسعار ومعلومات المنتجات مؤقّتة ولا تشكّل عرضًا للبيع.

## الطلبات
يُعدّ الطلب مؤكّدًا عند استلامكِ رقم الطلب. تحتفظ لا إيدل بحقّ رفض الطلب أو إلغائه، مثلًا في حال عدم توفّر القطعة.

## الدفع
[يُحدَّد لاحقًا — طرق الدفع المقبولة، وشروط مزوّد الدفع، وشروط الدفع عند الاستلام.]

## التوصيل والاستبدال والإرجاع
يرجى مراجعة صفحتي الشحن والتوصيل والاستبدال والإرجاع.

## الملكية الفكرية
اسم لا إيدل وشعارها والمونوغرام وتصميم التغليف ومحتوى الموقع ملك للا إيدل.

## التواصل
يمكن إرسال الأسئلة المتعلقة بهذه الشروط عبر صفحة تواصلي معنا.`,
      },
    },
  },
};
