# LA EDEL on the Phone — Mobile UX Study and Specification

> **Superseded in part (1 December 2026).** The tab bar, the second sticky bar and the dots carousel described here were removed after the phone audit (`docs/research/MOBILE_AUDIT.md`) and the mobile UX study (`docs/research/MOBILE_UX_RESEARCH.md`). The current phone rules are in `docs/DESIGN_SYSTEM.md`.

*Prepared 30 November 2026. Companion to `DOHA_MARKET_AND_DESIGN_STUDY.md`, `DESIGN_SYSTEM.md` and `MOTION_GUIDELINES.md`. Where this document and the desktop design disagree, this document wins on screens narrower than `lg` (1024 px).*

How to read the evidence labels used throughout:

- **[verified]** — I fetched the live page on 30 Nov 2026 with an iPhone Safari user agent and read its HTML (navigation labels, strings, attributes, image loading). I could not render JavaScript, so anything that only exists after hydration (sticky bars, sheets, gestures) is **not** verified this way unless the page shipped it in HTML or in its translation bundle.
- **[blocked]** — the site refused the request (bot protection: 403, Cloudflare "Just a moment", or a JavaScript-only shell). What I say about those sites comes from secondary sources and is marked **[secondary]**.
- **[general]** — my own professional knowledge of the pattern; not independently checked on this date.

---

## 1. Executive summary

LA EDEL's customer in Doha finds the brand on Instagram, opens the link in the in-app browser on a phone, and decides whether to trust the house in roughly the time it takes one thumb to scroll three screens. The desktop site is a campaign page; the phone must be a **boutique that fits in one hand**. The regional benchmarks that matter most to her (Ounass, Namshi) already behave like apps — five-tab bottom bars, WhatsApp customer care one tap away, cash on delivery, Apple Pay, same-day delivery promises written in the first line of the page **[verified]**. The European maisons (Valentino, Elie Saab) are slower, prettier, and lean on editorial scroll, appointment booking and "complimentary shipping & returns" **[verified]**. LA EDEL should sit between them: the *commerce chrome* of Ounass (tab bar, sticky actions, sheets, WhatsApp, COD, Apple Pay) with the *content rhythm* of a maison (full-bleed chapters, one dress at a time, no discount noise).

The ten decisions this study makes:

