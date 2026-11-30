# LA EDEL — SEO & bilingual content review

Reviewed 30 November 2026 against `docs/SEO_STRATEGY.md` (including its "Implementation status" section). Method: `curl` against the production build on `http://localhost:3000` (every public route in `/en` and `/ar`, filtered/search/paginated variants, unknown slugs, `/robots.txt`, `/sitemap.xml`) plus a read of `src/app/[locale]/**/page.tsx`, `src/lib/seo/{metadata,jsonld}.ts`, `src/app/{sitemap,robots,not-found}.ts(x)`, `src/middleware.ts`, `src/messages/{en,ar}.ts`, `src/services/data/seed/{categories,products,settings}.ts` and the layout, collection, product and home components. Read-only; nothing was changed.

Indexing is intentionally off (`noindex, nofollow, nocache` on every page, `robots.txt` = `Disallow: /`). That is correct for now and is not a finding. Everything else below is judged as if `NEXT_PUBLIC_ALLOW_INDEXING=true` were about to be set.

## Verdict

**Not ready to index. Technically close; editorially not.** The metadata layer does most of what the strategy asks (self-canonical per locale, `en`/`ar`/`x-default` hreflang on every page, `og:locale` `en_QA`/`ar_QA`, correct `lang`/`dir`, one H1 on every indexable page, real 404 status for unknown slugs, Latin digits for prices in Arabic, consistent «لا إيدل»). Titles and meta descriptions on Home, Shop, the three categories, New Arrivals, FAQ, About, Experience, Contact and the policy pages match the strategy strings in both languages.

What blocks launch is content, not code: every policy page, the FAQ answers, the delivery promises, the product descriptions (which double as meta descriptions) and the image alt text still carry demonstration or "to be confirmed" wording, and the FAQ placeholders are already emitted as `FAQPage` structured data. Six items need fixing before the flag is flipped (the "High" rows below); the rest can follow in the first weeks after launch.

## Findings

Severity: **High** = would mislead search engines or customers on day one, or contradicts the strategy's launch checklist; **Medium** = measurable loss of rankings, rich results or trust; **Low** = hygiene.

Copy marked ⟶ is proposed final text. Business facts that are still unknown are written as `{braces}` and must be filled in, never published with the braces.

### High

