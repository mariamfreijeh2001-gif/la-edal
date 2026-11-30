# LA EDEL — SEO & Content Strategy (English / Arabic, Qatar launch)

Prepared 30 November 2026 for the LA EDEL storefront (Next.js, `/en` and `/ar` routes). Indexing is intentionally off until launch is approved (`NEXT_PUBLIC_ALLOW_INDEXING`), so everything here is prepared in advance and switched on in one controlled step.

How this document was built: web research on 29–30 November 2026 (search-result snippets of live Qatar storefronts and Google documentation; direct page fetches of retailer and Google sites were blocked by the session network, so title/URL patterns come from search-engine listings rather than page source) plus a read of the repo's own SEO code (`src/lib/seo/metadata.ts`, `src/lib/seo/jsonld.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/data/categories.ts`, `src/lib/data/products.ts`). Where a claim is vendor opinion rather than measured data, it is marked as such. Sizes are S/M/L placeholders and prices are placeholders until real data arrives (see `src/lib/types.ts`), so nothing below should be published with sample inventory.

Contents

1. Search behaviour findings (with sources)
2. Keyword map and page titles / meta descriptions (EN + AR)
3. Heading hierarchy and internal linking
4. Launch indexing checklist
5. Content tone rules and five rewritten product descriptions (EN + AR)
6. Source list

---

## 1. Search behaviour findings

### 1.1 The Qatar context in numbers