1. **Keep the five-tab bottom bar** (Home · Shop · Search · Wishlist · Bag) that already exists in `src/components/mobile/TabBar.tsx`, and make it the *only* persistent navigation on phones. The hamburger survives only as the "all categories + service" drawer behind the Shop tab. Apple's guidance: tab bars navigate, toolbars act; never hide the tab bar except under a modal **[verified, Apple HIG]**.
2. **Every commerce action is a sheet, never a modal dialog**: size picker, size guide, filter, sort, bag, delivery estimate, WhatsApp hand-off. Sheets use a medium detent for pickers and a large detent for filters, carry a grabber and are swipe-dismissable **[verified, Apple HIG Sheets]**.
3. **One sticky commerce bar per page**, sitting on the tab bar: *Add to bag · QAR* on the product page, *Checkout · QAR* on the bag, *Place order · QAR* in checkout (the last one replaces the tab bar). Already scaffolded in `StickyBar.tsx`; this study specifies its contents and behaviour.
4. **WhatsApp is a first-class action, not a floating blob.** It appears as a quiet gold-hairline row under the add-to-bag control ("Ask about this dress on WhatsApp", prefilled with name, colour, size and URL), in the bag ("Prefer to order by message?"), on the contact page and in every error state. Ounass exposes exactly this (`wa.me/…` buttons labelled CALL US / WHATSAPP / Email in the help block) **[verified]**.
5. **Guest checkout on one page with three collapsing steps** (Contact → Delivery → Payment), the total visible at all times, Apple Pay at the top, COD and card below it, Qatar addressing by zone/street/building with a map pin. Baymard: 33 % of mobile checkouts hide the total until the card step; 88 % lay out guest checkout so it is overlooked **[verified]**.
6. **The home page is a vertical sequence of chapters with horizontal rails**, not a desktop page squeezed. Hero at ~82 svh so the next chapter peeks, then Occasions rail, New-this-week rail, one editorial chapter, Service promises, Newsletter. Autoplay video only when `prefers-reduced-motion: no-preference`, the connection is fast and Save-Data is off; otherwise the poster.
7. **Listing pages: two columns, 3:4 images, sticky Filter/Sort pill row, applied-filter chips, hybrid pagination** (auto-load the first two pages, then a "Show more" button with a real `?page=` URL so Back restores position). Valentino paginates 50 per page with a crawlable `?pagination=2` link **[verified]**; Baymard: 66 % of mobile sites fail to show applied filters in an overview **[verified]**.
8. **Arabic is the first-class phone experience**: `dir="rtl"` at the root, mirrored chevrons, carousels and progress, Amiri body at 17–18 px / 1.85 line-height, Arabic button labels 1–2 px larger than their all-caps Latin twins (Apple's RTL guidance says about 2 pt) **[verified]**, Latin digits for prices, logos and photographs never flipped. Namshi ships `lang="ar" dir="rtl"` and flips its back-chevron with a class **[verified]**; Ounass serves Arabic from a separate `ar.` host with 19 `.rtl` override rules **[verified]**.
9. **Performance is a design feature**: LCP ≤ 2.0 s, INP ≤ 150 ms, CLS ≤ 0.05 at p75 on phones for Home, Listing and Product; hero image preloaded with `fetchpriority="high"` (Shein ships 45 such preloads **[verified]**), AVIF/WebP at 3:4, lazy everything below the fold. Farfetch measured −1.3 % conversion per +100 ms of LCP and −3.1 % exit rate per −0.01 CLS **[verified, web.dev]**.
10. **Tap targets are 44 × 44 CSS px minimum with 8 px between them, everywhere**, including the wishlist heart on product cards, chips, swatches, accordion rows and the carousel dots (which are decorative; swipe is the real control — Baymard found mobile users "almost universally" swipe and use dots only as a fallback **[secondary, Baymard]**).

---

## 2. What the benchmarks do on the phone

### 2.1 Comparison table

All fetches on **30 Nov 2026**, iPhone Safari 17 user agent, `Accept-Language: en, ar`. "—" means the page did not expose it to a non-JS client and I did not find a reliable secondary source.

| Site | URL(s) looked at | Status | Nav on phone | Home composition | Listing | Product page | Bag / checkout | Search | Arabic / RTL | Performance habits | Trust elements |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Ounass Qatar** | `https://www.ounass.qa/`, `https://ar.ounass.qa/`, `https://www.ounass.qa/women/clothing/dresses/` | Home EN + AR **verified**; category pages **blocked** (HTTP 429 then Cloudflare challenge) | Top header: logo, WOMEN / MEN / KIDS, account ("Log in / Register — For faster checkout"), "My Orders · Track or Return", "Shipping to Qatar", "Change language · العربيّة". Native app promoted (App Store / Google Play links). | USP banner above everything: "FREE SHIPPING* AND SEAMLESS RETURNS*", "FREE GIFT PACKAGING", "GO SEAMLESS WITH APPLE PAY"; then SHOP WOMEN / MEN / KIDS gender landing. Meta description leads with "Free & Fast Delivery in Qatar ✓ Buy Now, Pay Later ✓ 30-Day Free Return". | "Filter by" string in bundle; grid not reachable (429). | — | — | — | Separate host `ar.ounass.qa`, `<html lang="ar" dir="rtl">`, Noto Kufi Arabic for Arabic, Nunito Sans + "Portrait" serif for Latin; 19 explicit `.rtl` CSS overrides plus logical properties; Arabic USPs "شحن مجاني* وإرجاع سهل*", "تغليف مجاني للهدايا", "دفع سهل بآبل باي"; switch link reads "English". | Images via CDN transform `im(fm=avif,q=70)`, `loading="lazy"` on below-fold imagery, SVG icon sprite; New Relic RUM capturing layout-shift. | "Need Help?" block with CALL US / WHATSAPP (`wa.me/97144223100`) / Email, hours 9am–9pm, Qatar number 00974 44196400; "Returns & Refunds", "Shipping Policy" in the drawer; schema.org `OnlineStore` with `availableLanguage: [en, ar]`. |
| **Namshi Qatar** | `https://www.namshi.com/qatar-en/`, `https://www.namshi.com/qatar-ar/`, `https://www.namshi.com/qatar-en/women-dresses/`, one product URL | **verified** (HTML + translation bundle; product grid is client-rendered) | **Five-tab bottom bar** with `aria-label`s `home Tab · category Tab · wishlist Tab · cart Tab · account Tab`. Top: back chevron (class `Icon_flipped` in RTL), rotating search placeholder ("Search for Hoodies"), share icon; hamburger + search on listing pages; "install app" nudge header. Icons 20–24 px. | Gender segmented control (Women / Men / Kids), category chips (Fashion · Sports · Beauty · Outlet · Kids · Premium · Home), then promo tiles and rails; drill-down mega-menu "Shop by Category / Shop by Edit / Top Brands". | Strings: "Sort By", "All Filters", "Clear All", "Reset", "apply", "Price is inclusive of VAT". | Strings: "Select Size", "Add To Bag", "Item has been added to Bag", "View Size Guide" with **Conversions** and **Measurements** tabs, "Sizes Saved", returnability tags ("Easy Returns & Exchanges", "Final Purchase"), WhatsApp share (`whatsapp://send?text=`). | Payment strings: "Cash on Delivery", "Pay with Tabby", "Pay with Tamara", "Apple Pay", "Google Pay", "Debit/Credit Card"; order summary shows a **"Cash on delivery fee"** line; address form has "Apt no. & floor / Villa no." and a map pin ("move the pin or search a different address"); "Estimated Delivery", "Free Delivery Options". | "Recent Searches" with "Are you sure you want to clear your recent searches?"; not-found copy. | `<html lang="ar" dir="rtl">`, same component tree, flipped chevron icon; colloquial Gulf Arabic micro-copy ("خلك رايق وابحث مرة ثانية"); Arabic size guide label "دليل المقاسات". | Next.js, `loading="eager"` on icon SVGs, product images client-rendered (not measurable here); `maximum-scale=3` viewport. | Meta: "✓ 100% Contactless ✓ Same Day Delivery ✓ Cash on Delivery ✓ Easy Free Returns"; referral "Share & Earn". |
| **Valentino (Qatar store)** | `https://www.valentino.com/en-qa/`, `https://www.valentino.com/en-qa/women/ready-to-wear/dresses/` | **verified** | Header: hamburger mega-menu (Woman / Man / Bags / Gifts / V-Universe), Store Locator, country selector "Qatar / English", Qatar phone `00974 44278436`, Login, Wishlist. No bottom bar. | Full-bleed campaign tiles ("Discover More", "Shop Now"), "Complimentary shipping & returns" line, "Book an Appointment in a Boutique", "Online Styling Session". | "Dresses (81)"; "Filter by" sheet with Price, Product type, Size, Color; "Sort by"; **50 per page** with a "View more" button and a crawlable `?pagination=2` link; 559 `<picture>` images all `loading="lazy"`. | "Add To Bag", "New arrival", "Online exclusive"; wishlist capped at 50 ("Adding another product will remove the first one you saved"). Quick-buy disabled (`disableQuickBuyFunctionality`). | Cash on delivery exists (excluded for pre-orders); "Returns and Exchanges", "Shipping", "Payments", "Size Guide" in footer. | — | English/Spanish/German only; no Arabic. | `<picture>` + `srcset`, lazy everywhere; no video on listing. | Phone number in header; appointment booking; "Complimentary shipping & returns". |
| **Elie Saab** | `https://www.eliesaab.com/` | **verified** (Shopify) | Hamburger with **drill-down panels** ("… Return to main / Ready To Wear"), sections Fashion & Accessories / Lifestyle / Haute Couture / Bridal / Experience in person / Fragrances / Maison; wishlist counter, bag "0 Item added to bag". No bottom bar. | Seven `<video>` elements, six with `autoplay` + `playsinline`; campaign chapters with "Shop the Collection"; Bridal rail (Mother of the Bride · Cocktail · Wedding Guest · Daywear). | — | "Add to bag", "Pre-order now", "Save" (wishlist, "Log in to save and sync your wishlist"), share sheet (Mail / Gmail / Outlook / Copy link). | "Add All to Cart", "Go to Cart". | — | Country/currency picker including "Qatar – QAR (ر.ق)"; no Arabic UI. | 373 `<img>` without `loading="lazy"` (Shopify theme lazy-loads via JS); no `prefers-reduced-motion` handling in the HTML; Futura + Jost. | "Exchange and Returns", "Shipping Policy", "Request an Appointment", "Visit our Boutiques", "Book an appointment". |
| **Shein (mobile conventions only)** | `https://m.shein.com/` | **verified** (PWA) | **Bottom bar: Shop · Category · Trends · Cart · Me**; top search field; category chips row (All · Women · Curve · Kids · QuickShip · Men · Home · Beauty). | USP line "Free Shipping … Free Returns", flash-sale rails, infinite feed. | Infinite scroll feed. | "Recently Viewed" string; "Open or Install SHEIN APP". | — | Search field is the first element after the logo. | `mir="ltr"` attribute (RTL supported elsewhere). | **45** `fetchpriority="high"` hints, 24 `<link rel="preload" as="image">`, AVIF everywhere, WebP capability sniff. | Free shipping / free returns in the first line. |
| **Mytheresa** | `https://www.mytheresa.com/qa/en`, `/int_en/` | **blocked** (bot reference page); the `/qa/en` 404 page exposed the shell | Header: Women / Men / Kids / LIFE; New Arrivals, Designers, Clothing…; "Discover our app here", "My Wishlist", "Sign In"; delivery-country line "Your current delivery country is … and your order will be billed in …". | — | — | — | — | — | — | — | "Fast delivery · Delivery to over 130 countries". |
| **Net-a-Porter** | `https://www.net-a-porter.com/en-qa/` | **blocked** (403 / privacy challenge) | [secondary] App: Home, Categories, Search, Wishlist, Bag tabs; site: hamburger + search + bag. | — | — | [secondary] App reviews mention list reflow when the next grid loads (a CLS complaint). | — | — | English only in Qatar store. | — | "Free shipping and returns" positioning. |
| **Farfetch** | `https://www.farfetch.com/qa/` | **blocked** (403) | [secondary] App tabs: Home · Shop · Designers · Wishlist · Me; "Refine" sheet with multi-select colours/brands. | — | — | — | — | — | — | web.dev case study: −1.3 % CR / +100 ms LCP; −3.1 % exit / −0.01 CLS; PDP 600 ms faster → 1–5 % CR uplift **[verified]**. | — |
| **Zara** | `https://www.zara.com/qa/`, dresses listing | **blocked** (JS-only shell, 1.2 kB) | [secondary] Collapsing menu, full-page search results, fixed add-to-basket block. | — | — | — | — | — | — | — | — |
| **Mango** | `https://shop.mango.com/qa/en` | **blocked** (403) | [general] App-like bottom bar; sheet filters. | — | — | — | — | — | Arabic offered in GCC stores [general]. | — | — |
| **SSENSE** | `https://www.ssense.com/en-qa` | **blocked** (403) | [secondary] Minimal header (MEN · WOMEN · SEARCH), editorial-first home. | Editorial content above products. | Stark white grid, designer list on listing. | — | — | — | — | — | — |
| **The Outnet** | `https://www.theoutnet.com/en-qa/` | **blocked** (connection refused) | [general] NAP-family header. | — | — | — | — | — | — | — | — |
| **Brunello Cucinelli** | `https://www.brunellocucinelli.com/en/` | **verified** (corporate site only; shop is a separate host, not fetched) | Corporate "Menu" (My Life / Solomeo / The Company / Press); "Online Boutique" is an exit link. | [secondary] Shop: full-screen scroll chapters with subtle snapping, "inspiration over navigation". | — | — | — | — | — | — | — |
| **Loro Piana** | `https://www.loropiana.com/en/` | **blocked** (403) | [secondary] Agency-built editorial e-shop; published accessibility statement admits keyboard focus leaks on PDP. | — | — | — | — | — | — | — | — |
| **Aritzia** | `https://www.aritzia.com/intl/en/home` | **blocked** (403) | [secondary] Dec 2025 app: "immersive, social-feed-like browsing". | — | — | — | — | — | — | — | — |
| **Reformation** | `https://www.thereformation.com/` | **blocked** (403) | [general] Hamburger + search, 2-col grid, fit notes on PDP. | — | — | — | — | — | — | — | — |

### 2.2 What the table tells us

- **The two regional leaders agree on the chrome.** Namshi's five-tab bar and Ounass's "log in for faster checkout / track or return / shipping to Qatar / change language" drawer are the vocabulary Qatari customers already know. LA EDEL should speak it, with quieter typography.
- **Trust is stated in the first line, not the footer.** Ounass and Namshi both put delivery speed, returns, Apple Pay or COD in the first viewport (Ounass in a USP banner, Namshi in the page title/meta). Valentino and Elie Saab do the same with "complimentary shipping & returns" and appointment booking. LA EDEL's service promises must appear above the fold on Home and under the price on the product page, not only in the "Service" section.
- **WhatsApp is normal, not novel.** Ounass has three contact buttons with WhatsApp in the middle; Namshi uses WhatsApp for product sharing. Neither hides it behind a chat widget.
- **The maisons scroll, the retailers tab.** Elie Saab and (by report) Brunello Cucinelli build the phone home page as a sequence of full-screen chapters; the retailers build rails and chips. LA EDEL's home page is chapters; its Shop tab is rails and chips.
- **Nobody verified here does Arabic typography well on the phone.** Ounass uses Noto Kufi (a headline face) for everything; Namshi uses a system-ish sans. A house that sets Arabic in Amiri at a generous size will stand out immediately.
- **Pagination is not dead in luxury.** Valentino paginates (50 per page, "View more", real URLs). Shein infinite-scrolls because its goal is time-on-feed. For a 40–80 dress catalogue, hybrid loading with real URLs is right.
- **Bot protection says something about engineering culture.** Nine of sixteen sites could not be read by a plain mobile client. LA EDEL should remain crawlable and fetchable (Instagram link previews, WhatsApp link cards and Google both depend on it).

### 2.3 Platform guidance consulted

- **Apple HIG — Tab bars** (`developer.apple.com/design/human-interface-guidelines/tab-bars.md`, change log to June 2026) **[verified]**: use a tab bar for navigation, not actions; keep it visible across sections; use labels, single words; badges only for critical information; iOS tab bars float above content and may minimise on scroll; a dedicated Search tab may sit at the trailing end.
- **Apple HIG — Sheets** **[verified]**: medium and large detents; include a grabber in resizable sheets; support swipe to dismiss; show one sheet at a time; Cancel on the leading edge, Done on the trailing edge; prefer full-screen modal for multi-step tasks.
- **Apple HIG — Searching** **[verified]**: give search a primary position; show recent searches and suggestions; let people clear history; descriptive placeholder states the scope.
- **Apple HIG — Right to left** **[verified]**: flip back/next and progress; do not flip photographs, logos, checkmarks or the digits of a number; align paragraphs by their language; Arabic beside all-caps Latin should be set ~2 pt larger.
- **Apple HIG — Motion** **[verified]**: make motion optional, let people cancel it, avoid motion on frequent interactions.
- **Apple HIG — Layout** **[verified]**: respect safe areas (status bar, Dynamic Island, home indicator, tab bar); minimum 44 × 44 pt hit area (stated on Apple's layout/accessibility guidance) **[general + search summary]**.
- **Material 3 / Google accessibility** **[secondary; m3.material.io pages are JS shells]**: 48 × 48 dp targets with 8 dp spacing; navigation bar for three to five destinations; modal bottom sheet blocks the page, standard sheet does not; drag handle region 48 dp.
- **Baymard Institute** (free articles fetched 30 Nov 2026) **[verified]**: 2026 mobile benchmark — 75 % of mobile sites "mediocre"; Product List UX — 78 % of mobile sites poor-to-mediocre, provide 3+ thumbnails per list item; applied filters overview missing on 66 % of mobile sites; "Submit" button beside the search field missing on 27 %; address validator/lookup missing on 54 %; adaptive validation messages missing on 93 %; colour swatches in list items missing on 73 %; 33 % of mobile checkouts hide the total before card entry; 24 % don't show cost and speed of every shipping option; 80 % offer guest checkout but 88 % lay it out so it is overlooked (60 % of test subjects missed it); inline labels (38 % of sites) cause errors — put labels above fields; the keyboard removes ~40 % of the form viewport; 63 % of mobile test participants abandoned at least once because of preventable usability issues; 26 % of sites hide product-page content in sub-pages; average checkout has 11.3 fields and 22 % of shoppers have abandoned over complexity; save account creation for the confirmation step (56 % don't). Apparel-specific **[secondary]**: only 13 % of mobile sites give sufficient sizing information; link the size guide next to the size selector; dropdown size selectors get missed — use buttons.
- **web.dev — Core Web Vitals** **[verified]**: good = LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile, segmented by device.
- **Thumb zone** **[secondary]**: Hoober's observation study — 49 % hold the phone one-handed; ~75 % of interactions are thumb-driven (attribution disputed between Hoober and Clark). The bottom third of a 390 × 844 screen is the natural zone; the top-leading corner is the hardest reach for a right-handed user and the top-trailing corner for a left-handed one.
- **Qatar context** **[secondary]**: DataReportal Digital 2025 — 2.59 M social-media identities (84 % of population), 4.82 M mobile connections; a market report puts mobile at ~69 % of e-commerce transaction value in 2025; Apple Pay live in Qatar since August 2021 (QNB, Dukhan) and extended to QCB Himyan cards in June 2025; COD preference across MENA fell from 41 % to 20 % over four years (Checkout.com via Gulf Business, 2024) but market reports still call COD a persistent Qatari habit; Ounass promises 2-hour delivery in Dubai and express delivery to Qatar.

---

## 3. Principles for LA EDEL on phones

1. **Design for the thumb, decorate for the eye.** Primary actions live in the bottom 40 % of the screen: tab bar, sticky commerce bar, sheet buttons. The top of the screen holds identity and context (wordmark, page title, language), which are read, not tapped repeatedly. The account icon may stay top-trailing because it is used rarely.
2. **One hand, one column, one decision per screen.** No side-by-side CTAs on phones. Each screen has one primary action in Edel Green, at most one secondary as a hairline button, and WhatsApp as a text row.
3. **44 px is the floor, 48 px is the norm.** Every tappable element is at least 44 × 44 CSS px with 8 px clearance; tab items are 56 px tall; sticky-bar buttons 52 px; size chips 48 × 48; accordion rows 56 px; chips in the filter row 36 px tall but with 8 px vertical padding in the hit area (use `::before` to extend). Wishlist hearts on cards get a 44 px invisible hit area.
4. **Sheets over modals.** Anything that answers a question about the current page (size, size guide, delivery estimate, filter, sort, bag peek, language) is a bottom sheet with a grabber, dimmed backdrop, swipe-to-dismiss and a Cancel affordance. Full-screen modals are reserved for Search and the image lightbox. Never open a sheet from a sheet; close the first.
5. **Sticky commerce actions, never sticky decoration.** The only fixed elements are the header (56 px, collapses to 44 px wordmark-only on scroll down, returns on scroll up), the tab bar and one contextual sticky bar. Marquees, cookie bars and newsletter prompts are never fixed on phones.
6. **Editorial chapters as vertical scroll with horizontal rails.** Chapters are full-width, 16 px side gutters, stacked. Products inside a chapter travel sideways in a snap rail (`SnapCarousel`) with the next card peeking 24 px so the rail reads as scrollable. Never nest a vertical scroll area inside the page.
7. **Arabic is set, not mirrored.** Amiri body 17 px (18 px on ≥ 400 px wide) with `line-height: 1.85`; Amiri headings 26 / 30 / 36 px; no letter-spacing; no all-caps utilities (`.caps-*` already drop tracking in RTL — also drop the uppercase transform where the Arabic string is used). Arabic button labels 1–2 px larger than the Latin equivalent to balance against Castoro small caps. Prices in Latin digits followed by "ر.ق". Chevrons, carousels, progress steppers and the back affordance mirror; the wordmark, photographs, checkmarks and phone numbers do not.
8. **Safe-area insets everywhere.** `padding-bottom: env(safe-area-inset-bottom)` on the tab bar and sticky bars (already done), `padding-top: env(safe-area-inset-top)` on full-screen overlays (Search, lightbox, drawer), `viewport-fit=cover` in the meta tag, and 16 px gutters that grow to 20 px on devices ≥ 430 px.
9. **Reduced motion is a mode, not an exception.** Under `prefers-reduced-motion: reduce` or Save-Data: no autoplay video (poster instead), no parallax, no word-rise headlines (fade only), carousels still swipe but without momentum easing, the marquee is static. Also honour `navigator.connection.effectiveType` ≠ `4g` by skipping video.
10. **Quiet trust, loudly placed.** Delivery promise ("Same-day in Doha before 2 pm", to be confirmed), returns/exchange policy, COD, Apple Pay, WhatsApp — each appears as a single line in Jost 13 px with a gold hairline icon exactly where the doubt arises: under the price, in the bag, at the payment step.
11. **Back must mean back.** Sheets, filters and the search overlay push a history entry so the Android back button and the iOS swipe-back close them instead of leaving the page; listing pages keep `?page=` and filter params in the URL so Back restores scroll position and state (Baymard: 59 % of sites violate back-button expectations **[secondary]**).
12. **Respect the in-app browser.** Most first visits arrive in the Instagram/WhatsApp in-app browser: no `100vh` (use `svh`/`dvh`), no reliance on `position: fixed` inside transformed parents, no "open in app" nudges, no newsletter pop-up on first visit, phone numbers as `tel:` links, WhatsApp as `https://wa.me/974…?text=` (works in every in-app browser; `whatsapp://` does not).

---

## 4. Page-by-page specification (phones, ≤ 1023 px; wireframe level at 390 × 844)

Conventions: *fold* means what is visible on an iPhone 15-class screen in Safari after the status bar (54 px) and Safari's bottom toolbar (≈ 83 px before it collapses) are subtracted — roughly **390 × 707**, of which the LA EDEL header (56 px) and tab bar (56 px + 34 px home indicator) leave **≈ 560 px** of content on first paint. Numbers are CSS px.

### 4.1 Global chrome

- **Header (56 px, sticky):** leading — hamburger (44 px hit area) opening the *Menu* drawer (categories, New arrivals, Our story, Experience, Size guide, FAQ, Contact, Account, language switch); centre — wordmark (Castoro, 14 px cap height; tap returns home); trailing — language toggle as text ("عربي" on EN, "EN" on AR, 44 px hit area) and account icon. Bag and search are **not** in the header on phones; they live in the tab bar. On scroll down the header shrinks to 44 px and hides the announcement bar; on scroll up it returns.
- **Announcement bar:** one line, Jost 12 px, ivory on green, the delivery promise or the seasonal note (Eid, wedding season). Not sticky. Dismiss with the X for the session.
- **Tab bar (56 px + safe area):** Home · Shop · Search · Wishlist · Bag. Labels 10 px uppercase tracked in EN, 11 px Amiri no tracking in AR (already implemented). Bordeaux badge for counts. Active state Edel Green with a 2 px gold hairline above the icon. Hidden on checkout and order confirmation (already implemented).
- **Sticky bar:** 52 px control + 12 px padding + safe area, sits above the tab bar; appears once the in-flow control it duplicates has scrolled above the viewport (already implemented via `IntersectionObserver`). Contents per page below.
- **Sheet component (new, `src/components/ui/Sheet.tsx`):** detents `medium` (≈ 50 svh) and `large` (≈ 92 svh), 36 × 5 px grabber in `line`, 16 px radius only on the top corners (the one place the rectilinear rule bends, because the OS convention is stronger), backdrop `ink/40`, swipe-down to dismiss, `history.pushState` on open, focus trap, `aria-modal`, returns focus to the trigger.
- **Toasts:** bottom-anchored above the sticky bar, 3 s, "Added to bag · View" with an undo-free design (the bag sheet is one tap away).

### 4.2 Home

**Above the fold (≈ 560 px):**
1. Announcement line (32 px).
2. **Hero chapter, 82 svh** (≈ 580 px of which ~470 px is visible under the header on first paint, so the lower edge and the next chapter's title peek). Full-bleed 3:4 campaign image (`campaign-gold.webp` / `campaign-rose.webp`), gold hairline frame inset 12 px, headline in Castoro 30 px (Amiri 32 px) bottom-aligned at 28 px from the hero's bottom edge, a single hairline button "Discover the collection" (48 px tall, min-width 200 px). Vertical "Doha · Qatar" mark kept but reduced to 10 px. Video variant only under the conditions in §3.9, muted, ≤ 6 s loop, ≤ 1.5 MB, `playsinline`, poster identical to the first frame, a visible pause control (44 px) bottom-trailing.

**Below the fold, in order:**
3. **Occasions rail** ("Dress for the moment"): horizontal snap rail, cards 160 × 213 (3:4), 12 px gap, next card peeks; chips underneath are *not* used — the images are the chips. Eid, Weddings, Evening, Everyday, Bridal guest — the order re-sorted by season (Eid first in the six weeks before Eid; wedding season October–April).
4. **New this week** product rail: 6–8 products, card 172 × 229, name (Jost 13), price (Cormorant numeral 15), heart top-end. "View all" hairline link to `/new-arrivals`.
5. **Editorial chapter**: one full-bleed image (3:4 cropped to 390 × 420), 60-word story in Jost 15 / Amiri 17, one link. This is where the "Details" close-up reel lives on phones: a 3-image horizontal rail instead of the desktop auto-reel.
6. **Collections** (three categories as stacked 390 × 240 images with the title overlaid, not staggered as on desktop).
7. **Service promises** as four 56 px rows with gold hairline icons: same-day Doha delivery, styling by appointment, gift packaging, 14-day exchanges (wording to be confirmed) — each row tappable to its policy page or to WhatsApp.
8. **Newsletter** (the only Bordeaux block), single email field 52 px with the submit inside the field.
9. **Footer** collapsed into accordions (Shop, Service, The House, Legal), social row, "Doha, Qatar · +974 …" tappable, language and currency line.

**Sticky:** header and tab bar only. **Sheets:** none. **Gestures:** horizontal swipe on rails; tap on hero pause.

### 4.3 Shop and category pages (`/shop`, `/[category]`, `/new-arrivals`)

**Above the fold:** page title (Castoro 22 / Amiri 26) with count ("48 dresses"), an optional one-line category note, then the **control row** (48 px, sticky under the header once the title scrolls off): a pill group `Filter (2)` · `Sort: New` on the leading side and a grid-density toggle (2 ↔ 1 column) on the trailing side. Beneath it the **applied-filter chips** row (36 px chips, horizontally scrollable, each with a 44 px-wide × button, plus "Clear all"). Then the grid: **two columns**, 16 px gutters, 12 px gap, card = 173 × 231 image (3:4) + 52 px text block (name on one line, colour on the next in `stone`, price). Four products visible on first paint; a 1-column mode gives one 358 × 477 image per row for "look closer" browsing.

**Cards:** tap anywhere opens the product; heart (44 px hit area, 20 px icon) toggles wishlist with a haptic-like scale tick; a second image on swipe within the card is *not* used (Baymard wants 3+ thumbnails, but on a 173 px card the gesture conflicts with page scroll); instead show two colour swatches under the name if the dress exists in more than one colour (Baymard: 73 % of mobile sites fail to show swatches in list items). No "quick add" — a dress needs a size.

**Filter sheet (large detent):** header "Filter" with Cancel (leading) and "Clear" (trailing); sections as 56 px accordion rows — Occasion, Size (S · M · L as 48 px chips), Colour (swatch chips with names), Price (two inputs, not a slider; Baymard observed 1.9 mm slider handles), Length, Sleeve; each row shows the current selection in `stone`; sticky footer button "Show 23 dresses" (52 px) that updates live. Multi-select inside a facet, AND across facets.

**Sort sheet (medium detent):** radio list — Our edit, Newest, Price low→high, Price high→low. Default "Our edit" (merchandised).

**Loading:** 12 products per page. The first two pages auto-load on scroll (sentinel 600 px before the end), then a "Show more (24 of 48)" button (52 px) appears; every page is a real `?page=n` URL (`history.replaceState`), the footer is reachable, and Back restores position via `scrollRestoration` + stored page count. Skeletons keep the 3:4 box so CLS stays 0.

**Sticky:** header (collapsed), control row, tab bar. **Sheets:** Filter, Sort. **Gestures:** vertical scroll; horizontal scroll on chips only.

### 4.4 Product page (`/products/[slug]`)

**Above the fold:**
1. **Gallery 390 × 520 (3:4)** full-bleed, swipe with snap (`SnapCarousel`), 6-dot indicator plus a "2 / 6" counter in Cormorant numerals bottom-trailing (dots are feedback, the counter is for Arabic readers who may not trust dot direction), tap opens a full-screen lightbox with pinch-zoom and double-tap-zoom (Baymard: users expect both). Image 1 full length, 2 three-quarter back, 3–4 details, 5 on a different colour, 6 in motion if available. A wishlist heart (44 px) sits top-trailing over the image; a share icon (44 px) beside it opens the native share sheet (WhatsApp is the first target on Gulf phones).
2. **Identity block** at y ≈ 536: name Castoro 22 / Amiri 26, colour name in `stone`, price in Cormorant 20 with "QAR" / "ر.ق" (Latin digits), one line in Jost 13 with the delivery promise ("Same-day in Doha · order before 2 pm") — this is the last thing visible before the fold on most phones.

**Below the fold:**
3. **Size row:** label "Size" with a trailing text link "Size guide" (opens a sheet); three 48 × 48 chips S · M · L (placeholder sizes per the catalogue decision), sold-out chips struck through with "Notify me" available after selection; a fit note under the chips ("True to size · Model wears S, 176 cm").
4. **Add to bag** full-width 52 px Edel Green button with the price in the button ("Add to bag · QAR 2,400"). Tapping without a size opens the **Size sheet** (medium detent: the three chips large, size guide link, "Add to bag" in the sheet) rather than showing an inline error.
5. **WhatsApp row:** 48 px, gold hairline icon, "Ask about this dress on WhatsApp" → `https://wa.me/974…?text=` prefilled with "Hello LA EDEL, I'm interested in {name} in {colour}, size {size or '—'}: {url}". Below it, two 13 px lines: "Complimentary exchange within 14 days" and "Cash on delivery and Apple Pay accepted" (wording to confirm).
6. **Accordions** (56 px rows, one open at a time, content in-page — never sub-pages): Details & fit, Fabric & care, Delivery & returns (Doha zones, same-day cut-off, GCC shipping, exchange policy), Styling by appointment (opens WhatsApp or the contact form).
7. **Complete the look** rail (3–4 products), then **You may also like** rail, then **Recently viewed** rail (local storage).
8. Footer (collapsed).

**Sticky bar:** appears when the in-flow Add to bag scrolls above the viewport: thumbnail 40 × 53, name + selected size, "Add to bag · QAR 2,400" (52 px). After adding, the bar's button becomes "View bag" for 3 s. **Sheets:** Size, Size guide (large detent, cm/in toggle, measurement illustration, "Message us for fitting advice"), Delivery estimate (medium; zone select → date), Notify me (medium; phone number with +974 and WhatsApp consent). **Gestures:** swipe gallery, pinch/double-tap in lightbox, swipe-down to close the lightbox.

**Modesty and occasion context:** show sleeve length, neckline and lining in the Details row as the first three attributes; offer the "with the matching cape / sleeves" variant as a swatch when it exists.

### 4.5 Bag

On phones the Bag tab opens a **large-detent sheet** (not a drawer from the side; side drawers conflict with the swipe-back gesture). Header "Your bag (2)" with Close trailing. Line items: 88 × 117 image, name, colour · size, price, a 44 px "Remove" text link and a size-change text link that opens the Size sheet; quantity steppers are hidden for dresses (quantity 1 by default; show "+" only when stock allows). Under the items: a gift toggle row ("Gift wrap · complimentary", "Hide prices on the delivery note"), a collapsed "Promotion code" row, and a 13 px delivery line. **Sticky footer inside the sheet:** subtotal + "Checkout · QAR 4,800" (52 px) and a secondary text row "Prefer to order by message? Continue on WhatsApp" (prefilled with the bag contents). Apple Pay button above Checkout when available (`canMakePayments`). The `/bag` page remains for deep links and desktop; it reuses the same list and the existing `StickyBar`.

### 4.6 Checkout

**Structure:** one page, guest by default, no password step (an account can be created on the confirmation page — Baymard: 56 % don't). Progress line at the top: "Contact — Delivery — Payment" as three gold dots with the current one filled; the bar reads right-to-left in Arabic. **Order summary** is a collapsed 56 px row under the header: "2 items · QAR 4,800 ▾" that expands to the line items; the total is therefore always visible (Baymard: 33 % hide it). Tab bar hidden (already implemented); the **sticky bar** is "Place order · QAR 4,800" at the bottom (already implemented) and is disabled with a reason until the current step is valid.

**Express first:** Apple Pay button (and Google Pay on Android) immediately under the summary, then "or continue below".

**Step 1 — Contact (open by default):** phone (`type="tel"`, `+974` prefix fixed, 8-digit validation, `autocomplete="tel"`), email (`inputmode="email"`), a checkbox "Send order updates on WhatsApp" (default on). Labels above fields, 16 px minimum font size (prevents iOS zoom), 52 px fields, adaptive error text under the field.

**Step 2 — Delivery:** Country fixed to Qatar with a link to change; address as Qatar expects — Zone (numeric, with autocomplete), Street, Building, Floor/Unit, Landmark, and a "Pin on map" button (Namshi pattern) that fills zone/street; address lookup via a provider when available (Baymard: 54 % lack it). Delivery option cards (44 px radios, cost and date on every card): Same-day Doha (cut-off time shown), Next-day Doha, GCC courier; evening windows during Ramadan. "Deliver as a gift" repeats the bag toggles.

**Step 3 — Payment:** radio rows — Apple Pay (if not used above), Card (number field auto-spacing, `autocomplete="cc-number"`, camera scan on iOS), Cash on delivery (note the amount to prepare and that the courier carries a card terminal if true), Tabby/Tamara later if adopted. Billing = delivery by default.

**Confirmation:** order number large, delivery date, a "Save to WhatsApp" link, "Create an account to track and exchange" with one password field, and the styling-appointment invitation. Hide the tab bar here too (already implemented).

**Keyboard behaviour:** the sticky bar hides while a field is focused (the keyboard takes ~40 % of the viewport) and returns on blur; "Next" on the keyboard moves to the next field; the step's own "Continue" button sits in flow directly after the last field so it is visible above the keyboard.

### 4.7 Search

The Search tab opens a **full-screen overlay** (not a sheet): a 52 px field with the magnifier inside, autofocused with the keyboard open, a visible "Search" submit button at the trailing end of the field (Baymard: 27 % of sites omit it) and "Cancel" above it. Placeholder states the scope: "Search dresses, colours, occasions". Before typing: **Recent searches** (with "Clear"), **Occasions** chips (Eid, Wedding guest, Evening, Everyday, Bridal), **Colours** chips (swatches), and a four-product "Trending now" rail. While typing: suggestions grouped as *Dresses*, *Colours*, *Occasions* with the typed substring in green; typo tolerance and Arabic/Latin synonyms (e.g. "فستان سهرة" ↔ evening dress; "abaya-friendly", "long sleeve"). Results render in the overlay as the 2-column grid with the same Filter/Sort row; Enter navigates to `/shop?q=` so results are shareable. Empty state: "Nothing for '…' yet — ask us on WhatsApp" plus the occasions chips.

### 4.8 Account

Phone-first and minimal: sign in by phone number + one-time code (SMS, with WhatsApp OTP as a later option) rather than password; the magic-link email as fallback. The account page is a list of 56 px rows: Orders (with the most recent order's status inline), Track an order (works without login: order number + phone), Addresses, Wishlist, Appointments, Language (عربي / English), Contact us, Sign out. Orders open as full pages with a progress line and "Need help with this order? WhatsApp" prefilled with the order number. Exchanges start from the order page with a size picker sheet.

### 4.9 Wishlist

Two-column grid identical to the shop grid; each card carries the remembered size if one was chosen and a 44 px "Add to bag" text button under the price (opens the Size sheet when no size is stored). Header actions: "Share list" (native share sheet, WhatsApp first; useful for gifting and family approval, which is how many dress purchases are decided in Doha) and "Clear". Guest wishlists live in local storage and merge on sign-in. Empty state: a 3:4 image, "Save the dresses you are considering", and the New arrivals rail.

### 4.10 Content pages (About, Experience, Size guide, FAQ, Contact, Policies)

- Reading column 358 px, Jost 16 / Amiri 18, line-height 1.6 / 1.85, measure never over 70 characters.
- **About / Experience:** chapters of image + 60–90 words; one quote in Cormorant italic; the "Styling by appointment" block ends with a WhatsApp button.
- **Size guide:** a cm/in segmented control, a 3-column table (S / M / L × bust / waist / hips / length) that never scrolls horizontally, a "How to measure" illustration, the fit note vocabulary ("true to size", "runs small"), and "Message us for fitting advice" → WhatsApp. The same content is what the product-page Size guide sheet shows.
- **FAQ:** accordions grouped by Delivery, Exchanges, Payment, Fittings; each answer ends with the relevant policy link.
- **Contact:** tap-to-call, WhatsApp, email, boutique address with a map link, hours in Doha time; the form has four fields and a WhatsApp alternative above it.
- **Policies:** same reading column, a sticky in-page jump list is *not* used; a short summary box at the top (three bullet promises) precedes the legal text.

### 4.11 404 and error states

Wordmark, "This page has moved on, like last season's hem" (EN) / an equally light Arabic line, a search field (52 px, submit inside), three hairline links (New arrivals, Evening dresses, Our story) and the WhatsApp row. No image heavier than 60 KB. Network errors inside sheets show inline retry; a lost checkout session restores the bag from local storage.

---

## 5. Measurable targets and QA checklist

### 5.1 Targets (75th percentile, mobile, field data via CrUX / web-vitals beacon; lab via Lighthouse 12 mobile preset, "Slow 4G", Moto G4-class throttling)

| Metric | Target | Threshold we must never cross | Where it matters most |
|---|---|---|---|
| LCP | ≤ 2.0 s | 2.5 s (Google "good") | Home hero, listing first image, product gallery image 1 |
| INP | ≤ 150 ms | 200 ms | Filter apply, size chip tap, add-to-bag, sheet open |
| CLS | ≤ 0.05 | 0.1 | Listing "Show more", font swap, sticky bar appearance (must not push content), announcement bar |
| TTFB | ≤ 600 ms from Doha | 800 ms | All pages; serve from a Middle-East-adjacent edge region and cache HTML for anonymous visitors |
| Lighthouse mobile — Performance | ≥ 85 | 75 | Home, Listing, Product |
| Lighthouse mobile — Accessibility | ≥ 95 | 90 | All |
| Lighthouse mobile — Best practices / SEO | 100 | 95 | All |
| Tap-target compliance | 100 % of interactive elements ≥ 44 × 44 CSS px with ≥ 8 px spacing (Lighthouse "tap targets" audit + manual) | 0 failures | Cards, chips, dots, accordion rows, footer links |
| Hero image weight | ≤ 120 KB AVIF at 780 × 1040 (2×) | 180 KB | Home, category headers |
| Product gallery image | ≤ 90 KB AVIF at 780 × 1040 | 140 KB | PDP |
| JavaScript per route | ≤ 180 KB gzipped on PDP, ≤ 150 KB on listing | 250 KB | Next.js route bundles |
| Fonts | Castoro + Jost + Amiri subsets, ≤ 160 KB total, `font-display: swap` with `size-adjust` to prevent CLS | — | All |
| Arabic text size | Body ≥ 17 px, line-height ≥ 1.8; buttons ≥ 16 px | — | AR locale |
| Video | ≤ 1.5 MB, ≤ 6 s, muted, poster present; never on reduced-motion / Save-Data / non-4g | — | Home |
| Checkout fields | ≤ 9 visible fields for a Doha delivery (Baymard average is 11.3) | 12 | Checkout |

### 5.2 Phone QA checklist (run on a real iPhone 13/15 in Safari **and** in the Instagram in-app browser, and on a mid-range Android in Chrome; both locales)

**Chrome and navigation**
- [ ] Tab bar visible on every page except checkout and confirmation; active state correct; badges update after add-to-bag and wishlist.
- [ ] Header collapses on scroll down, returns on scroll up; wordmark tap goes home; language toggle keeps the current path and scroll position where possible.
- [ ] Menu drawer opens from the leading edge in EN and the trailing edge in AR; swipe-back/Android back closes it instead of navigating.
- [ ] Every sheet: grabber present, swipe-down closes, backdrop tap closes, focus returns to the trigger, Android back closes it, `aria-modal` announced, no sheet opens over another.
- [ ] Safe areas: nothing hidden behind the home indicator or Dynamic Island in portrait; full-screen overlays pad the top.
- [ ] No horizontal page scroll at 320, 360, 375, 390, 412 and 430 px widths.

**Home**
- [ ] Hero LCP image is the first `<img>` in the HTML with `fetchpriority="high"` and a `<link rel="preload">`; video (if any) has a poster and a visible pause control; under reduced motion the poster shows and the marquee is static.
- [ ] Rails snap, the next card peeks, and the rail does not hijack vertical scroll; rails mirror in AR.
- [ ] Service promises and WhatsApp reachable within three screens of scrolling.

**Listing**
- [ ] Control row sticks under the header; Filter count and Sort label reflect state; applied chips removable one by one; "Clear all" present.
- [ ] Two columns at ≥ 360 px, one column at 320 px; images 3:4 with reserved space (CLS 0 on load and on "Show more").
- [ ] "Show more" updates `?page=`; Back from a product restores scroll position and loaded pages; filters survive reload via URL.
- [ ] Heart on card has a 44 px hit area and does not open the product.

**Product**
- [ ] Gallery swipes, dots and counter update, lightbox pinch and double-tap zoom work, swipe-down closes lightbox; images lazy except the first.
- [ ] Price, delivery line and size chips visible before scrolling on a 390 × 844 screen; add-to-bag with no size opens the Size sheet; sold-out sizes show Notify me.
- [ ] Sticky bar appears only after the in-flow button leaves the viewport, hides while the keyboard is open, never overlaps the toast.
- [ ] WhatsApp link opens with the prefilled message in Safari, Chrome and the Instagram in-app browser (`https://wa.me/`, not `whatsapp://`).
- [ ] Accordions keep content in-page; no sub-page navigation for Details/Delivery.
- [ ] Share sheet opens with product title and image; OG tags verified by sharing to WhatsApp (card preview shows 3:4 image, title, price).

**Bag and checkout**
- [ ] Bag sheet shows subtotal and Checkout without scrolling for two items; gift toggles persist to checkout.
- [ ] Apple Pay button appears only when `canMakePayments()` is true; Google Pay on Android.
- [ ] Total visible at every step; order summary expands/collapses; progress indicator mirrors in AR.
- [ ] Phone field keyboard is numeric, +974 fixed; card field auto-spaces; errors are specific ("Zone numbers in Qatar have two digits"), announced to screen readers.
- [ ] Keyboard does not cover the "Continue" button; "Place order" disabled state explains why.
- [ ] COD shows the amount to prepare; same-day cut-off and date shown on the delivery option.
- [ ] Confirmation reachable by refresh; "Save to WhatsApp" works; account creation optional.

**Search**
- [ ] Opens full-screen with keyboard; Cancel and the submit button visible; recent searches clearable; Arabic queries return Arabic names; Enter navigates to a shareable URL.

**Arabic / RTL**
- [ ] `<html lang="ar" dir="rtl">`; all chevrons, carousels, progress and steppers mirror; wordmark, photos, checkmarks, phone numbers and prices do not.
- [ ] Amiri loads only on AR; body 17–18 px / 1.85; no letter-spacing or uppercase on Arabic strings; buttons not clipped at 1–2 px larger sizes.
- [ ] Numerals: prices and order numbers in Latin digits; "ر.ق" after the number; dates in the locale format.
- [ ] Mixed-script lines (brand name inside Arabic sentence) render with correct bidi isolation (`unicode-bidi: isolate` on inline Latin spans).

**Accessibility and motion**
- [ ] VoiceOver and TalkBack: tab bar announced as navigation with current page; sheets announced; gallery announces "image 2 of 6"; sizes announce availability.
- [ ] Dynamic Type / Android font scale at 130 %: no clipped labels in the tab bar, chips or sticky bar.
- [ ] Contrast: gold text on ivory uses `gold-ink`; stone on ivory ≥ 4.5:1; focus rings visible on external keyboard.
- [ ] Reduced motion: no autoplay, no parallax, no word-rise; durations ≤ 200 ms.

**Performance**
- [ ] Lighthouse mobile on Home, Listing, Product meets §5.1; CrUX p75 reviewed monthly.
- [ ] No render-blocking third-party script before LCP; analytics deferred; fonts preloaded with `crossorigin`.
- [ ] Images served as AVIF with WebP fallback at exact 2× sizes (`sizes="(max-width: 1023px) 50vw"` on cards, `100vw` on heroes).
- [ ] Offline/poor network: skeletons keep layout; retry affordances in sheets; the bag survives a reload.

---

## 6. Sources

### 6.1 Pages fetched and read on 30 Nov 2026 (iPhone Safari user agent)

- Ounass Qatar — `https://www.ounass.qa/` (200), `https://ar.ounass.qa/` (200); category pages `https://www.ounass.qa/women/clothing/dresses/` and `https://ar.ounass.qa/women/clothing/dresses/` returned HTTP 429 and then a Cloudflare challenge.
- Namshi Qatar — `https://www.namshi.com/qatar-en/`, `https://www.namshi.com/qatar-ar/`, `https://www.namshi.com/qatar-en/women-dresses/`, `https://www.namshi.com/qatar-en/buy-dress-midi-wrap/p/` (all 200; product data client-rendered).
- Valentino — `https://www.valentino.com/en-qa/`, `https://www.valentino.com/en-qa/women/ready-to-wear/dresses/` (200).
- Elie Saab — `https://www.eliesaab.com/` (200); `/en/` paths returned 404.
- Shein — `https://m.shein.com/`, `https://www.shein.com/` (200).
- Mytheresa — `https://www.mytheresa.com/qa/en` (404 shell), `https://www.mytheresa.com/int_en/` (bot-check page).
- Brunello Cucinelli — `https://www.brunellocucinelli.com/en/` (corporate site, 200).
- Blocked (403 / challenge / JS shell / connection refused): `https://www.net-a-porter.com/en-qa/`, `https://www.farfetch.com/qa/`, `https://www.zara.com/qa/`, `https://shop.mango.com/qa/en`, `https://www.ssense.com/en-qa`, `https://www.theoutnet.com/en-qa/`, `https://www.loropiana.com/en/`, `https://www.aritzia.com/intl/en/home`, `https://www.thereformation.com/`.
- Apple Human Interface Guidelines (Markdown editions) — `https://developer.apple.com/design/human-interface-guidelines/tab-bars.md`, `…/layout.md`, `…/sheets.md`, `…/searching.md`, `…/right-to-left.md`, `…/motion.md`, `…/accessibility.md`.
- Baymard Institute — `https://baymard.com/blog/mobile-ux-ecommerce`, `https://baymard.com/blog/mobile-ecommerce-checkout-forms`, `https://baymard.com/blog/how-to-design-applied-filters`, `https://baymard.com/blog/current-state-product-list-and-filtering`, `https://baymard.com/blog/mobile-design-limitations`, `https://baymard.com/blog/mobile-app-ux-trends`, `https://baymard.com/blog/current-state-of-checkout-ux`, `https://baymard.com/blog/checkout-form-fields`, `https://baymard.com/research-articles/mobile-commerce-design`, `https://baymard.com/research-articles/truncation-design`.
- web.dev — `https://web.dev/articles/vitals`, `https://web.dev/articles/inp`, `https://web.dev/case-studies/farfetch`.
- Material 3 — `https://m3.material.io/components/bottom-sheets/guidelines`, `https://m3.material.io/components/navigation-bar/guidelines` (JavaScript shells; content taken from secondary summaries).

### 6.2 Secondary sources (search summaries, not fetched in full)

- Baymard: "Always Use Thumbnails / mobile image gestures" (swipe near-universal, dots used as fallback, dots on 75 % of mobile sites); "4 Design Patterns That Violate Back Button UX Expectations" (59 %); "Apparel: 5 best practices" (13 % of mobile sites give sufficient sizing information; size guide beside the selector; dropdown sizes get missed); guideline #2572 "Applied filters on mobile"; "Phone Number UX" (39 % don't explain why phone is required).
- Google Android accessibility help — 48 dp touch targets; Material density guidance — 48 × 48 dp with 8 dp spacing; SAP Fiori for Android summary of the M3 navigation bar (3–5 destinations).
- Smashing Magazine, "The Thumb Zone" (2016) and A List Apart "How We Hold Our Gadgets" (Hoober, 2013) — 49 % one-handed, ~75 % thumb-driven.
- DataReportal "Digital 2025: Qatar" and "Digital 2026: Qatar" — social identities 2.59 M (Jan 2025) / 2.95 M (Oct 2025); 4.82 M mobile connections.
- MacRumors / AppleInsider (Aug 2021) and Gulf Times / The Peninsula (June 2025) — Apple Pay launch in Qatar (QNB, Dukhan) and QCB Himyan support.
- Gulf Business citing Checkout.com (May 2024) — MENA COD preference 41 % → 20 %; Mordor Intelligence / Verified Market Research — COD remains a Qatari habit (no percentage given).
- Ounass "About us" and App Store listing — 2-hour Dubai delivery, express delivery to Qatar; App Store review complaint about COD refunds as store credit.
- Screensdesign and Uxcel teardowns of the Farfetch app (Home · Shop · Designers · Wishlist · Me; "Refine" sheet); Pratt IxD critiques of the Shein, SSENSE and Zara apps; uxmatters Zara usability audit (2023); Econsultancy on Zara's fixed add-to-basket block.
- Retail Touchpoints / Internet Retailing (2021) — Elie Saab D2C relaunch on Shopify Plus with Astound; eliesaab.com ready-to-wear page copy on complimentary shipping, extended returns, click-and-collect and fashion-advisor appointments.
- Glossy (Dec 2025) and Retail Boss — Aritzia app launch; Fast Company (2026) — Moncler redesign metrics (company-reported); Commarts — Brunello Cucinelli mobile-first scroll site.
- WhatsApp Business success stories (6thStreet), Infobip (Alyasra Fashion), Entrepreneur ME — WhatsApp as a GCC commerce channel (vendor-reported).
- W3C Arabic Layout Requirements (alreq) and Material bidirectionality guidance — logical properties, mirroring rules.

### 6.3 Internal references

- `docs/DOHA_MARKET_AND_DESIGN_STUDY.md` §4 (customer expectations: Arabic, WhatsApp, COD, delivery precision, gifting).
- `docs/DESIGN_SYSTEM.md` (tokens, `.caps-*`, logical properties, Amiri `--leading-arabic: 1.85`).
- `docs/MOTION_GUIDELINES.md` (reduced-motion path).
- `src/components/mobile/TabBar.tsx`, `StickyBar.tsx`, `SnapCarousel.tsx`; `src/components/layout/MobileNav.tsx`, `SearchOverlay.tsx` — the scaffolding this specification builds on.