| # | Page / area | What was found | Fix |
|---|---|---|---|
| H1 | Shipping, Returns, Privacy, Terms, FAQ, product pages, home "Services", footer — both locales | Placeholder content is live in the rendered HTML: policy bodies contain bracketed blocks such as "[To be confirmed by the business — e.g. standard delivery fee…]" / «[يُحدَّد من قبل إدارة العلامة — …]» under real H2s; the gold "editable template" banner (`policies.draftNotice`) shows on all four pages; FAQ answers say "will be confirmed before launch; the current checkout is a demonstration and does not take payment", and those same answers are serialised into the `FAQPage` JSON-LD on `/faq`; every product page prints "Sample product — demonstration catalogue…" and a "Sample" badge on the gallery; the footer prints "Demonstration storefront — sample products and test prices."; home services say "Areas, fees and timings to be confirmed." | Treat as a hard gate: the indexing flag must not be set while any of these strings render. Replace with final copy (see Copy A1–A3 below for FAQ and services; policy bodies need the business facts first). Additionally gate `FAQPage` JSON-LD behind `ALLOW_INDEXING` like `productJsonLd` is, so draft answers can never ship as structured data by accident. |
| H2 | Product pages (`/products/{slug}`), 12 products × 2 locales | Product descriptions are the generic seed copy ("An elegant statement in deep emerald, featuring a flowing silhouette and a refined feminine aesthetic…", «رقيّ هادئ يلتقي بأناقة رومانسية…») and are reused verbatim as `meta description`. They use the strategy's banned words (timeless, effortless, perfect, statement, beautiful, stunning-class adjectives), carry no fabric, length, QAR price or delivery fact, and run 77–170 characters (Élodie EN 170, Sofia AR 77). Titles use "The {Name} Dress in {Colour} \| LA EDEL" without the category/cut segment the 2.11 template asks for. Arabic descriptions read as translations of the English (same sentence rhythm, abstract nouns), not as copy written in Arabic. | Apply strategy §5.2 verbatim for Élodie, Amélie, Victoria, Rosalie and Sofia (description, details, title, meta in both languages) and write the remaining seven in the same register before launch. Store a separate `seo.description` per product (the 2.11 template: fabric, cut, length, one occasion, "QAR {price}, sizes S–L, delivery across Qatar"), so the meta is no longer the on-page paragraph. Example for a product §5.2 does not cover, Celeste (Copy B1). Note: the strategy writes product URLs as `/assets/products/{slug}`; the real route is `/products/{slug}` — correct the strategy, not the code. |
| H3 | Home `/en`, `/ar` — H1 | The hero H1 is split into per-word `<span>`s with no whitespace between them (spacing is done with `me-[0.28em]`), so the document text of the only H1 on the most-linked page is `EleganceinEveryDetail.` / `الأناقةفيكلّتفصيل.`. Search engines and screen readers read the concatenated string. | In `src/components/editorial/home/Hero.tsx`, render a real space between words (`{i > 0 && " "}` before each outer span, or wrap the word spans in `aria-hidden` and add a visually hidden `<span>{title}</span>` inside the H1). Keep the animation; only the text content changes. |
| H4 | `sitemap.xml` | The sitemap lists `/en/size-guide`, `/ar/size-guide`, `/en/order-tracking` and `/ar/order-tracking`, all of which render `noindex` (size guide deliberately, per strategy §2.9). `lastmod` is the build timestamp (`new Date()`) on all 54 URLs. `alternates.languages` has `en` and `ar` but no `x-default`, so the sitemap and the HTML head disagree (strategy §4.2 #5, §4.4 "the two signals must never disagree"). | In `src/app/sitemap.ts`: drop `/size-guide` and `/order-tracking` from `staticPaths` (re-add the size guide when its chart carries real garment measurements and the `noindex` is removed); add `"x-default": ${SITE_URL}/en${path}` to `alternates.languages`; use `product.updatedAt` for product entries and a per-page deploy/approval date for static entries. Add `/eid-edit` and `/wedding-guest` when those routes exist. |
| H5 | `src/lib/seo/jsonld.ts` — `Product` and `BreadcrumbList` | `productJsonLd` is correctly gated behind `ALLOW_INDEXING`, so it cannot be validated on this build; reading it, the launch build will have: (a) `image: product.images.map(i => SITE_URL + i.url)` — correct for `/assets/…` paths but produces `https://{site}https://{project}.supabase.co/…` once images are stored on Supabase (the data provider the production deployment uses), which fails the Rich Results test; (b) no `inLanguage`, `shippingDetails`, `hasMerchantReturnPolicy`, `material` or `size`, all of which §4.6 requires for merchant listings; (c) `color` is only the default colourway and `availability` is aggregated across all colourways, so a sold-out emerald shows "InStock" because midnight blue has stock; (d) the `description` is the marketing paragraph (see H2). `breadcrumbJsonLd` on product pages omits the current product (the last crumb has no `href` and is filtered out) and inserts a "Shop" level, so the schema reads Home › Shop › Evening Dresses rather than the strategy's Home › Category › Product. Category pages emit no `BreadcrumbList` at all although the visible breadcrumb exists. | Make the image mapper absolute-safe (`i.url.startsWith("http") ? i.url : SITE_URL + i.url`, same as `pageMetadata` already does). Add `inLanguage: locale`, `offers.shippingDetails` (`shippingDestination: { addressCountry: "QA" }`, handling/transit from settings once confirmed) and `offers.hasMerchantReturnPolicy` (`merchantReturnCountry: "QA"`, window from the approved returns policy). Model colourways as `ProductGroup` → `Product` variants with `variesBy: ["color","size"]`, or at minimum emit per-colourway `Offer`s. Pass the full crumb list including the current page (`item` may be omitted for the last element) and drop the "Shop" level; call `breadcrumbJsonLd` from `CollectionPage` too. Keep the extra per-product "approved" gate the strategy asks for. |
| H6 | Image alt text — product cards, product gallery, home featured image, both locales | Every product image alt ends in "(sample imagery)" / «(صورة تجريبية)». These strings are the image alt for all 12 products on Shop, categories, New Arrivals, product pages and the home grid, and they will be read as the product's image description by Google Images and screen readers. | Remove the suffix in `src/services/data/seed/products.ts` `imagesFor()` (and in any Supabase rows seeded from it) when real photography lands. Target form per strategy §3.1: "The Élodie Dress in Emerald Green, front view" / «فستان إيلودي باللون الأخضر الزمرّدي، إطلالة أمامية». The detail alts ("— bodice and neckline detail" / «— تفاصيل الصدر وفتحة العنق») are good and should stay. |

### Medium

| # | Page / area | What was found | Fix |
|---|---|---|---|
| M1 | Category pages `/evening-dresses`, `/occasion-dresses`, `/everyday-elegance` | H1 is the bare category name ("Evening Dresses" / «فساتين السهرة»); the strategy asks for name + place where natural. The only H2s are an `sr-only` result count ("5 dresses") and "Filters"; there are no sub-intent H2s, no logistics block, no cross-links to the edits. The Arabic count label is ungrammatical for 3–10 (renders «3 فستانًا», «5 فستانًا»; 3–10 take the plural «فساتين»). | H1 and intro copy in Copy C1; one logistics H2 + paragraph per category in Copy C2 (place it under the grid). Fix the count label with plural rules (Copy C3). Add `breadcrumbJsonLd` (see H5). |
| M2 | Product page headings and related products | The accordion titles (Description, Product details, Care, Delivery and returns) are `<button>`s, not headings, so the page's H2s are "Every dress arrives as a gift." (the packaging aside) and "Your Next Favourite Dress." — the home page's `home.newTitle` reused over the related-products grid, which does not describe that block. Related products are all from the same category (4), never cross-category; no "Seen in" edit line; no "Size & fit" section. | Use real H2s for the accordion titles (wrap the button label in `<h2>`), and replace the related heading with `common.youMayAlsoLove` (already "You May Also Love" / «قد يعجبكِ أيضًا»). Add a "Size and fit" H2 (Copy D1) that links to the size guide, and fetch 3 same-category + 2 cross-category products for the grid. |
| M3 | Query-parameter URLs (`/shop?q=`, `?color=`, `?size=`, `?sort=`, `?page=`) | Filtered, sorted and search-result views render with the clean canonical (good) but inherit the page's `index, follow` once indexing is on. `/en/shop?q=gown` changes the H1 to "Results for “gown”" while keeping Shop's title/meta/canonical, i.e. an internal search page that will be indexable with a mismatched canonical. Home also links to a filtered URL (`/shop?color=bordeaux,pearl-white,soft-gold`). Strategy §4.2 #9 asks for `noindex, follow` on these and `noindex` on search. | In `CollectionPage`/the three list routes, when `searchParams` contain `q`, `color`, `size`, `sort`, `min`/`max` or `page` > 1, return `robots: { index: false, follow: true }` from `generateMetadata` and keep the clean canonical. Give the search view its own title ("Search results for “{query}” \| LA EDEL" / «نتائج البحث عن «{query}» \| لا إيدل»). |
| M4 | 404 responses (`/en/does-not-exist`, `/ar/products/nope`, `/en/fr`) | Status is a real 404 (good) but the document is Next's error shell: `<html id="__next_error__">` with **no `lang` and no `dir`**, so the Arabic 404 renders left-to-right in the default font, and the head carries the **home page's** title, meta description, canonical (`…/ar`), hreflang trio and Open Graph (inherited from the `[locale]/layout.tsx` metadata). The locale `not-found.tsx` guesses the locale from `x-invoke-path`/`referer`, which is fragile. | Because the catalogue is static, set `export const dynamicParams = false` on `[category]/page.tsx` and `products/[slug]/page.tsx` so unknown slugs 404 at routing time inside the normal layout chain (`lang`/`dir`, header and footer intact, status 404), and move the home `title`/`description`/`alternates` out of the layout's `generateMetadata` (the page already sets them) so a 404 does not inherit a canonical to the home page. Give the 404 its own title: "Page not found \| LA EDEL" / «الصفحة غير موجودة \| لا إيدل». |
| M5 | Root redirect and locale routing (`src/middleware.ts`) | `/` → `/en` is a **307** (temporary) and is negotiated per request by cookie, then `Accept-Language` (`ar` → `/ar`), with no `Vary` header on the redirect. Unknown first segments are prefixed rather than rejected: `/fr` → 307 `/en/fr` → 404 (two hops). `/en/` → 308 `/en` is fine. Googlebot (no `Accept-Language`) consistently lands on `/en`, which matches `x-default`. | Use a 308 for the bare root; add `Vary: Accept-Language, Cookie` to the redirect response so CDN caches do not pin one locale; for paths whose first segment is not a known route, return 404 directly instead of redirecting into a 404. Keep the Accept-Language negotiation on the bare root only (already the case). |
| M6 | Core Web Vitals signals in the HTML | Home preloads three hero image candidates (mobile + desktop with `media`, correct) **plus** `/assets/products/elodie/01.webp` because `NewArrivals` and `CollectionRing` mark below-the-fold images `priority` — that preload competes with the LCP image on 4G. The Arabic body font Amiri is **not** preloaded (`preload: false` in `src/lib/fonts.ts`) while four Latin woff2 files are preloaded on Arabic pages, so Arabic text swaps late on the market the site is built for; the Amiri fallback is Arial with overrides, which does not match Arabic metrics. HTML is 279 KB raw (41 KB gzip) on the home page because the entire dictionary is serialised into the RSC payload for `I18nProvider`; ~540 KB of JavaScript (14 chunks, uncompressed) ships on every route. The 1.6 s brand "curtain" overlays first paint for new sessions. Hero images are 1536×864 / 900×1350 at 160–180 KB each. | Drop `priority` from the home featured product image and ring images (keep it on the hero only); set `preload: true` for Amiri (or preload it only when `locale === "ar"`) and give it a Noto Naskh / Arial Unicode-style fallback with `adjustFontFallback`; pass only the dictionary slices client components need; convert the hero sources to AVIF at ~80–100 KB; measure LCP on a mid-range Android before launch (strategy §4.2 #12). |
| M7 | Non-product alt text and Open Graph images | Hero gown frames (the page's LCP and the only gown on the home page) have `alt=""`. Home collection cards use their marketing headline as alt ("Evening Elegance" / «أناقة المساء»), which describes nothing about the picture. `og:image` for products and categories is the raw 3:4 (960×1280) or 2:3 campaign file while `openGraph.images` declares `width: 1200, height: 630`; `og:image:alt` is "LA EDEL" on every page; `og:type` is `website` on product pages. | Alt copy in Copy E1. For OG, either generate 1200×630 crops per product/category (Next `opengraph-image` route) or pass the real dimensions; set `alt` to the page title; use `og:type: product` with `product:price:amount`/`product:price:currency` on product pages. |
| M8 | Arabic copy quality (small, specific) | Overall the Arabic is natural, feminine-addressed throughout (تسوّقي، اكتشفي، أضيفي، تواصلي، اختاري) and the brand is «لا إيدل» in all 61 occurrences. Specific issues: (1) home "Brunch & Everyday" is «الغداء وكلّ يوم» (lunch, not brunch); (2) the Everyday Elegance intro and meta say «لدوام الدوحة وفطورها المتأخّر وسفرها» — a literal rendering of "Doha's offices, brunches and travel" that reads as machine output; (3) size guide uses «الأرداف» for hips in the table and «الورك» in the meta — pick one; (4) policy "last updated" dates render in Arabic-Indic digits («١ نوفمبر ٢٠٢٦») while every price uses Latin digits; (5) `results` label grammar (see M1). | Copy F1 for (1)–(3); for (4) format with `toLocaleDateString("ar-QA-u-nu-latn", …)` so dates match the Latin-digit price convention. |
| M9 | Titles / metas outside the recommended lengths | Contact EN meta is 166 characters (over the 155 limit). FAQ AR title is 60 characters (strategy: 45–50 for Arabic). New Arrivals AR meta is 102 characters (short). Size Guide and Contact titles carry the brand twice ("… LA EDEL Size \| LA EDEL", "Contact LA EDEL \| … \| LA EDEL"; same in Arabic) because the strategy strings already contain the brand and the suffix is appended. | Copy G1 (exact replacements). |
| M10 | `Organization` JSON-LD / site-level schema | Rendered Organization has only name, url, logo (SVG lockup) and a Doha/QA address; `sameAs`, `email`, `telephone` are absent because `settings.business` and `settings.social` are empty strings in the seed. No `WebSite` node with `inLanguage`. | Fill `business.email`, `business.whatsapp` (as `telephone`, E.164 `+974…`), `social.instagram`/`tiktok`/`snapchat` in admin Settings before launch; add `telephone` to `organisationJsonLd`; add a `WebSite` node per locale (`inLanguage: "en"`/`"ar"`). Consider a PNG/WebP logo ≥ 112×112 alongside the SVG for Knowledge Panel compatibility. |
| M11 | FAQ page headings | Each question is an accordion `<button>`; the page has one H1 and no H2s although the strategy wants each question as an H2 "written as the customer types it". The "Do you alter hems?" question is still missing (no policy to answer it with). | Render the question text inside `<h2>` within the button. Add the alterations question when the atelier confirms a policy; a safe holding answer is in Copy A1 (Q8). |

### Low

| # | Page / area | What was found | Fix |
|---|---|---|---|
| L1 | `/experience` | H1 "The Beauty of the Reveal." is repeated verbatim as the first H2 (from `PackagingExperience`). | Change the section H2 to "Open the box" / «افتحي الصندوق» or demote it to a `<p>`. |
| L2 | `/bag`, `/checkout` | No H1 (the title is a `<p>` or absent). Both are `noindex`, so no ranking impact; accessibility only. | Use an `<h1>` for "Shopping Bag" / «حقيبة التسوّق» and "Checkout" / «إتمام الطلب». |
| L3 | `robots.txt` (indexing-on branch) | `host:` directive is non-standard (Yandex only) and harmless; `/*/order-tracking` and `/*/size-guide` are not disallowed — correct, since `noindex` pages must stay crawlable. | Leave as is; optionally drop `host`. |
| L4 | `/en/EN/shop` | Returns 404 from the root `not-found.tsx` (English, no locale layout). Fine. | None. |
| L5 | Breadcrumb on About/Experience | Visible breadcrumb present; no `BreadcrumbList` schema. | Add when H5 is done. |
| L6 | Strategy document | Product URLs written as `/assets/products/{slug}` (the asset folder), not the route `/products/{slug}`. | Correct the strategy. |
| L7 | Home "Dress for the Moment" | "Eid & Ramadan Evenings" links to `/occasion-dresses` and "Celebrations & National Day" to a colour-filtered Shop URL until the edits exist. Acceptable interim; the anchor text is descriptive. | Repoint to `/eid-edit` and `/wedding-guest` when built. |

## Content gaps for Qatar intent

- **Delivery facts**: no delivery areas, fees, cut-off times or working-day estimates anywhere (FAQ, Shipping page, product accordion, home services all say "to be confirmed"). "Delivery across Qatar" appears in the right places as a phrase, but a shopper cannot find whether Al Wakrah or Al Khor is covered or what it costs. Needed before indexing, and needed for `shippingDetails`.
- **Payment**: cash on delivery is "planned"; the FAQ cannot answer the second most common Qatar e-commerce question. Confirm COD / card / Apple Pay and rewrite Q3 (Copy A1).
- **QAR**: present in titles, metas, intros, product prices (`QAR 100` / `100 ر.ق`) and `Offer.priceCurrency`. Good. Prices are the QAR 100 placeholder on all 12 products.
- **Sizes in cm**: the size guide shows a generic XS–XL reference chart (S/M/L rows rendered) and is correctly `noindex`; product pages show no length in cm and no "Size & fit" section; the strategy's "{Length} cm" detail is not in any product. Keep `noindex` until real measurements exist.
- **Seasonal edits**: `/eid-edit` and `/wedding-guest` are not built; "Eid", "henna", "National Day" appear only in category metas and one home strip. The Eid al-Fitr window for 2027 (Ramadan ≈ 8 Feb–9 Mar 2027) means the Eid Edit must be live and indexed by mid-January; Qatar National Day (18 December) is already imminent for a maroon/bordeaux story.
- **Kaftans & Jalabiyas / Bridal & Henna**: inactive categories with no SEO fields; the Shop meta already promises "kaftans" ("…occasion dresses, kaftans and midi dresses") although no kaftan exists in the catalogue — remove "kaftans" from `shop.allSeoDescription` (EN and AR «وقفاطين») until the category is active, or ship the category.
- **Contact / local entity**: no WhatsApp, +974 number, email or street address rendered; the Contact meta promises WhatsApp. No Google Business Profile signals in the markup (no `telephone`, no opening hours).
- **Journal / informational**: nothing yet for "what to wear to a Qatari wedding", "Eid dressing in Doha" etc. Post-launch.

## Proposed copy

### A. FAQ, services and delivery notes (replace placeholders; fill `{…}` from the approved policies)

**A1 — FAQ items (`faq.items`)**

| | English | Arabic |
|---|---|---|
| Q1 | How do I place an order? ⟶ Choose your dress and size, add it to your bag and go to checkout. Enter your contact and delivery details and confirm; your order number arrives by email straight away. All prices are in Qatari riyals (QAR). | كيف أقدّم طلبًا؟ ⟶ اختاري فستانكِ ومقاسكِ، وأضيفيه إلى حقيبتكِ، ثم انتقلي إلى إتمام الطلب. أدخلي بيانات التواصل والتوصيل وأكّدي الطلب، ويصلكِ رقم الطلب فورًا عبر البريد الإلكتروني. جميع الأسعار بالريال القطري. |
| Q2 | How do I choose my size? ⟶ Each dress comes in S, M and L. The Size Guide gives bust, waist and hip measurements in centimetres for every size and shows how to measure at home. Between two sizes? Message customer care with your measurements and the dress name and we will advise. | كيف أختار مقاسي؟ ⟶ يتوفّر كلّ فستان بالمقاسات S وM وL. يعرض دليل المقاسات قياسات الصدر والخصر والورك بالسنتيمتر لكلّ مقاس، ويشرح كيف تقيسين في البيت. بين مقاسين؟ راسلي خدمة العملاء بقياساتكِ واسم الفستان وسننصحكِ. |
| Q3 | Do you offer cash on delivery? ⟶ Yes. Within Qatar you can pay in cash when your order arrives, or by Visa, Mastercard or local debit card at checkout. `{Apple Pay and Google Pay are also accepted.}` | هل يتوفّر الدفع عند الاستلام؟ ⟶ نعم. داخل قطر يمكنكِ الدفع نقدًا عند وصول طلبكِ، أو بفيزا أو ماستركارد أو بطاقة الخصم المحلية عند إتمام الطلب. `{كما نقبل Apple Pay وGoogle Pay.}` |
| Q4 | How long does delivery take in Doha? ⟶ Orders placed before `{cut-off}` are delivered in Doha within `{1–2}` working days and across the rest of Qatar within `{2–3}` working days. Delivery costs QAR `{fee}` `{and is complimentary on orders over QAR X}`. | كم يستغرق التوصيل داخل الدوحة؟ ⟶ تُسلَّم الطلبات المقدّمة قبل `{الوقت}` داخل الدوحة خلال `{1–2}` يوم عمل، وفي بقية مناطق قطر خلال `{2–3}` أيام عمل. رسوم التوصيل `{المبلغ}` ر.ق `{وهو مجّاني للطلبات التي تتجاوز X ر.ق}`. |
| Q5 | How can I track my order? ⟶ Open Order Tracking and enter your order number with the email address you used at checkout. We also send a message when your dress leaves us. | كيف أتتبّع طلبي؟ ⟶ افتحي صفحة تتبّع الطلب وأدخلي رقم الطلب مع البريد الإلكتروني الذي استخدمتِه عند إتمام الطلب. كما نرسل لكِ رسالة حين يغادرنا فستانكِ. |
| Q6 | Can I exchange a dress for another size? ⟶ Yes, within `{14}` days of delivery, as long as the dress is unworn with its tags and packaging. Contact customer care with your order number and the size you need; we collect the dress and deliver the new size `{at no extra cost}`. | هل يمكنني استبدال الفستان بمقاس آخر؟ ⟶ نعم، خلال `{14}` يومًا من التوصيل، ما دام الفستان غير مرتدى وببطاقاته وتغليفه. تواصلي مع خدمة العملاء برقم الطلب والمقاس المطلوب، ونستلم الفستان ونوصّل المقاس الجديد `{دون رسوم إضافية}`. |
| Q7 | How can I contact customer care? ⟶ On WhatsApp at `{+974 …}`, by email at `{care@…}`, or through the Contact page. We reply within one working day. | كيف أتواصل مع خدمة العملاء؟ ⟶ عبر واتساب على `{+974 …}`، أو البريد الإلكتروني `{care@…}`، أو صفحة تواصلي معنا. نردّ خلال يوم عمل واحد. |
| Q8 (new) | Do you alter hems? ⟶ `{Yes: hem shortening is available on request at QAR X; allow Y extra working days.}` / `{Not yet: our dresses are made in standard lengths listed on each product page; a local tailor can shorten a hem without affecting the exchange policy as long as it is done after you have confirmed the size.}` | هل تقدّمون خدمة تقصير الطول؟ ⟶ `{نعم: يتوفّر تقصير الطول عند الطلب برسوم X ر.ق، ويحتاج Y أيام عمل إضافية.}` / `{ليس بعد: فساتيننا بأطوال قياسية مذكورة في صفحة كلّ منتج، ويمكن لخيّاطة محلية تقصير الطول دون التأثير على سياسة الاستبدال ما دام ذلك بعد تأكيد المقاس.}` |

**A2 — Home services (`home.services`)**

| English | Arabic |
|---|---|
| Delivery across Qatar ⟶ To your door in Doha within `{1–2}` working days and across Qatar within `{2–3}`, in our signature packaging. | التوصيل في أنحاء قطر ⟶ إلى بابكِ في الدوحة خلال `{1–2}` يوم عمل وفي بقية قطر خلال `{2–3}` أيام، في تغليفنا المميّز. |
| Styling by appointment ⟶ Advice on silhouette and size by WhatsApp, or in a private appointment in Doha. | تنسيق بموعد مسبق ⟶ نصائح حول القصّة والمقاس عبر واتساب، أو في موعد خاص في الدوحة. |
| Easy exchanges ⟶ Exchange for another size within `{14}` days; we collect and redeliver anywhere in Qatar. | استبدال سهل ⟶ استبدلي بمقاس آخر خلال `{14}` يومًا؛ نستلم الفستان ونعيد التوصيل في أيّ مكان في قطر. |

**A3 — Product accordion notes**

| Key | English | Arabic |
|---|---|---|
| `product.deliveryNote` | Delivered across Qatar in `{1–2}` working days (Doha) or `{2–3}` (other areas). Exchange for another size within `{14}` days of delivery. Full terms under Shipping and Delivery and Returns and Exchanges. | التوصيل في كلّ أنحاء قطر خلال `{1–2}` يوم عمل (الدوحة) أو `{2–3}` أيام (المناطق الأخرى). استبدلي بمقاس آخر خلال `{14}` يومًا من التوصيل. التفاصيل الكاملة في صفحتي الشحن والتوصيل والاستبدال والإرجاع. |
| `product.careNote` | Dry clean only. Store on the hanger in the garment bag provided, away from direct sun. `{Adjust per product once fabric is confirmed.}` | تنظيف جاف فقط. احفظيه على العلّاقة داخل كيس الملابس المرفق، بعيدًا عن الشمس المباشرة. `{يُعدَّل لكلّ منتج بعد تأكيد القماش.}` |
| `product.sampleNote`, `common.sampleBadge`, `footer.demoNotice` | Remove at launch. | تُحذف عند الإطلاق. |

### B. Product SEO (one worked example beyond §5.2)

**B1 — The Celeste Dress, Midnight Blue (`/products/celeste-dress`)**

| | English | Arabic |
|---|---|---|
| Title | The Celeste Dress in Midnight Blue \| Off-Shoulder Evening Dress \| LA EDEL | فستان سيليست باللون الأزرق الليلي \| فستان سهرة مكشوف الكتفين \| لا إيدل |
| Meta | A midnight-blue satin evening dress with an off-the-shoulder neckline and a fitted bodice, for Doha weddings and late dinners. QAR {price}, sizes S–L, delivery across Qatar. | فستان سهرة من الساتان بلون أزرق ليلي، بفتحة عنق مكشوفة الكتفين وصدر مشدود، لأعراس الدوحة وسهراتها. {السعر} ر.ق، المقاسات S–L، التوصيل إلى كلّ قطر. |
| Description | Satin with a low sheen, in the blue the sky turns over the Corniche a quarter of an hour after sunset. The Celeste sits off the shoulder on a straight neckline, is fitted through the bodice and falls to the floor without a train. Wear it to a reception at Katara or a wedding dinner in Lusail; the colour reads as near-black in photographs and keeps its blue in person. Also in Emerald Green and Bordeaux. | ساتان بلمعة خافتة، بلون السماء فوق الكورنيش بعد الغروب بربع ساعة. يرتاح سيليست على الكتفين بفتحة عنق مستقيمة، مشدودٌ عند الصدر، وينسدل إلى الأرض دون ذيل. ارتديه في حفل استقبال بكتارا أو عشاء عرس في لوسيل؛ يبدو اللون قريبًا من الأسود في الصور ويحتفظ بزرقته على الطبيعة. متوفّر أيضًا بالأخضر الزمرّدي والبوردو. |

Apply the same structure to Isabelle, Valentina, Aurora, Camille, Florence and Margot. Title pattern: "The {Name} Dress in {Colour} \| {defining cut or fabric} {category singular} \| LA EDEL" / «فستان {الاسم} باللون {اللون} \| {القصّة أو القماش} {الفئة} \| لا إيدل».

### C. Category pages

**C1 — H1 and intro (`categories.ts` `name` is also used in nav; add a separate `heading` field or set the H1 in the page)**

| Category | H1 EN | H1 AR |
|---|---|---|
| Evening Dresses | Evening Dresses in Doha | فساتين السهرة في الدوحة |
| Occasion Dresses | Occasion Dresses in Qatar | فساتين المناسبات في قطر |
| Everyday Elegance | Everyday Elegance: Midi and Day Dresses | أناقة كلّ يوم: فساتين ميدي ونهارية |

Intro paragraphs already carry the primary phrase, QAR and "delivery across Qatar"; keep them, with the Arabic fix for Everyday Elegance in F1.

**C2 — Logistics H2 block (once per category, below the grid)**

| | English | Arabic |
|---|---|---|
| H2 | Delivery across Qatar and exchanges | التوصيل داخل قطر والاستبدال |
| Body | Every dress is priced in QAR and delivered across Qatar in LA EDEL's signature packaging: `{1–2}` working days in Doha, `{2–3}` elsewhere. If the size is not right, exchange it within `{14}` days; the full conditions are on the Returns and Exchanges page, and the Size Guide gives every measurement in centimetres. | كلّ فستان مسعّر بالريال القطري ويصل إلى أيّ مكان في قطر في تغليف لا إيدل المميّز: خلال `{1–2}` يوم عمل في الدوحة و`{2–3}` أيام في بقية المناطق. وإن لم يناسبكِ المقاس، استبدليه خلال `{14}` يومًا؛ الشروط الكاملة في صفحة الاستبدال والإرجاع، ودليل المقاسات يعطيكِ كلّ القياسات بالسنتيمتر. |

Sub-intent H2s (two per category, each with two or three sentences of real copy): Evening — "By length: floor-length gowns and midi" / «حسب الطول: فساتين طويلة وميدي» and "For weddings, galas and formal dinners" / «للأعراس وحفلات الغالا والعشاء الرسمي»; Occasion — "Engagements, henna nights and graduations" / «للخطوبة وليالي الحنّاء وحفلات التخرّج» and "National Day in maroon and bordeaux" / «اليوم الوطني بالعنابي والبوردو»; Everyday — "For the office and the week" / «للدوام وأيام الأسبوع» and "Modest lengths and long sleeves" / «أطوال محتشمة وأكمام طويلة».

**C3 — Result count (`shop.results` / `shop.result`)**

EN: "1 dress", "{count} dresses" (unchanged). AR: 0 «لا توجد فساتين»، 1 «فستان واحد»، 2 «فستانان»، 3–10 «{count} فساتين»، 11+ «{count} فستانًا». Implement with `Intl.PluralRules("ar")` (categories zero/one/two/few/many).

### D. Product page

**D1 — "Size and fit" section**

| | English | Arabic |
|---|---|---|
| H2 | Size and fit | المقاس والقصّة |
| Body | Available in S, M and L. `{Fitted / relaxed}` through the bodice, length `{X}` cm from shoulder to hem on size M. Bust, waist and hip measurements for every size are in the Size Guide; between two sizes, choose the larger and message us. | متوفّر بالمقاسات S وM وL. `{مشدود / مريح}` عند الصدر، والطول `{X}` سم من الكتف إلى الحافة في المقاس M. قياسات الصدر والخصر والورك لكلّ مقاس في دليل المقاسات؛ وإن كنتِ بين مقاسين، اختاري الأكبر وراسلينا. |

Accordion H2s: Description / الوصف · Details and fabric / التفاصيل والقماش · Care / العناية · Delivery and returns / التوصيل والإرجاع · You May Also Love / قد يعجبكِ أيضًا.

### E. Alt text

**E1**

| Image | EN | AR |
|---|---|---|
| Hero frames (`dress-front`, `dress-profile`, `dress-back`, `dress-portrait`) | LA EDEL evening gown in Edel Green, front view / profile view / back view | فستان سهرة من لا إيدل باللون الأخضر، إطلالة أمامية / جانبية / خلفية |
| Home collection cards | Evening dresses by LA EDEL in Doha · Occasion dresses by LA EDEL · Everyday midi dresses by LA EDEL | فساتين سهرة من لا إيدل في الدوحة · فساتين مناسبات من لا إيدل · فساتين ميدي يومية من لا إيدل |
| Product front image | The {Name} Dress in {Colour}, front view | فستان {الاسم} باللون {اللون}، إطلالة أمامية |
| Brand-intro stamps, details reel, campaign split, ring thumbnails, gallery thumbnails, packaging aside | `alt=""` (decorative or duplicated) — already correct | — |

### F. Arabic copy corrections

**F1**

| Key | Current | ⟶ Proposed |
|---|---|---|
| `home.moments[3].title` | الغداء وكلّ يوم | البرنش وكلّ يوم |
| `categories[everyday].description.ar` | فساتين يومية أنيقة لدوام الدوحة وفطورها المتأخّر وسفرها: … | فساتين يومية أنيقة لأيام العمل في الدوحة، ولقاءات البرنش، والسفر: فساتين ميدي ونهارية من أنسجة تشبه الكتّان والكريب الناعم، بأطوال وأكمام محتشمة. الأسعار بالريال القطري، مع التوصيل إلى كلّ أنحاء قطر. |
| `categories[everyday].seo.description.ar` | … لدوام الدوحة وفطورها المتأخّر وسفرها. … | فساتين ميدي ونهارية من أنسجة تشبه الكتّان والكريب الناعم، لأيام العمل في الدوحة ولقاءات البرنش والسفر. أطوال وأكمام محتشمة، بالريال القطري. |
| `sizeGuide.hips` / `hipsHow` | الأرداف / حول أوسع جزء من الأرداف. | الورك / حول أوسع جزء من الورك. (matches «الورك» in the meta and the FAQ) |
| `shop.allSeoDescription` (EN and AR) | … kaftans and midi dresses … / … وقفاطين وفساتين ميدي … | … occasion dresses and midi dresses … / … فساتين سهرة ومناسبات وفساتين ميدي … (until Kaftans & Jalabiyas is active) |

### G. Title / meta length fixes

**G1**

| Page | Field | ⟶ Proposed |
|---|---|---|
| Contact | EN meta (166 → 150) | Reach LA EDEL in Doha by WhatsApp, email or the enquiry form for sizing advice, order questions and private appointments. Replies within one working day. |
| FAQ | AR title (60 → 47) | الأسئلة الشائعة: التوصيل والمقاسات في قطر \| لا إيدل |
| New Arrivals | AR meta (102 → 139) | أحدث فساتين لا إيدل فور وصولها إلى الدوحة: فساتين سهرة ومناسبات وقطع يومية، بكميات محدودة من كلّ مقاس، بالريال القطري ومع التوصيل إلى كلّ قطر. |
| Size Guide | EN / AR title (brand once) | Size Guide \| Dress Sizes in Centimetres \| LA EDEL · دليل المقاسات \| مقاسات الفساتين بالسنتيمتر \| لا إيدل |
| Contact | EN / AR title (brand once) | Contact Us \| Doha, Qatar \| LA EDEL · تواصلي معنا \| الدوحة، قطر \| لا إيدل |

## Pre-launch checklist (this site)

Content and business facts

- [ ] Replace every `[To be confirmed…]` / «[يُحدَّد…]» block in Shipping, Returns, Privacy and Terms (both languages) and set `policy.approved = true` so `draftNotice` disappears.
- [ ] Rewrite the seven FAQ answers with the approved facts (Copy A1) and add "Do you alter hems?".
- [ ] Replace all 12 product descriptions and add per-product `seo.description` (strategy §5.2 + Copy B1 pattern); confirm fabric, length in cm and care per product.
- [ ] Replace sample imagery, remove "(sample imagery)" / «(صورة تجريبية)» from alt text, remove `sampleNote`, `sampleBadge`, `demoNotice`.
- [ ] Enter real prices (QAR 100 placeholder on all products), stock per colourway/size, `business.email`, `business.whatsapp`, `business.addressLine`, social handles in admin Settings.
- [ ] Decide the delivery grid (areas, fees, cut-off, working days) and COD/card/wallet; these feed FAQ, Shipping, home services, product accordion and `shippingDetails`.
- [ ] Build `/eid-edit` and `/wedding-guest` (strategy §2.7–2.8) before mid-January 2027; optional National Day story for 18 December.

Technical

- [ ] Fix the home H1 whitespace (H3).
- [ ] `sitemap.ts`: drop noindex URLs, add `x-default`, real `lastmod` (H4).
- [ ] `jsonld.ts`: absolute-safe image URLs, `inLanguage`, `shippingDetails`, `hasMerchantReturnPolicy`, per-colourway offers or `ProductGroup`, full breadcrumb, breadcrumbs on category pages, `WebSite` node, `telephone`/`sameAs` on Organization (H5, M10).
- [ ] Gate `FAQPage` JSON-LD behind `ALLOW_INDEXING` (H1).
- [ ] `noindex, follow` on filtered/sorted/paged/search views; search view gets its own title (M3).
- [ ] 404s inside the locale layout (`dynamicParams = false`), own title, no inherited canonical/hreflang (M4).
- [ ] Root redirect 308 with `Vary`, unknown first segments → 404 (M5).
- [ ] Category H1s with place, logistics H2, count-label plural rules, real H2s on product and FAQ pages (M1, M2, M11).
- [ ] Preload Amiri on Arabic pages, drop `priority` from below-fold home images, AVIF hero sources, trim the client dictionary (M6).
- [ ] OG images 1200×630 per product/category, `og:image:alt` = page title, `og:type: product` (M7).
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the final https domain in production; confirm every canonical, hreflang, sitemap and JSON-LD URL uses it (currently all `http://localhost:3000`).
- [ ] Keep `/size-guide` `noindex` until the chart holds real garment measurements; keep Bag, Checkout, Account, Wishlist, Order Tracking `noindex`.

Verification on staging (still noindex)

- [ ] `curl -I` on `/`, `/en`, `/ar`, `/en/`, `/fr`, `/en/products/unknown`: expect 308 → `/en`, 200, 200, 308, 404, 404.
- [ ] Crawl both locales: every page lists itself + the other locale + `x-default`, all three return 200 and are self-canonical; no 404 carries a canonical.
- [ ] Rich Results Test with `NEXT_PUBLIC_ALLOW_INDEXING=true` on a staging host: 3 products (one with multiple colourways), 1 category, `/faq`, in both languages — zero errors, no "sample"/"to be confirmed" strings in any JSON-LD.
- [ ] Lighthouse mobile on `/ar`, `/ar/evening-dresses`, `/ar/products/elodie-dress` (Arabic pages are the heavier ones): LCP < 2.5 s, CLS < 0.1, no font swap visible on the H1.
- [ ] Search Console (domain property), Bing Webmaster, Google Business Profile ("Women's clothing store", both language names), Merchant Center (QA, QAR) created and verified; nothing submitted until the flag is on.

Launch day

- [ ] Set `NEXT_PUBLIC_ALLOW_INDEXING=true` in production only; redeploy; confirm `robots.txt` allows `/` and lists the sitemap; confirm a product page shows `index, follow` and a `Product` JSON-LD block.
- [ ] Submit `sitemap.xml`; request indexing for `/en`, `/ar`, the three categories, both edits and `/faq` in both languages.
- [ ] Watch the Page Indexing report for "Alternate page with proper canonical tag" counts matching the number of translated pages, and the Merchant listings report for shipping/returns warnings.