| Finding | Why it matters for LA EDEL | Source |
|---|---|---|
| Qatar had about 3.05 million internet users and 4.82 million mobile connections in January 2025. | A small, dense, overwhelmingly mobile and urban market; search volumes are modest and long-tail phrasing counts. | [DataReportal, Digital 2025: Qatar](https://datareportal.com/reports/digital-2025-qatar) |
| Google holds roughly 90%+ of Qatar search share (vendor figure 91.4% as of 2021; Statcounter lists only small shares for Bing, Yandex, Yahoo and DuckDuckGo). | Optimise for Google first; Bing is a courtesy. | [Istizada Qatar SEO](https://istizada.com/?p=2214), [Statcounter Qatar](https://gs.statcounter.com/search-engine-market-share/desktop-mobile-tablet/qatar) |
| More than 8 in 10 people in Qatar bought something online in the previous six months, yet nearly half say in-store shopping cannot be replaced and only about 1 in 3 expect to move fully online. | The site must earn trust that a boutique visit would otherwise give: fabric close-ups, measurements in cm, easy exchange, a human contact (WhatsApp). | [Ipsos, Spotlight Qatar: online shopping behaviour](https://www.ipsos.com/en-qa/spotlightqatar-online-shopping-behaviour-attitudes) |
| Qatar's abaya and occasion-wear trade runs largely through Instagram; sellers report most sales come from their Instagram stores, buyers want home delivery and short videos of the exact piece. | Instagram is the discovery layer; the website is the trusted destination it sends people to. Product pages need the same photography and a video slot. | [The Peninsula, Qatar's abaya fashion industry thrives online](https://thepeninsulaqatar.com/article/04/01/2021/Qatar%E2%80%99s-abaya-fashion-industry-thrives-online), [The Peninsula, 2024, shift to online fashion shopping in Qatar](https://thepeninsulaqatar.com/article/09/05/2024/navigating-the-shift-to-online-fashion-shopping-in-qatar) |
| Social media significantly shapes purchase decisions in Qatar, though online sales lag the country's very high social participation. | Expect branded and "boutique name + Instagram" searches; make the brand name easy to find in both scripts (LA EDEL / لا إيدل). | [Qatar University study on social media and purchase decisions](https://qspace.qu.edu.qa:8443/handle/10576/51149) |
| 50% of MENA customers are open to buying fashion online during Ramadan, but prefer to check size and feel the product first. | Size guide, fabric descriptions and returns copy are ranking assets, not footnotes. | [Redseer, MENA gearing up for Ramadan: fashion insights](https://redseer.com/articles/mena-gearing-up-for-ramadan-fashion-insights/) |

### 1.2 Language: both, not either

- Qatar's online audience is bilingual. The only measured split found is old (2011: 29% accessed the internet in Arabic while Arabic was the first language of 42%), so treat language share as unknown and serve both equally. [Gulf News, Qatar Digital Media Report 2011](https://gulfnews.com/amp/story/technology%2Fe-mail-downloads-top-qatar-internet-usage-1.847779)
- Arabic keyword research cannot be a translation of the English list; Arabic shoppers phrase product searches differently, tool volumes for Arabic are less reliable than for English, and practitioners check the live SERP instead. [Argos Multilingual, Arabic SEO](https://www.argosmultilingual.com/blog/arabic-seo), [Istizada, Arabic SEO](https://istizada.com/?p=11690)
- Formal queries lean Modern Standard Arabic; product-discovery and lifestyle queries mix in Gulf dialect. Optimise titles and headings in MSA, and let body copy and FAQs absorb Gulf phrasing (ناعم، كشخة، فخم، ملكة). [Salla, The GCC SEO blueprint](https://salla.com/blog/marketing-in-tech/search-engines/the-gcc-seo-blueprint-how-to-rank-in-arabic-and-english/), [Ranktracker, SEO in Arabic](https://ranktracker.com/blog/a-complete-guide-for-doing-seo-in-arabic)
- Spelling variants matter in Arabic search. Cover them in body copy and FAQ, not in titles: سهرة / سهره, أونلاين / اونلاين, الدوحة / الدوحه, أعراس / اعراس, هاء vs تاء مربوطة at word ends, and hamza-less forms (اناقة / أناقة). Google normalises some of these but not all. [Dotit, common Arabic SEO mistakes](https://dotit.org/common-arabic-seo-mistakes-how-to-fix-them/)
- English queries in Qatar routinely carry a place word ("Qatar", "Doha") and a channel word ("online", "boutique", "delivery"); Arabic queries carry the place word less often and the occasion word more often (عيد، عرس، خطوبة، تخرج).

### 1.3 Observed query patterns (English and Arabic)

These are phrasings that appear in live Qatar/GCC storefront category names, page titles and editorial headlines surfaced by the searches run for this document. They are query *patterns*; volumes should be checked in Google Search Console once the site has impressions and in Google Trends (region: Qatar, category: Fashion & Style).

| Intent | English patterns | Arabic patterns | Who is ranking today |
|---|---|---|---|
| Evening / formal | evening dresses Doha, evening gowns Qatar, long evening dress Qatar, formal dresses Doha, party dresses Qatar, black tie dress Doha | فساتين سهرة الدوحة، فساتين سهرة قطر، فساتين سهرة طويلة، فساتين سهرة فخمة، فستان سهرة ناعم، فساتين سهرات، فساتين السهرة للمحجبات | Galeries Lafayette Qatar (Zeena Zaki PDPs), Namshi `/qatar-en/`, Zara `/qa/en/woman-dresses-party`, Farfetch `/qa/`, The Outnet `/ar-qa/` (فساتين السهرات), Ounass.qa designer pages, Maison Harleen blog |
| Occasion / celebration | occasion dresses Qatar, cocktail dresses Doha, engagement dress Qatar, graduation dress Doha, henna night guest dress | فساتين مناسبات قطر، فساتين خطوبة، فساتين تخرج، فساتين كوكتيل، فساتين ناعمة للمناسبات، فستان ملكة الحفل، فساتين حنّاء للمدعوات | Namshi (section "المناسبات الرسمية"), The Outnet (فساتين المناسبات), Aza Fashions blog |
| Wedding guest | wedding guest dress Qatar, wedding guest dresses Doha, what to wear to a Qatari wedding, mother of the bride dress Qatar, bridesmaid dresses Doha | فساتين للمدعوات في الأعراس، فساتين أعراس للمدعوات، فستان لحضور عرس، فساتين صديقات العروس، فساتين أم العروس، فساتين سهرة للأعراس | Zara `/qa/en/woman-dresses-wedding-guest`, Mango `/qa/en/.../wedding-guest`, Namshi `/qatar-en/women/w-wedding/` (27,000+ results), The Outnet edits "تشكيلة فساتين أعراس", "تشكيلة فساتين أُم العروس", "فساتين صديقات العروس" |
| Eid / Ramadan | Eid dresses Qatar, Eid outfit Doha, Eid al Fitr dress, Eid al Adha outfits, Ramadan dresses Qatar, Ramadan collection 2027, iftar outfit | فساتين العيد، فستان عيد، فساتين عيد الفطر، فساتين عيد الأضحى، إطلالة العيد، فساتين رمضان، تشكيلة رمضان 2027، فستان للإفطار | Aza Fashions blog tags "eid in qatar", "eid 2026"; Namshi `/qatar-ar/`; noon `/qatar-ar/.../ramadan-abayas-kaftans-jalabiyas`; Sayidaty, Khaleej Times, The National editorial |
| Kaftans / jalabiyas | kaftan Qatar, jalabiya Doha, Ramadan jalabiya 2027, velvet jalabiya, embroidered kaftan Qatar | جلابيات رمضان، جلابيات العيد، قفطان قطر، جلابية مخمل مطرزة، جلابيات ناعمة، جلابيات فخمة | noon Qatar category page, Namshi "جلابيات" category, Sayidaty and Annahar trend pieces |
| Everyday / modest | midi dresses Qatar, elegant day dresses Doha, modest dresses Qatar, linen dresses Doha, long sleeve dresses Qatar, office dresses Doha | فساتين ميدي، فساتين يومية أنيقة، فساتين محتشمة، فساتين كاجوال راقية، فساتين طويلة بأكمام، فساتين صيفية ناعمة | Namshi, Zara, Mango, Centrepoint Qatar |
| Boutique / brand / channel | online boutique Qatar, luxury dresses Qatar online, designer dresses Doha, dress boutique Doha, Qatari designers dresses, Instagram boutique Qatar | بوتيك فساتين قطر، بوتيك اونلاين قطر، متجر فساتين الدوحة، فساتين فاخرة قطر، محلات فساتين سهرة في الدوحة، مصممات قطريات | Qatar Living and Marhaba guides, Harper's Bazaar Arabia (The Trove), Arabia Weddings (Farasha, Bianca Nera, Style de Vie), Qatar Living designer list (Afraa, 1309, WADHA, NOWAYER) |
| National Day | Qatar National Day outfit, maroon dress Qatar, maroon and white dress, National Day 18 December outfits | فستان اليوم الوطني، فساتين عنابي، فستان عنابي وأبيض، إطلالة اليوم الوطني قطر | Qatar Living, The Peninsula, Gulf Times (no fashion retailer owns this query) |
| Trust / logistics | dress delivery Qatar, same day delivery dresses Doha, cash on delivery dresses Qatar, QAR dresses, dress returns Qatar | توصيل فساتين قطر، توصيل داخل الدوحة، الدفع عند الاستلام، استبدال وإرجاع الفساتين | Namshi and noon copy explicitly mentions "fast delivery across Qatar, including Doha", 90-minute delivery, COD, free returns |

Observations worth acting on:

- Nobody local owns "wedding guest dress Qatar" or "فساتين للمدعوات" with an edited, branded page; the winners are the mass-market category pages of Zara, Mango and Namshi. A curated edit with real styling guidance (what Qatari weddings expect: separate women's hall, floor-length, covered shoulders optional, arrive late and dressed up) can rank and convert against those.
- Arabic occasion vocabulary is richer than the English: "فستان ملكة" (queen-of-the-party dress), "فساتين أم العروس", "فساتين صديقات العروس", "فساتين حنّاء". Use these as H2s and FAQ questions inside edits; they rarely appear as English pages at all.
- The Eid query cluster is seasonal but predictable; The Outnet and noon keep permanent seasonal category URLs that accrue authority year to year. Do the same: one permanent `/eid-edit` URL, refreshed each year, never a dated slug.
- Delivery language ("توصيل داخل قطر", "across Qatar, including Doha") is written into competitor category copy for a reason; local searchers want the logistics answered on the category page.

### 1.4 Competitors: who they are and how they build titles, metas and Arabic URLs

| Competitor | URL and language structure | Title / meta pattern (as listed by search engines) | Notes |
|---|---|---|---|
| Namshi (namshi.com) | One domain, country-language folders: `/qatar-en/women-clothing-dresses/`, `/qatar-ar/women-clothing-dresses/`. English slugs shared across both languages. | EN brand pages: "Adrianna Papell Dresses in Qatar"; AR category: "فساتين قطر". Category pages carry long SEO paragraphs: dress types (maxi, midi, mini, A-line), occasions ("فساتين سهرة وفساتين أنيقة لحفلات الزفاف والمناسبات الكبرى"), and logistics ("توصيل سريع في جميع أنحاء قطر، بما في ذلك الدوحة", COD, free returns). | The model to beat on category copy; not on tone. |
| The Outnet (theoutnet.com) | Locale folders `/ar-qa/`, `/ar-sa/`, `/en-qa/`. Arabic pages use fully Arabic (percent-encoded) slugs: `/ar-qa/shop/الملابس/الفساتين/فساتين-صديقات-العروس`, product slugs are full Arabic descriptions. | Arabic category names double as titles: "فساتين السهرات", "تشكيلة فساتين أعراس", "تشكيلة فساتين أُم العروس". Search engines show "تسجيل الدخول" as the title for many pages, which is a template bug worth not copying. | Shows Arabic slugs are viable, but the broken titles show the cost of complexity. |
| Ounass (ounass.qa) | Country domains: ounass.qa, ounass.ae, kuwait.ounass.com, en-saudi.ounass.com. Faceted English paths: `/women/designers/jovani/clothing/dresses/evening`, edits at `/women/edits/sunset-palette/...`. QAR pricing. | Designer-first pages ("<Designer> evening dresses") rather than one generic evening page; strong "Read & Shop" editorial. | The luxury reference for the Gulf; the design and editorial bar, not the SEO bar. |
| Zara / Mango Qatar | `/qa/en/` and `/qa/ar/` with identical slugs (`woman-dresses-wedding-guest-l2178.html`); Mango `shop.mango.com/qa/en/c/women/dresses-and-jumpsuits/wedding-guest`. | Occasion-named categories ("wedding guest", "party") with short intro copy defining the occasion. | They own the occasion head terms through sheer authority. |
| Galeries Lafayette Qatar | Product-title URLs `/123647251-zeena-zaki-women-purple-evening-dress.html`; English only in results. | Title = designer + colour + "evening dress"; free express delivery above QAR 750 shown in snippet. | Ranks on long-tail designer + colour queries. |
| Farfetch | `/qa/shopping/women/evening-dresses-1/items.aspx` | Generic. | Global authority only. |
| noon Qatar | `/qatar-ar/fashion/women-31229/ramadan-abayas-kaftans-jalabiyas-FA_03/` | Permanent seasonal category ("Ramadan abayas, kaftans, jalabiyas") with "50% off" snippet text. | Confirms the permanent-seasonal-URL tactic. |
| Elie Saab (eliesaab.com) | Shopify-style `/collections/ready-to-wear-dresses`; no Arabic version surfaced in results; sells in the Gulf through Namshi KSA and resale. | Collection-named titles ("ELIE SAAB RESORT 25 SHOP READY TO WEAR DRESSES"), USD pricing, "worldwide complimentary shipping". | Tone reference for restraint; not an SEO competitor in Qatar. |
| FAD (Dubai) | Could not be verified: no results surfaced for fad-dubai.com and the site could not be fetched from this session. | — | Treat as unverified; check manually. |
| Local Doha boutiques and designers | The Trove (thetrove.online; multibrand, Mall of Qatar), Maison Harleen (blog ranks for "evening dresses Qatar"), Farasha, Bianca Nera, Style de Vie, Afraa Boutique, 1309, WADHA, NOWAYER, Anatomi (on Ounass), Pronovias Doha store page. Most are Instagram-first with thin or English-only sites. | Blog/guide titles like "Elegant Evening Dresses for Women in Qatar: Luxury Styles for Special Occasions". | The realistic competitive set for local long-tail; a bilingual site with proper metadata is already a differentiator. |

Sources for this table: [Namshi AR dresses](https://www.namshi.com/qatar-ar/women-clothing-dresses/), [Namshi wedding edit](https://www.namshi.com/qatar-en/women/w-wedding/), [Namshi Adrianna Papell Qatar](https://www.namshi.com/qatar-en/adrianna_papell/), [The Outnet ar-qa bridesmaids](https://www.theoutnet.com/ar-qa/shop/%D8%A7%D9%84%D9%85%D9%84%D8%A7%D8%A8%D8%B3/%D8%A7%D9%84%D9%81%D8%B3%D8%A7%D8%AA%D9%8A%D9%86/%D9%81%D8%B3%D8%A7%D8%AA%D9%8A%D9%86-%D8%B5%D8%AF%D9%8A%D9%82%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D8%B1%D9%88%D8%B3), [Ounass Qatar Jovani evening](https://www.ounass.qa/women/designers/jovani/clothing/dresses/evening), [Ounass edits](https://www.ounass.qa/women/edits/sunset-palette/clothing/dresses/sleeveless), [Zara Qatar wedding guest](https://www.zara.com/qa/en/woman-dresses-wedding-guest-l2178.html), [Zara Qatar Arabic](https://www.zara.com/qa/ar/woman-dresses-christmas-l7116.html), [Mango Qatar wedding guest](https://shop.mango.com/qa/en/c/women/dresses-and-jumpsuits/wedding-guest/d66b6a79), [Galeries Lafayette Qatar](https://www.galerieslafayette.qa/123647251-zeena-zaki-women-purple-evening-dress.html), [Farfetch Qatar](https://www.farfetch.com/qa/shopping/women/evening-dresses-1/items.aspx), [noon Qatar Ramadan category](https://www.noon.com/qatar-ar/fashion/women-31229/ramadan-abayas-kaftans-jalabiyas-FA_03/), [Elie Saab RTW dresses](https://eliesaab.com/collections/ready-to-wear-dresses), [Elie Saab FAQ](https://eliesaab.com/pages/faq), [Namshi KSA Elie Saab](https://www.namshi.com/saudi-en/elie_saab/), [Harper's Bazaar Arabia on The Trove](https://www.harpersbazaararabia.com/?p=213562), [Maison Harleen blog](https://maisonharleen.com/blogs/news/elegant-evening-dresses-for-women-in-qatar-luxury-styles-for-special-occasions), [Marhaba wedding dresses guide](https://marhaba.qa/wedding-dresses/), [Arabia Weddings Qatar shops](https://www.arabiaweddings.com/tips/top-wedding-dress-shops-qatar), [Qatar Living Qatari designers](https://www.qatarliving.com/en/article/qatari-designers-fashion-brands-you-wish-you-knew-sooner), [Pronovias Doha](https://www.pronovias.com/int_en/stores/doha).

Decision on Arabic URLs: keep English slugs shared across `/en` and `/ar` (the Namshi, Zara and Ounass pattern). Google's own community guidance leans towards URLs in the content's language, but it also notes the ranking effect is small; percent-encoded Arabic URLs are ugly when pasted into WhatsApp and Instagram bios, which is how Doha customers share links, and The Outnet's broken Arabic titles show the maintenance cost. Put the Arabic in the title, H1, meta, breadcrumb, alt text and body instead. [Google Search Central community thread](https://support.google.com/webmasters/thread/16814686/effect-of-non-english-urls-on-seo-and-ranking?hl=en), [Yoast on Arabic slugs](https://yoast.com/ask-yoast-slug-for-arabic-urls/), [Kalagrafix on bilingual URL structure](https://kalagrafix.com/?p=20601)

### 1.5 Seasonal peaks and what the data says

| Moment | Expected dates | Search / sales evidence | Content to have live |
|---|---|---|---|
| Ramadan 1448 | From about 8 February 2027 (subject to moon sighting) | GCC e-commerce rises 30–50% in Ramadan (DHL estimate); fashion is a leading category; velvet, sequins, layered silhouettes and embroidered velvet jalabiyas led 2026 editorial. | Kaftans & Jalabiyas category refreshed; "Ramadan evenings" edit; iftar/suhoor dressing FAQ. Launch 4–6 weeks before. |
| Eid al-Fitr | About 9–10 March 2027 | "Eid dress" searches rose 170% in the preparation phase (Google, 2022); luxury apparel search interest +21% UAE / +45% KSA at peak moments (Google x Visa); fashion was 17.8% of UAE Eid online orders in 2025; the biggest surge is in the days just before Eid. | `/eid-edit` live by mid-February with Eid al-Fitr copy; delivery cut-off dates stated on page. |
| Wedding season | October–April, strictest peak February–April (pre-Ramadan rush), weddings rare during Ramadan | Planners describe the cooler months as the busiest; book 9–12 months ahead. | Wedding Guest edit live by late September; refresh in January. |
| Eid al-Adha | About 16–17 May 2027 (Qatar holiday listed 17–19 May) | Same Eid pattern, smaller than al-Fitr; coincides with graduation week and summer-travel wardrobe. | Swap `/eid-edit` copy to Eid al-Adha by late April. |
| Graduation | Early-to-mid May (QF Convocation 6 May 2025; HBKU 12 May 2024; QU May 2026) | Family lunches and dinners rather than the ceremony drive dress demand. | "Graduation and celebration lunches" section in Occasion Dresses, live by mid-April. |
| Summer lull / travel | June–September | Events move indoors; expats travel. | Everyday Elegance travel edit; linen and midi content. |
| Qatar National Day | 18 December (a Friday in 2026) | Steady demand for maroon-and-white garments; flag-hued gowns and abayas with pearl belts are a recurring trend. | "Maroon edit" within Occasion Dresses, live by 20 November. |
| Gifting peaks | Mother's Day (21 March in the Arab world), end-of-year | Gift demand rises 150% around Eid (vendor figure). | Gift-card / "gift a dress" FAQ answer; no separate page needed at launch. |

Sources: [Wego, Ramadan 2027](https://blog.wego.com/ramadan-2027/), [Qatar Living, Ramadan 2027 in Qatar](https://www.qatarliving.com/en/article/ramadan-preparation-expats-qatar), [Khaleej Times, likely 2027 dates](https://www.khaleejtimes.com/uae/ramadan-eid-al-fitr-eid-al-adha-2027-likely-dates), [Expatica, Qatar public holidays](https://expatica.com/qa/lifestyle/holidays/qatar-public-holidays-74585), [Think with Google, Ramadan seasonal calendar](https://thinkwithgoogle.com/intl/en-145/consumer-insights/consumer-trends/ramadan-celebration-2022-seasonal-calendar), [Google x Visa commerce insights](https://www.thinkwithgoogle.com/intl/en-emea/consumer-insights/consumer-trends/google-visa-research-commerce-insights-in-uae-and-saudi), [Gulf News, Eid al-Fitr shopping 2025](https://gulfnews.com/business/retail/eid-al-fitr-shopping-spree-what-uae-residents-are-buying-and-big-trends-shaping-2025-1.500077043), [SAMENA / Flowwow Eid data](https://www.samenacouncil.org/samena_daily_news?news=105153), [DHL, Ramadan e-commerce](https://www.dhl.com/discover/en-ae/e-commerce-advice/e-commerce-trends/ramadan--a-season-of-opportunity-within-e-commerce), [Ipsos x ArabyAds Ramadan 2026 report](https://www.ipsos.com/sites/default/files/ct/news/documents/2026-02/2026-Ramadan-Consumption-Shifts-Report-by-ArabyAds-and-Ipsos_1.pdf), [Khaleej Times, Ramadan and Eid trends](https://www.khaleejtimes.com/lifestyle/ramadan-eid-fashion-trends-uae-designers), [Sayidaty, Ramadan jalabiyas 2026](https://www.sayidaty.net/node/1830468), [Sayidaty, Eid al-Fitr 2026 colours](https://www.sayidaty.net/node/1830968), [Annahar, velvet jalabiya trend](https://www.annahar.com/lifestyle/fashion/279649), [The National, Ramadan 2026 capsules](https://www.thenationalnews.com/lifestyle/fashion-beauty/2026/01/25/ramadan-collections-2026-louis-vuitton-celine-burberry), [Arabia Weddings, planning a Doha wedding](https://www.arabiaweddings.com/tips/tips-planning-perfect-wedding-doha), [Wezoree Qatar planners FAQ](https://wezoree.com/vendors/qatar-area/planners/), [Marhaba, QF Convocation 2026](https://marhaba.qa/qatar-foundation-honours-1100-graduates-at-convocation-2026/), [QNA, QF 2025 graduation](https://qna.org.qa/en/News-Area/News/2025-5/6/her-highness-attends-qfs-2025-graduation-ceremony), [HBKU Class of 2024](https://www.hbku.edu.qa/en/news/class-of-2024-graduation-ceremony), [GCO, QU graduation 2026](https://www.gco.gov.qa/en/media-centre/top-news/his-highness-the-amir-patronises-qu-graduation-ceremony-2026/), [Qatar Living, National Day 2026](https://www.qatarliving.com/en/article/qatar-national-day-events), [The Peninsula, fashion takes Qatar flag hues](https://thepeninsulaqatar.com/article/13/12/2016/Fashion-takes-Qatar-Flag-hues), [Gulf Times, National Day items in demand](https://www.gulf-times.com/story/680654/National-Day-items-in-great-demand).

---

## 2. Keyword map, titles and meta descriptions

Rules applied throughout:

- One primary phrase per page, placed in the title (front-loaded), H1, first 100 words, meta description and image alt text. Secondary phrases go in H2s and body copy, never stuffed into the title.
- Titles are kept to roughly 55–60 Latin characters; Arabic titles run shorter in characters but wider in pixels, so they are kept to about 45–50 characters. Brand suffix " | LA EDEL" / " | لا إيدل" is appended by `pageMetadata` (`titleSuffix`); the strings below are the full title including the suffix so the final rendered value is visible.
- Meta descriptions: 140–155 characters, one concrete fact (price currency, delivery scope, fabric, occasion), one soft invitation. No exclamation marks, no "discover our amazing collection".
- Local signals: "Doha" and "Qatar" appear naturally in Home, category and FAQ copy; "QAR" appears in product and FAQ copy; "delivery across Qatar" appears once per category page and in the FAQ. Do not put "Qatar" in every title; two place words per page across title + meta is enough.
- Arabic is written in Modern Standard Arabic with feminine address (تسوّقي، اختاري، ارتديه) and light Gulf warmth in body copy, never in titles.
- The Arabic brand rendering is لا إيدل everywhere (it is already the dictionary's `arabicName`).

### 2.1 Home — `/en`, `/ar`

Intent: navigational / brand, plus the broad commercial head term.

| | English | Arabic |
|---|---|---|
| Primary | luxury women's dresses Qatar | فساتين فاخرة للمرأة في قطر |
| Secondary | evening dresses Doha, occasion dresses Qatar, online boutique Qatar, LA EDEL | فساتين سهرة الدوحة، فساتين مناسبات قطر، بوتيك فساتين اونلاين قطر، لا إيدل |
| Title | LA EDEL \| Luxury Women's Dresses in Doha, Qatar | لا إيدل \| فساتين فاخرة للمرأة في الدوحة، قطر |
| Meta | A Doha house of evening gowns, occasion dresses and everyday elegance. Prices in QAR, delivery across Qatar, sizes guided in centimetres. | دار قطرية لفساتين السهرة والمناسبات والأناقة اليومية. الأسعار بالريال القطري، والتوصيل إلى كلّ أنحاء قطر، والمقاسات بالسنتيمتر. |

### 2.2 Shop All — `/en/shop`, `/ar/shop`

Intent: commercial, broad.

| | English | Arabic |
|---|---|---|
| Primary | women's dresses Qatar | فساتين نسائية في قطر |
| Secondary | shop dresses online Doha, designer dresses Qatar, long dresses Qatar, dresses QAR | تسوق فساتين اونلاين الدوحة، فساتين راقية قطر، فساتين طويلة، فساتين ناعمة |
| Title | Shop All Dresses \| Women's Dresses in Qatar \| LA EDEL | تسوّقي كلّ الفساتين \| فساتين نسائية في قطر \| لا إيدل |
| Meta | Every LA EDEL dress in one place: evening gowns, occasion dresses, kaftans and midi dresses. Filter by colour and size; delivered anywhere in Qatar. | كلّ فساتين لا إيدل في مكان واحد: فساتين سهرة ومناسبات وقفاطين وفساتين ميدي. صفّي حسب اللون والمقاس، مع التوصيل إلى أيّ مكان في قطر. |

### 2.3 Evening Dresses — `/en/evening-dresses`, `/ar/evening-dresses`

Intent: commercial, occasion = formal evening.

| | English | Arabic |
|---|---|---|
| Primary | evening dresses Doha | فساتين سهرة الدوحة |
| Secondary | evening gowns Qatar, long evening dresses, formal dresses Doha, black evening dress Qatar, emerald gown, gala dress Qatar | فساتين سهرة قطر، فساتين سهرة طويلة، فساتين سهرة فخمة، فستان سهرة أسود، فساتين سهرة ناعمة، فساتين سهرة للمحجبات |
| Title | Evening Dresses & Gowns in Doha \| LA EDEL | فساتين سهرة في الدوحة \| لا إيدل |
| Meta | Floor-length evening dresses and gowns in crepe, satin and chiffon, cut for Doha's galas, weddings and dinners. Prices in QAR; delivery across Qatar. | فساتين سهرة طويلة من الكريب والساتان والشيفون، مصمّمة لأمسيات الدوحة وأعراسها وحفلاتها. الأسعار بالريال القطري والتوصيل إلى كلّ قطر. |

### 2.4 Occasion Dresses — `/en/occasion-dresses`, `/ar/occasion-dresses`

Intent: commercial, occasion = celebrations short of black tie.

| | English | Arabic |
|---|---|---|
| Primary | occasion dresses Qatar | فساتين مناسبات في قطر |
| Secondary | cocktail dresses Doha, engagement dress Qatar, graduation dress Doha, henna night guest dress, National Day maroon dress, baby shower dress Qatar | فساتين كوكتيل الدوحة، فساتين خطوبة، فساتين تخرج، فستان حنّاء للمدعوات، فستان اليوم الوطني عنابي، فساتين ناعمة للمناسبات |
| Title | Occasion Dresses for Weddings & Celebrations \| LA EDEL | فساتين مناسبات للأعراس والاحتفالات \| لا إيدل |
| Meta | Occasion dresses for engagements, henna nights, graduations and National Day in Doha. Midi and floor lengths, in satin, chiffon and crepe, priced in QAR. | فساتين مناسبات للخطوبة وليالي الحنّاء وحفلات التخرّج واليوم الوطني في الدوحة. أطوال ميدي وطويلة، من الساتان والشيفون والكريب، بالريال القطري. |

### 2.5 Everyday Elegance — `/en/everyday-elegance`, `/ar/everyday-elegance`

Intent: commercial, day-to-day; also captures modest and travel queries.

| | English | Arabic |
|---|---|---|
| Primary | elegant everyday dresses Qatar | فساتين يومية أنيقة في قطر |
| Secondary | midi dresses Doha, modest dresses Qatar, linen dresses Doha, long sleeve dresses Qatar, office dresses Doha, brunch dress Qatar | فساتين ميدي الدوحة، فساتين محتشمة، فساتين كتّان، فساتين بأكمام طويلة، فساتين للدوام، فساتين كاجوال راقية |
| Title | Everyday Elegance \| Midi & Day Dresses in Qatar \| LA EDEL | أناقة كلّ يوم \| فساتين ميدي ونهارية في قطر \| لا إيدل |
| Meta | Midi and day dresses in linen-look weaves and soft crepe for Doha's offices, brunches and travel. Modest lengths and sleeves, priced in QAR. | فساتين ميدي ونهارية من أنسجة تشبه الكتّان والكريب الناعم، لدوام الدوحة وفطورها المتأخّر وسفرها. أطوال وأكمام محتشمة، بالريال القطري. |

### 2.6 New Arrivals — `/en/new-arrivals`, `/ar/new-arrivals`

Intent: commercial + brand loyalty; captures "new" and year-stamped queries.

| | English | Arabic |
|---|---|---|
| Primary | new dresses Qatar | فساتين جديدة في قطر |
| Secondary | new arrivals dresses Doha, latest dress collection 2027, new season dresses Qatar | أحدث التصاميم، فساتين جديدة 2027، تشكيلة جديدة الدوحة، أحدث فساتين السهرة |
| Title | New Arrivals \| New Dresses This Season \| LA EDEL | أحدث التصاميم \| فساتين جديدة هذا الموسم \| لا إيدل |
| Meta | The newest LA EDEL dresses, added as they arrive in Doha: evening gowns, occasion dresses and everyday pieces, in limited runs of each size. | أحدث فساتين لا إيدل فور وصولها إلى الدوحة: فساتين سهرة ومناسبات وقطع يومية، بكميات محدودة من كلّ مقاس. |

Note: keep the year out of the title tag (it dates quickly and the page URL is permanent); put "2027" in the H2 or intro paragraph and update it each season.

### 2.7 The Eid Edit — proposed `/en/eid-edit`, `/ar/eid-edit`

Intent: seasonal commercial. One permanent URL; the copy switches between Eid al-Fitr and Eid al-Adha; outside the season it stays live with "next Eid" framing rather than being removed.

| | English | Arabic |
|---|---|---|
| Primary | Eid dresses Qatar | فساتين العيد في قطر |
| Secondary | Eid outfit Doha, Eid al-Fitr dresses 2027, Eid al-Adha outfit, Ramadan dresses Qatar, Eid jalabiya, modest Eid dress | فستان عيد، فساتين عيد الفطر 2027، فساتين عيد الأضحى، فساتين رمضان، جلابيات العيد، إطلالة العيد، فساتين العيد للمحجبات |
| Title | Eid Dresses in Qatar \| The Eid Edit \| LA EDEL | فساتين العيد في قطر \| تشكيلة العيد \| لا إيدل |
| Meta (Eid al-Fitr version) | Dresses, kaftans and jalabiyas for Eid al-Fitr 2027 in Doha: family mornings, visits and evening gatherings. Order by [date] for delivery before Eid. | فساتين وقفاطين وجلابيات لعيد الفطر 2027 في الدوحة: لصباح العائلة والزيارات وسهرات العيد. اطلبي قبل [التاريخ] ليصلك طلبك قبل العيد. |

Page sections (H2s): Eid morning, Eid visits, Eid evenings; "What to wear for Eid in Qatar" FAQ (EN) / "ماذا أرتدي في العيد؟" (AR); delivery cut-off.

### 2.8 The Wedding Guest Edit — proposed `/en/wedding-guest`, `/ar/wedding-guest`

Intent: occasion commercial with strong informational overlap (what to wear to a Qatari wedding).

| | English | Arabic |
|---|---|---|
| Primary | wedding guest dresses Qatar | فساتين للمدعوات في الأعراس |
| Secondary | what to wear to a wedding in Qatar, Qatari wedding dress code women, mother of the bride dress Doha, bridesmaid dresses Qatar, henna night dress, long sleeve wedding guest dress | فستان لحضور عرس، فساتين أعراس للمدعوات، فساتين صديقات العروس، فساتين أم العروس، فستان ملكة الحفل، فساتين سهرة للأعراس، فستان حنّاء |
| Title | Wedding Guest Dresses in Qatar \| LA EDEL | فساتين للمدعوات في الأعراس \| قطر \| لا إيدل |
| Meta | Floor-length and midi dresses for Qatari weddings, henna nights and receptions in Doha, with a short guide to what guests actually wear. Priced in QAR. | فساتين طويلة وميدي لأعراس قطر وليالي الحنّاء وحفلات الاستقبال في الدوحة، مع دليل قصير لما ترتديه المدعوّات فعلًا. الأسعار بالريال القطري. |

Page sections (H2s): For the bride's sister and family; For friends of the bride (فساتين صديقات العروس); For the mother of the bride (فساتين أم العروس); Henna night; What guests wear at a Qatari wedding (short editorial, both languages).

### 2.9 Size Guide — `/en/size-guide`, `/ar/size-guide`

Intent: informational, pre-purchase trust.

| | English | Arabic |
|---|---|---|
| Primary | LA EDEL size guide | دليل مقاسات لا إيدل |
| Secondary | dress size chart cm, S M L measurements dresses, how to measure bust waist hips, dress sizes Qatar | جدول مقاسات الفساتين بالسنتيمتر، مقاسات S M L، كيف أقيس الصدر والخصر والورك، مقاسات الفساتين في قطر |
| Title | Size Guide \| Find Your LA EDEL Size \| LA EDEL | دليل المقاسات \| اختاري مقاسك من لا إيدل \| لا إيدل |
| Meta | LA EDEL sizes in centimetres with bust, waist, hip and length for every dress, how to measure at home, and what to do if you sit between two sizes. | مقاسات لا إيدل بالسنتيمتر: الصدر والخصر والورك والطول لكلّ فستان، وكيف تقيسين في البيت، وماذا تفعلين إن كان مقاسك بين مقاسين. |

Until real measurements replace the S/M/L placeholders, keep this page `noindex` even after launch; a size guide without numbers hurts trust more than its absence.

### 2.10 Contact — `/en/contact`, `/ar/contact`

Intent: navigational / local.

| | English | Arabic |
|---|---|---|
| Primary | contact LA EDEL Doha | تواصلي مع لا إيدل الدوحة |
| Secondary | LA EDEL WhatsApp, LA EDEL Qatar phone, dress boutique Doha contact, appointment | واتساب لا إيدل، رقم لا إيدل قطر، موعد قياس، بوتيك فساتين الدوحة تواصل |
| Title | Contact LA EDEL \| Doha, Qatar \| LA EDEL | تواصلي مع لا إيدل \| الدوحة، قطر \| لا إيدل |
| Meta | Reach LA EDEL in Doha by WhatsApp, email or the enquiry form for sizing advice, order questions and private appointments. Replies within one working day. | تواصلي مع لا إيدل في الدوحة عبر واتساب أو البريد أو نموذج الاستفسار، للمساعدة في المقاسات والطلبات والمواعيد الخاصة. نردّ خلال يوم عمل واحد. |

### 2.11 Templates for pages not listed above

Kaftans & Jalabiyas (`/kaftans-jalabiyas`): "Kaftans & Jalabiyas for Ramadan and Eid in Qatar | LA EDEL" / "قفاطين وجلابيات لرمضان والعيد في قطر | لا إيدل". Primary: kaftan Qatar / جلابيات رمضان.

Bridal & Henna (`/bridal-henna`): "Bridal & Henna Night Dresses in Doha | LA EDEL" / "فساتين العروس وليلة الحنّاء في الدوحة | لا إيدل". Primary: henna night dress Doha / فساتين حنّاء.

FAQ (`/faq`): "Delivery, Returns & Sizing in Qatar — FAQ | LA EDEL" / "الأسئلة الشائعة: التوصيل والإرجاع والمقاسات في قطر | لا إيدل". Each question is an H2 written as the customer types it: "How long does delivery take in Doha?" / "كم يستغرق التوصيل داخل الدوحة؟"; "Do you offer cash on delivery?" / "هل يتوفّر الدفع عند الاستلام؟"; "Can I exchange a dress for another size?" / "هل يمكنني استبدال الفستان بمقاس آخر؟"; "Do you alter hems?" / "هل تقدّمون خدمة تقصير الطول؟".

Product pages (`/assets/products/{slug}`): title "The {Name} Dress in {Colour} | {Category singular} | LA EDEL" / "فستان {الاسم} باللون {اللون} | {الفئة} | لا إيدل". Meta: "{Fabric}, {neckline or defining cut}, {length}. {One-line occasion}. QAR {price}, sizes S–L, delivery across Qatar." / "{القماش}، {القصّة}، {الطول}. {المناسبة في جملة}. {السعر} ر.ق، المقاسات S–L، التوصيل إلى كلّ قطر." Colourway variants share one canonical URL (see section 4).

---

## 3. Heading hierarchy and internal linking

### 3.1 Heading rules per template

- Exactly one H1 per page, in the page language, carrying the primary phrase in natural form. Home H1 is the brand line, not a keyword string ("LA EDEL" with the tagline as a paragraph, since the title tag already carries the commercial phrase).
- Category H1 = category name + place where natural: "Evening Dresses in Doha" / "فساتين السهرة في الدوحة". H2s = sub-intents (by length, by occasion, by fabric), each followed by real copy, not just a product grid. One H2 is always the logistics block ("Delivery across Qatar and exchanges" / "التوصيل داخل قطر والاستبدال").
- Edit pages (Eid, Wedding Guest) H1 = the edit name; H2s = the occasion moments listed in section 2; the last H2 is a short FAQ with H3 questions.
- Product H1 = "The Élodie Dress" / "فستان إيلودي" (name only); the colour sits in a visible subtitle, not the H1, so colourways do not create competing H1s. H2s: Description, Details & fabric, Size & fit, Delivery & returns, "Complete the look" (related products), "You may also like".
- Size Guide, FAQ, Contact, policies: H1 = page name; H2 = each section/question. Never use headings for styling alone; use the heading components, not styled paragraphs.
- Arabic headings are written fresh, not translated word for word; they keep the same hierarchy as English so hreflang pairs stay equivalent.
- Image alt text: "{Name} dress in {colour}, {view}" / "فستان {الاسم} باللون {اللون}، {الزاوية}"; never the keyword list.

### 3.2 Internal linking plan

- Global navigation: the seven dress categories plus New Arrivals (already filtered by `kind === "dresses"` in the header), and both edits under a "Occasions" / "المناسبات" menu. Nav anchor text is the category name only.
- Breadcrumbs on every category, edit and product page (`breadcrumbJsonLd` already exists): Home › Category › Product; for edits, Home › Occasions › Eid Edit. Breadcrumb text in page language.
- Category → edit cross-links in the copy block: Evening Dresses links to the Wedding Guest edit ("for weddings, see…"); Occasion Dresses links to the Eid edit and to the maroon National Day section; Kaftans & Jalabiyas links to the Eid edit during Ramadan.
- Edit → category and product: each edit section links to its category and lists 4–8 products; the Wedding Guest edit links to the Size Guide ("most guests order their usual size; if between sizes…").
- Product → category (breadcrumb), → the edit(s) it belongs to (a small "Seen in: The Eid Edit" line), → Size Guide, → Shipping & Returns, → 3–4 related products in the same category and 2 in a different one (so link equity flows across categories, not only within).
- Footer: categories, both edits, Size Guide, FAQ, Shipping, Returns, Contact, About. Keep footer links to what a customer would use; no keyword link farms.
- Anchor text rules: descriptive and specific ("Evening dresses in Doha", "دليل المقاسات"), never "click here" / "اضغطي هنا"; avoid exact-match anchors repeated more than twice on a page.
- Language switcher links to the same path in the other locale (already the case through `alternates.languages`), so every page has a direct crawl path between its EN and AR versions.
- Editorial: a light "Journal" / "المجلة" (3–6 pieces a year: what to wear to a Qatari wedding, Eid dressing in Doha, National Day maroon, caring for crepe and chiffon in Doha humidity) that links down into edits and products. These capture the informational queries that category pages cannot and are where local-signal words (Katara, The Pearl, Msheireb, Souq Waqif, Lusail) belong.
- Orphan check before launch: every product must be reachable from at least one category grid and one edit or related-products block within three clicks of Home.

---

## 4. Launch indexing checklist

### 4.1 What the code already does (verified in the repo)

- `src/lib/seo/metadata.ts`: `robots` is `noindex, nofollow, nocache` unless `NEXT_PUBLIC_ALLOW_INDEXING === "true"`; canonical is the locale URL; `alternates.languages` emits `en`, `ar` and `x-default` (= `/en`) on every page, which satisfies Google's rule that each page lists every variant including itself; Open Graph locale `en_QA` / `ar_QA`.
- `src/app/robots.ts`: full `Disallow: /` while indexing is off; when on, blocks `/admin`, `/api`, checkout, bag, account, wishlist, order-confirmation and lists `sitemap.xml`.
- `src/app/sitemap.ts`: both locales for static paths, dress categories and products, with `alternates.languages` (`en`, `ar`) so sitemap hreflang is emitted as `xhtml:link`.
- `src/lib/seo/jsonld.ts`: `Organization` sitewide (Doha / QA address), `BreadcrumbList`, and `Product` + `Offer` (QAR) returned only when indexing is on so sample stock never leaks.
- `<html lang>` and `dir` are set per locale in `src/app/[locale]/layout.tsx`.

### 4.2 Pre-launch (still noindex)

1. Keep `NEXT_PUBLIC_ALLOW_INDEXING` unset in every environment until the business owner signs off real products, real prices, real sizes, delivery terms and the business address. Verify on the staging URL that `/robots.txt` returns `Disallow: /` and that a product page carries `noindex`.
2. Set `NEXT_PUBLIC_SITE_URL` to the final `https://` domain (no trailing slash) in production; every canonical, hreflang, sitemap and JSON-LD URL derives from it.
3. Decide the root redirect: `/` → `/en` (301) so that `x-default` and the root agree. If geo/Accept-Language detection is used, it must redirect only the bare root, never a localised URL, and must send Googlebot to `/en` consistently.
4. Add the two edit routes (`/eid-edit`, `/wedding-guest`) and any Journal pages to `staticPaths` in `sitemap.ts`, and replace `lastModified: new Date()` with real updated dates (per-product `updatedAt`, per-page deploy date); a sitemap where everything changes every crawl trains Google to ignore the field.
5. Add `x-default` to the sitemap `alternates.languages` to match the HTML (optional but keeps both signals identical).
6. Register Google Search Console (domain property) and Bing Webmaster Tools now; submit nothing yet. Create the Google Business Profile (Doha address or service-area business, category "Women's clothing store", both language names) and the Merchant Center account (country QA, currency QAR) so they are verified before the switch.
7. Run the hreflang checks on staging with a crawler: each pair must be reciprocal, each page must list itself, each hreflang URL must be a 200 and self-canonical, and no `noindex` page may be referenced as an alternate once indexing is on.
8. Confirm trailing-slash and case consistency (Next.js default: no trailing slash). All internal links must use the canonical form so no 308 chains exist.
9. Query-parameter policy: filter and sort parameters (`?color=`, `?size=`, `?sort=`, `?page=` beyond page 1) render with the clean-path canonical and `noindex,follow` when they produce thin or duplicate grids; colourway selection on a product page (`?color=midnight-blue`) canonicalises to `/assets/products/elodie-dress`. The internal search page (`/api/search` consumer) stays `noindex`.
10. Check that every page has unique title and meta in both languages (no fallback to the home strings), that Arabic pages render Arabic titles, and that OG images exist (`/assets/brand/og-default.jpg` fallback plus one per category and edit).
11. 404 page returns a real 404 status; out-of-stock products stay live with `availability: OutOfStock` rather than being deleted; discontinued products 301 to their category.
12. Core Web Vitals on a mid-range Android over 4G: LCP under 2.5 s on category and product pages (hero image preloaded, WebP already in use), CLS near zero with reserved image boxes, font loading with `display: swap`. Qatar is a mobile market.

### 4.3 Launch day (switching indexing on)

1. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` in production only; redeploy; confirm `robots.txt` now allows crawling and lists the sitemap; confirm a product page shows `index, follow` and JSON-LD `Product` appears.
2. Submit `sitemap.xml` in Search Console and Bing; request indexing for `/en`, `/ar`, the seven categories and both edits in both languages (about 20 URLs).
3. Validate three product pages, one category and one edit with the Rich Results Test and the Schema Markup Validator in each language.
4. Publish the Merchant Center feed (or schema-based automatic feed) so free product listings in Qatar pick up prices in QAR.
5. Announce on Instagram with a link to `/ar` for Arabic posts and `/en` for English posts; links in bio should go to the locale version matching the post language, not the root.

### 4.4 hreflang policy

- Use language-only codes `en` and `ar` with `x-default` → `/en` (current implementation). The store sells into a single country, so region-qualified codes add nothing for Google today; Google documents `x-default` as the language- and region-neutral fallback and states that hreflang annotations may cover only part of a site. If LA EDEL later opens separate storefronts for Saudi Arabia or the UAE, move to `en-QA`/`ar-QA` plus `en-SA`/`ar-SA` and so on at that time. The vendor claim that `ar-QA` is required to rank in Qatar is unsupported by Google documentation and is not adopted. [Google, localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions), [Google, how x-default can help you](https://developers.google.com/search/blog/2023/05/x-default), [Google, multilingual sitemaps](https://developers.google.com/search/blog/2012/05/multilingual-and-multinational-site), [Voxire Qatar playbook (vendor claim)](https://voxire.pages.dev/blog/qatar-ecommerce-seo-playbook-2026/)
- Every page lists all three (`en`, `ar`, `x-default`) in the HTML head and the sitemap; the two signals must never disagree.
- Local targeting comes from content and entities rather than from hreflang region codes: QAR prices in the visible page and in `Offer.priceCurrency`, "Doha"/"Qatar" in titles and copy where natural, `Organization.address` with `addressCountry: QA`, a +974 telephone, Google Business Profile, and Qatar-based backlinks (Qatar Living, Marhaba, ILoveQatar, Doha News, Qatar fashion press, Katara and Doha Festival City event pages).

### 4.5 Canonical rules

- Self-referencing canonical on every indexable page, pointing to the locale URL (`/en/...` or `/ar/...`), never cross-language.
- Products: one canonical per product regardless of colour or size selection; colourways are a `ProductGroup` of variants, not separate URLs, unless a colourway is merchandised as its own product with its own photography and copy.
- Categories: page 1 canonical is the clean path; paginated pages self-canonicalise with `rel="prev/next"` optional; filtered views canonicalise to page 1.
- Edits: self-canonical; an edit that shows the same products as a category is still unique because its copy and sections differ.
- UTM and tracking parameters are stripped by canonical (already the case since canonical is built from `path`).

### 4.6 Structured data policy

- Sitewide: `Organization` (already), and add `WebSite` with `inLanguage` per locale. Add `sameAs` with Instagram, TikTok and Snapchat once the handles are final (the code already supports this via settings).
- Category and edit pages: `BreadcrumbList` (already) and `ItemList` of the products shown (optional, helps product discovery).
- Product pages: `Product` with `name`, `description`, `image`, `sku`, `brand`, `color`, `material` (once fabric is confirmed), `size`, and `offers` (`priceCurrency: QAR`, `price`, `availability`, `itemCondition`, `url`). Add `shippingDetails` (`shippingDestination` QA, handling and transit times) and `hasMerchantReturnPolicy` (return window, `merchantReturnCountry` QA) so merchant listings show delivery and returns. Model colourways and sizes as `ProductGroup` → `Product` variants with `variesBy` (`color`, `size`) once real variants exist. Keep `productJsonLd` gated behind `ALLOW_INDEXING` and additionally behind a per-product "approved" flag so an unapproved product never emits commercial data. [Google, Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product), [Google, merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing), [Google Merchant Center product data specification](https://support.google.com/merchants/answer/7052112)
- Language: JSON-LD `name` and `description` must match the page language (the code already uses `product.name[locale]`); add `inLanguage: "en"` / `"ar"`.
- No `aggregateRating` or `review` until there are genuine, moderated customer reviews; no `FAQPage` markup outside the FAQ page (Google restricts FAQ rich results to a few site types, so treat it as hygiene, not a ranking lever); no `Event` or `Offer` markup for sales that are not real.
- Policy pages: `Organization` can carry `hasMerchantReturnPolicy` and `shippingDetails` at the organisation level so every product inherits them; keep them in one place to avoid contradictions.

### 4.7 Post-launch monitoring (first 90 days)

- Search Console: International targeting report no longer exists, so check the hreflang pairs through the Page Indexing report and a monthly crawl; watch for "Alternate page with proper canonical tag" counts matching the number of translated pages.
- Query report split by page language; expect Arabic impressions to arrive later than English because Arabic pages compete with Namshi and noon's authority; the edits and FAQ are where Arabic long-tail will show first.
- Merchant listing report for missing `shippingDetails` / `hasMerchantReturnPolicy` warnings.
- Add Journal pieces four to six weeks before each seasonal peak in section 1.5.

---

## 5. Content tone rules and five rewritten product descriptions

### 5.1 Tone rules for luxury copy (both languages)

What luxury copy does: it tells the truth about the garment with precision, and it places the garment in the customer's life with one specific image. It does not persuade; it describes well enough that persuasion is unnecessary.

1. Lead with the material or the cut, never with an adjective. "Matte crepe, cut as a column" rather than "A stunning, elegant black dress".
2. One real place or moment per description (a Katara gala, a henna night, Eid morning, a lunch in Msheireb). It anchors the dress in Doha and does the local SEO work without keyword stuffing.
3. Name what the customer will notice when wearing it: where the neckline sits, how the skirt moves, whether sleeves cover the shoulder, how the waist is held. These are also the words she searches with (فتحة عنق، أكمام، خصر، طول).
4. Banned words and phrases in English: stunning, gorgeous, perfect, must-have, elevate, effortless, timeless, luxurious, exquisite, discover, indulge, unleash, statement piece, turn heads, wardrobe staple, "look no further", "this season's", exclamation marks. Rationale: generic praise does not inform and shoppers have heard it before. [Shopify, product descriptions that sell](https://www.shopify.com/blog/8211159-9-simple-ways-to-write-product-descriptions-that-sell), [Smashing Magazine, e-commerce copywriting](https://www.smashingmagazine.com/2010/12/ecommerce-copywriting-the-ultimate-guide-to-selling-more/)
5. Banned words in Arabic: رائع، مذهل، مثالي، لا يُقاوم، فخامة لا مثيل لها، لإطلالة ساحرة، تألّقي، اكتشفي الآن، الخيار الأمثل، أحدث صيحات الموضة، and the mechanical "يتميّز هذا الفستان بـ…" opener. Also avoid literal calques from English ("قطعة بيان", "رفع إطلالتك").
6. Arabic register: Modern Standard Arabic, feminine second person (ترتدينه، تختارينه، يناسبكِ), short sentences, verbs over nominal chains, and one warm Gulf word at most per description (ناعم، كشخة is too colloquial for product copy; keep it for social captions).
7. Sensory specifics over claims: how the fabric reads under light, the weight of a skirt, whether it creases. Luxury copy conveys feel and craftsmanship in an editorial voice. [Jellyfish, product descriptions as service](https://www.jellyfish.com/en-gb/blog/employing-product-descriptions-to-provide-great-service/)
8. Length: 60–110 words of description plus a details list; most of the audience reads on a phone. [Liquid Web, product descriptions for clothing](https://www.liquidweb.com/ecommerce/products/descriptions/)
9. Never invent facts. Fabric composition, lining, closures, country of make and care are marked `[confirm]` below until the atelier confirms them; the published page must not carry a bracket.
10. Prices are written "QAR 2,450" in English and "2,450 ر.ق" in Arabic; sizes as S, M, L in both languages with centimetres in the size guide.
11. Headlines are nouns, not slogans: "The Élodie Gown — Emerald", "فستان إيلودي — أخضر زمرّدي".
12. Social captions may be warmer and more colloquial than product pages; the website is the quiet room.

### 5.2 Five rewritten product descriptions

Each entry gives the on-page description (EN then AR), the details list, and the title/meta to use. Items marked `[confirm]` need confirmation from the atelier before publishing.

#### 1. The Élodie Gown — Emerald (`/assets/products/elodie-dress`, Evening Dresses)

English

> Cut to the floor in deep emerald, the Élodie moves before you do. A draped cowl neckline sits low and soft at the collarbone; the skirt falls in one unbroken line and opens only when you walk.
>
> Wear it to a ballroom wedding at The Pearl, a gala at Katara, or the one evening a year that deserves a colour this certain. Emerald holds its depth under chandeliers and photographs darker than it looks in daylight, so it suits the late hour.
>
> Also in Midnight Blue and Bordeaux.

Details: Floor-length column with a fluid skirt · Draped cowl neckline · Fabric `[confirm]`, lined `[confirm]` · Concealed zip `[confirm]` · Dry clean only · Made in `[confirm]`

Arabic

> بطولٍ يلامس الأرض ولونٍ زمرّدي عميق، يتحرّك إيلودي قبل أن تتحرّكي. فتحة العنق المنسدلة ترتاح بهدوء عند عظمة الترقوة، والتنّورة تنساب في خطٍّ واحد لا ينكسر إلا حين تمشين.
>
> ارتديه في عرسٍ بإحدى قاعات اللؤلؤة، أو في أمسيةٍ بكتارا، أو في تلك الليلة الوحيدة في السنة التي تستحق لونًا بهذا اليقين. يحتفظ الزمرّدي بعمقه تحت الثريّات ويظهر في الصور أغمق ممّا هو في النهار، فهو لونُ الساعات المتأخّرة.
>
> متوفّر أيضًا بالأزرق الليلي والبوردو.

التفاصيل: قصّة مستقيمة بطول الأرض وتنّورة انسيابية · فتحة عنق منسدلة · القماش `[للتأكيد]`، مبطّن `[للتأكيد]` · سحّاب مخفي `[للتأكيد]` · تنظيف جاف فقط

Title EN: The Élodie Gown in Emerald | Evening Dress | LA EDEL
Meta EN: A floor-length emerald evening gown with a draped cowl neckline and a fluid skirt, for Doha galas and weddings. QAR [price], sizes S–L, delivery across Qatar.
Title AR: فستان إيلودي باللون الزمرّدي | فستان سهرة | لا إيدل
Meta AR: فستان سهرة زمرّدي بطول الأرض، بفتحة عنق منسدلة وتنّورة انسيابية، لأمسيات الدوحة وأعراسها. [السعر] ر.ق، المقاسات S–L، التوصيل إلى كلّ قطر.

#### 2. The Amélie Dress — Champagne (`/assets/products/amelie-dress`, Occasion Dresses)

English

> Satin the colour of a raised glass. The Amélie is cut with a cowl neckline on fine straps and an A-line skirt that skims rather than clings, so the dress reads as light even in a full ballroom.
>
> For an engagement, a henna night when you are a guest, or a wedding where the bride has asked for soft colour. Champagne sits well against gold and pearl and needs nothing else.

Details: Satin finish `[confirm composition]` · Cowl neckline, fine straps `[confirm adjustable]` · Gentle A-line skirt · Length `[confirm cm]` · Dry clean only

Arabic

> ساتان بلون كأسٍ مرفوعةٍ في الاحتفال. قُصّ أميلي بفتحة عنق منسدلة على حمّالات رفيعة، وتنّورة بقصّة A تلامس الجسد ولا تلتصق به، فيبدو الفستان خفيفًا حتى في قاعةٍ مكتملة.
>
> لحفل خطوبة، أو ليلة حنّاء تحضرينها مدعوّة، أو عرسٍ طلبت فيه العروس ألوانًا هادئة. يرتاح الشامبانيا إلى جوار الذهبي واللؤلؤ، ولا يحتاج إلى أكثر من ذلك.

التفاصيل: لمسة ساتان `[للتأكيد]` · فتحة عنق منسدلة وحمّالات رفيعة `[قابلة للتعديل؟]` · تنّورة بقصّة A ناعمة · الطول `[بالسنتيمتر]` · تنظيف جاف فقط

Title EN: The Amélie Dress in Champagne | Occasion Dress | LA EDEL
Meta EN: A champagne satin occasion dress with a cowl neckline, fine straps and a soft A-line skirt, for engagements and henna nights in Doha. QAR [price], sizes S–L.
Title AR: فستان أميلي باللون الشامبانيا | فستان مناسبات | لا إيدل
Meta AR: فستان مناسبات من الساتان بلون الشامبانيا، بفتحة عنق منسدلة وحمّالات رفيعة وتنّورة A ناعمة، للخطوبة وليالي الحنّاء في الدوحة. [السعر] ر.ق.

#### 3. The Victoria Dress — Black (`/assets/products/victoria-dress`, Evening Dresses)

English

> A column in matte crepe, cut close and cut long. The boat neckline runs collarbone to collarbone; the sleeves end at the wrist; nothing shines, and that is the point.
>
> The Victoria is the dress for a formal dinner, a majlis evening, an opening at the National Museum, or any night you would rather be remembered for your posture than your embellishment. It travels folded and recovers on the hanger.

Details: Column silhouette · Boat neckline · Long sleeves · Matte crepe `[confirm composition]` · Back zip `[confirm]` · Dry clean only

Arabic

> قصّة مستقيمة من الكريب المطفأ، ضيّقة في موضعها وطويلة إلى الأرض. فتحة العنق القاربية تمتدّ من كتفٍ إلى كتف، والأكمام تنتهي عند المعصم، ولا شيء يلمع، وهذا هو المقصود.
>
> فيكتوريا هو فستان العشاء الرسمي، وأمسية المجلس، وافتتاحٍ في متحف قطر الوطني، وأيّ ليلةٍ تفضّلين أن تُذكري فيها بوقفتك لا بزينتك. يُطوى في الحقيبة ويستعيد هيئته على العلّاقة.

التفاصيل: قصّة مستقيمة · فتحة عنق قاربية · أكمام طويلة · كريب مطفأ `[للتأكيد]` · سحّاب خلفي `[للتأكيد]` · تنظيف جاف فقط

Title EN: The Victoria Dress in Black | Long-Sleeve Evening Dress | LA EDEL
Meta EN: A black matte-crepe column with a boat neckline and long sleeves, cut for formal dinners and galas in Doha. QAR [price], sizes S–L, delivery across Qatar.
Title AR: فستان فيكتوريا الأسود | فستان سهرة بأكمام طويلة | لا إيدل
Meta AR: فستان أسود بقصّة مستقيمة من الكريب المطفأ، بفتحة عنق قاربية وأكمام طويلة، للعشاء الرسمي والحفلات في الدوحة. [السعر] ر.ق، المقاسات S–L.

#### 4. The Rosalie Dress — Dusty Rose (`/assets/products/rosalie-dress`, Occasion Dresses)

English

> Chiffon pleated so finely it reads as texture rather than pattern. The Rosalie has flutter sleeves that cover the shoulder and move with the arm, and a waist defined by seam, not by belt.
>
> For a daytime wedding, a garden brunch, a graduation lunch in May, or Eid morning with family. Dusty rose photographs softly in Doha light and is kind to every skin tone at the table.

Details: Delicately pleated chiffon `[confirm composition]` · Flutter sleeves · Defined waist · Fully lined `[confirm]` · Length `[confirm cm]` · Dry clean only

Arabic

> شيفون بطيّاتٍ دقيقة إلى حدّ أنها تبدو ملمسًا لا نقشًا. لروزالي أكمام مرفرفة تغطّي الكتف وتتحرّك مع الذراع، وخصر محدّد بالخياطة لا بالحزام.
>
> لعرسٍ نهاري، أو فطورٍ متأخّر في حديقة، أو غداء تخرّج في مايو، أو صباح العيد مع العائلة. يظهر الوردي الباهت ناعمًا في ضوء الدوحة، ويليق بكلّ من حول المائدة.

التفاصيل: شيفون بطيّات رقيقة `[للتأكيد]` · أكمام مرفرفة · خصر محدّد · مبطّن بالكامل `[للتأكيد]` · الطول `[بالسنتيمتر]` · تنظيف جاف فقط

Title EN: The Rosalie Dress in Dusty Rose | Pleated Chiffon Dress | LA EDEL
Meta EN: A dusty-rose pleated chiffon dress with flutter sleeves and a defined waist, for daytime weddings, graduations and Eid mornings in Doha. QAR [price], sizes S–L.
Title AR: فستان روزالي باللون الوردي الباهت | فستان شيفون | لا إيدل
Meta AR: فستان شيفون وردي باهت بطيّات رقيقة وأكمام مرفرفة وخصر محدّد، للأعراس النهارية وحفلات التخرّج وصباح العيد في الدوحة. [السعر] ر.ق.

#### 5. The Sofia Dress — Sand Beige (`/assets/products/sofia-dress`, Everyday Elegance)

English

> A midi in a linen-look weave the colour of the dunes at Sealine. The Sofia is cut loose through the body and tied at the waist with its own belt, so you decide how much shape the day needs.
>
> For the office, a lunch in Msheireb, a Friday at the souq, or the flight somewhere cooler. It wears with flats at noon and heels after sunset, and the weave is forgiving of a long day.

Details: Relaxed midi silhouette · Self-tie belt · Linen-look texture `[confirm composition]` · Side pockets `[confirm]` · Care `[confirm: machine wash cold or dry clean]`

Arabic

> ميدي من نسيجٍ يشبه الكتّان بلون رمال سيلين. قُصّ صوفيا فضفاضًا على الجسد ويُربط عند الخصر بحزامٍ من قماشه، فتقرّرين أنتِ كم يحتاج يومك من التحديد.
>
> للدوام، أو غداءٍ في مشيرب، أو جمعةٍ في السوق، أو رحلةٍ إلى مكانٍ أبرد. يناسب الحذاء المسطّح في الظهيرة والكعب بعد الغروب، ويتسامح نسيجه مع يومٍ طويل.

التفاصيل: قصّة ميدي مريحة · حزام من القماش نفسه · ملمس يشبه الكتّان `[للتأكيد]` · جيوب جانبية `[للتأكيد]` · العناية `[للتأكيد]`

Title EN: The Sofia Dress in Sand Beige | Linen-Look Midi Dress | LA EDEL
Meta EN: A sand-beige linen-look midi with a self-tie belt and a relaxed cut, for Doha offices, lunches and travel. QAR [price], sizes S–L, delivery across Qatar.
Title AR: فستان صوفيا باللون البيج الرملي | فستان ميدي يومي | لا إيدل
Meta AR: فستان ميدي بيج رملي من نسيج يشبه الكتّان، بحزام من قماشه وقصّة مريحة، لدوام الدوحة وغدائها وسفرها. [السعر] ر.ق، المقاسات S–L.

### 5.3 Before / after, for calibration

Current Élodie copy: "An elegant statement in deep emerald, featuring a flowing silhouette and a refined feminine aesthetic. A beautiful choice for memorable evenings and special celebrations." Every noun here could describe any dress in the catalogue; nothing in it is searchable or memorable. The rewrite keeps the same facts (emerald, floor-length, cowl neckline, flowing skirt) and adds where it sits on the body, how the colour behaves in light, and one Doha evening.

---

## 6. Source list

Market and behaviour

- [DataReportal, Digital 2025: Qatar](https://datareportal.com/reports/digital-2025-qatar)
- [Statcounter, search engine market share Qatar](https://gs.statcounter.com/search-engine-market-share/desktop-mobile-tablet/qatar)
- [Istizada, SEO in Qatar](https://istizada.com/?p=2214)
- [Ipsos, Spotlight Qatar: online shopping behaviour and attitudes](https://www.ipsos.com/en-qa/spotlightqatar-online-shopping-behaviour-attitudes)
- [The Peninsula, Qatar's abaya fashion industry thrives online](https://thepeninsulaqatar.com/article/04/01/2021/Qatar%E2%80%99s-abaya-fashion-industry-thrives-online)
- [The Peninsula, navigating the shift to online fashion shopping in Qatar](https://thepeninsulaqatar.com/article/09/05/2024/navigating-the-shift-to-online-fashion-shopping-in-qatar)
- [Qatar University, the influence of social media on consumers' purchase decision: the case of Qatar](https://qspace.qu.edu.qa:8443/handle/10576/51149)
- [Gulf News, Qatar Digital Media Report (language of access)](https://gulfnews.com/amp/story/technology%2Fe-mail-downloads-top-qatar-internet-usage-1.847779)
- [Redseer, MENA gearing up for Ramadan: fashion insights](https://redseer.com/articles/mena-gearing-up-for-ramadan-fashion-insights/)

Arabic SEO practice

- [Argos Multilingual, Arabic SEO](https://www.argosmultilingual.com/blog/arabic-seo)
- [Istizada, Arabic SEO guide](https://istizada.com/?p=11690)
- [Salla, the GCC SEO blueprint](https://salla.com/blog/marketing-in-tech/search-engines/the-gcc-seo-blueprint-how-to-rank-in-arabic-and-english/)
- [Ranktracker, a complete guide for doing SEO in Arabic](https://ranktracker.com/blog/a-complete-guide-for-doing-seo-in-arabic)
- [Dotit, common Arabic SEO mistakes](https://dotit.org/common-arabic-seo-mistakes-how-to-fix-them/)
- [Voxire, Qatar e-commerce SEO playbook 2026 (vendor)](https://voxire.pages.dev/blog/qatar-ecommerce-seo-playbook-2026/)
- [Google Search Central community, effect of non-English URLs](https://support.google.com/webmasters/thread/16814686/effect-of-non-english-urls-on-seo-and-ranking?hl=en)
- [Yoast, slugs for Arabic URLs](https://yoast.com/ask-yoast-slug-for-arabic-urls/)
- [Kalagrafix, bilingual URL structure](https://kalagrafix.com/?p=20601)

Google documentation

- [Tell Google about localized versions of your page](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [How x-default can help you (2023)](https://developers.google.com/search/blog/2023/05/x-default)
- [Multilingual and multinational site annotations in sitemaps](https://developers.google.com/search/blog/2012/05/multilingual-and-multinational-site)
- [Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product)
- [Merchant listing (Product, Offer) structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- [Merchant Center product data specification](https://support.google.com/merchants/answer/7052112)
- [Yoast, hreflang: the ultimate guide](https://yoast.com/hreflang-ultimate-guide/)

Competitors and local market

- [Namshi Qatar, dresses (Arabic)](https://www.namshi.com/qatar-ar/women-clothing-dresses/)
- [Namshi Qatar, wedding edit](https://www.namshi.com/qatar-en/women/w-wedding/)
- [Namshi Qatar, Adrianna Papell](https://www.namshi.com/qatar-en/adrianna_papell/)
- [The Outnet ar-qa, evening dresses](https://www.theoutnet.com/ar-qa/shop/%D9%82%D8%A7%D9%8A%D9%85%D8%A9/further-discounted/%D8%A7%D9%84%D9%85%D9%84%D8%A7%D8%A8%D8%B3/%D9%81%D8%B3%D8%A7%D8%AA%D9%8A%D9%86-%D8%A7%D9%84%D8%B3%D9%87%D8%B1%D8%A7%D8%AA)
- [Ounass Qatar, Jovani evening](https://www.ounass.qa/women/designers/jovani/clothing/dresses/evening)
- [Ounass Qatar, Anatomi evening](https://www.ounass.qa/women/designers/anatomi/clothing/dresses/evening)
- [Zara Qatar, wedding guest](https://www.zara.com/qa/en/woman-dresses-wedding-guest-l2178.html)
- [Mango Qatar, wedding guest](https://shop.mango.com/qa/en/c/women/dresses-and-jumpsuits/wedding-guest/d66b6a79)
- [Galeries Lafayette Qatar, Zeena Zaki evening dress](https://www.galerieslafayette.qa/123647251-zeena-zaki-women-purple-evening-dress.html)
- [Farfetch Qatar, evening dresses](https://www.farfetch.com/qa/shopping/women/evening-dresses-1/items.aspx)
- [noon Qatar, Ramadan abayas, kaftans and jalabiyas](https://www.noon.com/qatar-ar/fashion/women-31229/ramadan-abayas-kaftans-jalabiyas-FA_03/)
- [Elie Saab, ready-to-wear dresses](https://eliesaab.com/collections/ready-to-wear-dresses)
- [Elie Saab, FAQ](https://eliesaab.com/pages/faq)
- [Harper's Bazaar Arabia, The Trove Qatar](https://www.harpersbazaararabia.com/?p=213562)
- [Maison Harleen, evening dresses in Qatar](https://maisonharleen.com/blogs/news/elegant-evening-dresses-for-women-in-qatar-luxury-styles-for-special-occasions)
- [Marhaba, wedding dresses in Qatar](https://marhaba.qa/wedding-dresses/)
- [Arabia Weddings, top wedding dress shops in Qatar](https://www.arabiaweddings.com/tips/top-wedding-dress-shops-qatar)
- [Qatar Living, Qatari designers and fashion brands](https://www.qatarliving.com/en/article/qatari-designers-fashion-brands-you-wish-you-knew-sooner)
- [Aza Fashions, Eid in Qatar](https://www.azafashions.com/blog/tag/eid-in-qatar)

Seasonality

- [Wego, when is Ramadan 2027](https://blog.wego.com/ramadan-2027/)
- [Qatar Living, Ramadan 2027 in Qatar](https://www.qatarliving.com/en/article/ramadan-preparation-expats-qatar)
- [Khaleej Times, likely 2027 dates for Ramadan and both Eids](https://www.khaleejtimes.com/uae/ramadan-eid-al-fitr-eid-al-adha-2027-likely-dates)
- [Expatica, Qatar public holidays](https://expatica.com/qa/lifestyle/holidays/qatar-public-holidays-74585)
- [Think with Google, Ramadan seasonal calendar](https://thinkwithgoogle.com/intl/en-145/consumer-insights/consumer-trends/ramadan-celebration-2022-seasonal-calendar)
- [Think with Google x Visa, commerce insights in UAE and Saudi](https://www.thinkwithgoogle.com/intl/en-emea/consumer-insights/consumer-trends/google-visa-research-commerce-insights-in-uae-and-saudi)
- [Gulf News, Eid al-Fitr shopping spree 2025](https://gulfnews.com/business/retail/eid-al-fitr-shopping-spree-what-uae-residents-are-buying-and-big-trends-shaping-2025-1.500077043)
- [SAMENA Council, Eid e-commerce data](https://www.samenacouncil.org/samena_daily_news?news=105153)
- [DHL, Ramadan: a season of opportunity within e-commerce](https://www.dhl.com/discover/en-ae/e-commerce-advice/e-commerce-trends/ramadan--a-season-of-opportunity-within-e-commerce)
- [Ipsos x ArabyAds, 2026 Ramadan consumption shifts](https://www.ipsos.com/sites/default/files/ct/news/documents/2026-02/2026-Ramadan-Consumption-Shifts-Report-by-ArabyAds-and-Ipsos_1.pdf)
- [Khaleej Times, Ramadan and Eid fashion trends](https://www.khaleejtimes.com/lifestyle/ramadan-eid-fashion-trends-uae-designers)
- [Sayidaty, Ramadan jalabiyas 2026](https://www.sayidaty.net/node/1830468)
- [Sayidaty, Eid al-Fitr 2026 abayas and jalabiyas](https://www.sayidaty.net/node/1830968)
- [Annahar, embroidered velvet jalabiya trend 2026](https://www.annahar.com/lifestyle/fashion/279649)
- [The National, Ramadan 2026 capsule collections](https://www.thenationalnews.com/lifestyle/fashion-beauty/2026/01/25/ramadan-collections-2026-louis-vuitton-celine-burberry)
- [Arab News, Ramadan jalabiyas](https://www.arabnews.pk/node/2634408)
- [Arabia Weddings, planning a wedding in Doha](https://www.arabiaweddings.com/tips/tips-planning-perfect-wedding-doha)
- [Wezoree, Qatar wedding planners FAQ](https://wezoree.com/vendors/qatar-area/planners/)
- [Marhaba, Qatar Foundation Convocation 2026](https://marhaba.qa/qatar-foundation-honours-1100-graduates-at-convocation-2026/)
- [QNA, QF 2025 graduation](https://qna.org.qa/en/News-Area/News/2025-5/6/her-highness-attends-qfs-2025-graduation-ceremony)
- [HBKU, Class of 2024 graduation](https://www.hbku.edu.qa/en/news/class-of-2024-graduation-ceremony)
- [Government Communications Office, QU graduation 2026](https://www.gco.gov.qa/en/media-centre/top-news/his-highness-the-amir-patronises-qu-graduation-ceremony-2026/)
- [Qatar Living, Qatar National Day 2026](https://www.qatarliving.com/en/article/qatar-national-day-events)
- [The Peninsula, fashion takes Qatar flag hues](https://thepeninsulaqatar.com/article/13/12/2016/Fashion-takes-Qatar-Flag-hues)
- [Gulf Times, National Day items in great demand](https://www.gulf-times.com/story/680654/National-Day-items-in-great-demand)

Copy and tone

- [Shopify, 9 ways to write product descriptions that sell](https://www.shopify.com/blog/8211159-9-simple-ways-to-write-product-descriptions-that-sell)
- [Smashing Magazine, e-commerce copywriting](https://www.smashingmagazine.com/2010/12/ecommerce-copywriting-the-ultimate-guide-to-selling-more/)
- [Jellyfish, employing product descriptions to provide great service](https://www.jellyfish.com/en-gb/blog/employing-product-descriptions-to-provide-great-service/)
- [Liquid Web, product descriptions for your clothing store](https://www.liquidweb.com/ecommerce/products/descriptions/)

---

## Implementation status

Applied to the storefront (30 November 2026), both locales:

- **2.1 Home**: `meta.homeTitle` / `meta.homeDescription` in `src/messages/en.ts` and `src/messages/ar.ts` (rendered without the brand suffix, so no double "LA EDEL").
- **2.2 Shop All**: new keys `shop.allSeoTitle` / `shop.allSeoDescription` (the page no longer hard-codes copy); H1 `shop.allTitle` is now "Shop All Dresses" / "تسوّقي كلّ الفساتين" and the intro `shop.allBody` carries the primary phrase.
- **2.3–2.5 Evening, Occasion, Everyday Elegance**: `seo.title` / `seo.description` and the intro `description` on each category in `src/services/data/seed/categories.ts` (each intro now names the primary phrase, QAR and "delivery across Qatar" once). Category `name` (H1, nav, filters) is unchanged. A Supabase deployment must re-run `db:seed` or edit the category rows for this to reach the live database.
- **2.6 New Arrivals**: new keys `shop.newSeoTitle` / `shop.newSeoDescription` / `shop.newBody`; the year (2027) sits in the intro paragraph, not the title, and must be updated each season. The home page's `home.newBody` is untouched.
- **2.9 Size Guide**: `sizeGuide.seoTitle` / `sizeGuide.seoDescription`, intro rewritten to lead with centimetres; the page is now `noindex` until real garment measurements replace the reference chart.
- **2.10 Contact**: `contact.seoTitle` / `contact.seoDescription`, intro mentions Doha and sizing help. The meta promises WhatsApp, email and one-working-day replies; confirm these before launch.
- **2.11 templates**: FAQ (`faq.seoTitle` / `faq.seoDescription`, intro, and three questions rewritten as customers type them: delivery time in Doha, cash on delivery, exchanging for another size); About (`about.seoTitle` / `about.seoDescription`); Signature Packaging (`experience.seoTitle` / `experience.seoDescription`); Shipping, Returns, Privacy and Terms (`policies.<kind>.seoTitle` / `seoDescription`, replacing the draft-template notice that was previously the meta description). Bag, Checkout, Account, Wishlist and Order Tracking keep "{page} | LA EDEL" and are `noindex`.

Not yet implemented:

- **2.7 The Eid Edit** (`/eid-edit`) and **2.8 The Wedding Guest Edit** (`/wedding-guest`): proposed landing pages, not built.
- **2.11 Kaftans & Jalabiyas** and **Bridal & Henna**: categories exist in the seed but are inactive (no products); their SEO fields are not yet set.
- **2.11 Product title/meta template** (`The {Name} Dress in {Colour} | …`): product SEO is still per-product data, not generated from the template.
- FAQ question "Do you alter hems?" is not added, as there is no confirmed alterations policy to answer it with.
