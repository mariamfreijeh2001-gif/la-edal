# LA EDEL — QA Report

Date: 2026-12-01 · Branch `claude/blissful-archimedes-nuimiz` · Production build (`next build`) measured locally.

## 1. Automated gates

| Check | Result |
|---|---|
| `npm run typecheck` (TypeScript strict, no `any`) | pass, 0 errors |
| `npm run lint` (ESLint, Next core-web-vitals) | pass, 0 warnings |
| `npm test` (vitest: catalogue filters/search, colour×size stock, order pricing from catalogue, stock rejection, totals) | 9 / 9 pass |
| `npm run test:e2e` (Playwright, desktop Chrome + Pixel 7, serialised: locale direction, real 404s, size gate → bag drawer → guest checkout with gift message → confirmation, Arabic prices and RTL) | 8 / 8 pass |
| `npm run build` | pass |

## 2. Lighthouse (local production build, headless Chromium)

Mobile (default throttling) · Desktop preset. SEO is capped by the intentional `noindex` until `NEXT_PUBLIC_ALLOW_INDEXING=true`; every other SEO audit passes.

| Page | Perf mobile | Perf desktop | A11y | Best practices | LCP mobile | CLS |
|---|---|---|---|---|---|---|
| Home `/en` | 88–99 across runs (final run 95) | 99 | 100 | 100 | 1.1 s (some runs 3.5–4 s, see note) | 0 |
| Home `/ar` | 77–95 across runs (bimodal) | 99 | 100 | 100 | 1.1 s or 4.4–4.7 s (see note) | 0 |
| Shop `/en/shop` | 99 | 99 | 100 | 100 | 0.9 s | 0 |
| Product `/en/products/elodie-dress` | 100 | 100 | 100 | 100 | 0.9 s | 0 |

Note on the bimodal home-page result: the LCP element is the hero image in every run and its measured request timings total under 0.5 s. Lighthouse's simulated throttling places the image paint either before or after the hydration task in the trace, which the simulation reports as 1.1 s or about 4.5 s. Real-device Core Web Vitals (field data) should be used as the acceptance measure once the site is live; the remaining lever is reducing hydration work on the home page (the collection ring and hero depth planes are the largest client components).

Total transfer on the mobile home page: 463 KB English, 682 KB Arabic (Amiri, subset to Arabic and basic Latin, 118 KB). Scripts: 136 KB; three.js never loads on phones.

## 3. Manual verification

Screens reviewed in English and Arabic at 1440×900 and 390×844: home (seven chapters, entrance curtain once per session, ring, 3D reveal and its CSS fallback), shop and categories with filters, product page (colour×size interplay, zoom, "what arrives"), bag drawer and page, checkout (validation, delivery and payment choices, gift message), confirmation, tracking, account, wishlist, about, experience, contact, FAQ, size guide, policies, 404, admin (login, dashboard, products, orders, content, settings), design-system preview.

## 4. Independent reviews

Four read-only reviews ran against the production build (`docs/reviews/`). Everything fixable in code was fixed and re-verified; items needing the business are listed as deferred.

| Review | Findings | Fixed in this delivery | Deferred |
|---|---|---|---|
| Design director (`DESIGN_REVIEW.md`) | 1 blocker, 11 major, 10 minor, 5 polish | Policy-page rendering (blocker); numerals off faces; tilted stamps, marquee, hero rail/eyebrow monogram/seal shadow and idle motion removed; services as hairline row; ivory collection headers; gold reserved for the primary action; sticky gallery; mobile card type; Arabic body 17 px and one Amiri display scale; Arabic-Indic numerals; no card stagger; header/menu shadows removed; accordion single accent; breadcrumbs collapse on phones; equal-width stacked CTAs; demo notices behind a flag; one footer mark; experience stage retitled; 3D seal below the wordmark | Filter sidebar as swatch grid; still-image mobile fallback for the reveal; About page pull-quote band; lid-interior texture; mega menu with image column |
| Customer journey (`CUSTOMER_REVIEW.md`) | 8 major, 19 minor | Buy Now without drawer; forms keep values and focus the first error; phone header icons; policy pages; Arabic search normalisation; Arabic-Indic phone digits; language switch keeps filters and is visible on phones; capped-add message and "Only N left"; one toast at a time; search clear button; hyphen-insensitive tracking; newsletter inline validation; price filter bounds; `/fr/*` redirect; account placeholder removed; line-item wrapping; shop copy consistent with policy; hero word spacing | Contact channels, delivery promise and policies (business); search synonyms and occasion tags; active-filter chips; per-product length; React hydration warning on home (console only; investigate with a dev build) |
| Engineering and security (`ENGINEERING_SECURITY_REVIEW.md`) | 1 critical, 1 high, 8 medium, 18 low | RPC privileges revoked from anon (migration 0007); public order projection for tracking; rate limits on every public write path and search; provider errors handled; login throttle keyed by client with timing-safe compare; 32-char secret in production; CSP, HSTS, no `X-Powered-By`; secure last-order cookie; CSV quoting; stock returned once on cancel/refund; `getOrderById`; status filter validated; crypto-random ids; transactional product save (migration 0008); unused-insert and public-read RLS tightened; stale admin strings; Playwright path from env; order line cap | Shared rate-limit store for multi-instance hosting; unused cart/wishlist tables; `LOG_LEVEL` and PostgREST detail redaction; admin stock-return on `refunded` after shipping (policy decision) |
| SEO and content (`SEO_CONTENT_REVIEW.md`) | 6 high, 11 medium | Hero H1 word spacing; sitemap without noindex pages, with x-default and real lastmod; FAQ rich data gated on indexing; product JSON-LD absolute images, colourways, `inLanguage`; breadcrumb includes current page; contact and size-guide titles without doubled brand; contact meta no longer promises unconfirmed channels; Arabic result counts; `Vary` on the language redirect | Placeholder content gate (product copy, fabrics, policies, contact) before indexing; product descriptions and titles per strategy §5.2; "(sample imagery)" alt suffix until real photography; category H1 with place; Eid and Wedding Guest edits; Amiri preload on Arabic pages |

## 4a. Observations

- The local Next image optimiser once left a request for a product thumbnail unanswered while two browser profiles loaded the same cold page in parallel; it cleared on restart and could not be reproduced with sequential or concurrent `curl`. Image formats are now WebP only (AVIF encoding was the slow path) and the e2e suite runs serialised. On Vercel the optimiser is a separate service; self-hosted deployments should monitor `/_next/image` latency.
- Running `next dev` against the same `.next` directory as a running production server corrupts the served assets; use a separate `distDir` or stop the server first.

## 4b. Phone programme (30 November 2026)

The phone experience was redesigned as its own product after the desktop delivery (`docs/MOBILE_STUDY.md`): tab bar, bottom sheets, sticky commerce bars, swipe gallery, snap rails, collapsible checkout summary, static responsive image pipeline.

| Page (Lighthouse mobile, local production build, final) | Perf | A11y | Best practices | LCP | CLS | Transfer |
|---|---|---|---|---|---|---|
| Home `/en` | 99 | 100 | 100 | 1.2 s | 0 | 775 KB |
| Home `/ar` | 77–99 across runs (bimodal, see note in §2) | 100 | 100 | 1.2 s or 5.0 s | 0 | 896 KB |
| Shop `/en/shop` | 99 | 100 | 100 | 1.2 s | 0 | 502 KB |
| Product `/en/products/elodie-dress` | 88–100 across runs | 100 | 100 | 0.9–3.6 s (the simulation sometimes picks the H1, painted after hydration, as the LCP element) | 0 | 439 KB |
| Checkout `/en/checkout` (empty bag) | 92 | 98 | 100 | 3.2 s | 0 | 312 KB |

Measured with a Playwright layout-shift observer on a Pixel 7 profile, the checkout with an item in the bag has CLS 0.000 (the line items wait for hydration behind a same-height skeleton).

Phone e2e journey (Playwright, iPhone/Pixel profile): tab bar present, size sheet from the sticky bar adds to the bag, filter sheet leaves a removable chip, Back closes a sheet, checkout summary toggles, sticky place-order submits to the confirmation page. The suite resets the demo store before each run (`tests/e2e/global-setup.ts`) so repeated test orders never sell the catalogue out.

### Phone reviews and resolution

| Review | Findings | Fixed | Deferred |
|---|---|---|---|
| Mobile design director (`MOBILE_DESIGN_REVIEW.md`) | 1 blocker, 11 major, 13 minor, 5 polish | Drawers portalled to `<body>` (the sheet was positioned against the blurred toolbar); tab-bar active state; the invalid `[dir=rtl]_&:` variant replaced by `rtl:` in 18 files (every Arabic override written that way had been a no-op); Arabic typography moved out of the base layer so it wins over `font-display`; header 64 px and one-line announcement bar; hero 82 svh so the next chapter peeks; listing header shows products on the first screen; home chapter rhythm tightened; sticky bar only after the control has scrolled past, inert while hidden, hidden while typing; 44 px floor on size chips, filter and sort controls, chips, stepper, menu links, card hearts; 16 px inputs on phones; toast moved to the top on phones; bag as a bottom sheet with grabber; size-sheet CTA disabled until a size is chosen; search field in the body face with a submit button and safe-area padding; full-bleed gallery; rails aligned to the gutter | Sort as a sheet; swipe-down to dismiss sheets; price in Cormorant; still-image reveal fallback; share and counter on the product page; landscape product layout |
| Mobile customer (`MOBILE_CUSTOMER_REVIEW.md`) | 1 blocker, 11 major, 22 minor | Filter sheet (blocker); Back closes sheets, drawers, the search overlay and the lightbox; newest dresses one swipe under the hero; products on the first screen of listings; search synonyms, recent searches, category names in the index, hamza-insensitive Arabic matching, query chip; newsletter keeps the typed email; price facet hidden while every price is equal; visible in-flow total and place-order block on phones; 16 px inputs | Typo tolerance in search; pinch-zoom in the lightbox; Arabic-Indic dates on the confirmation; dismissible announcement bar; express payment and a progress line in checkout (payments are not connected) |

## 4c. Design-system reform (1 December 2026)

The owner judged the site "AI-looking" and the phone experience unacceptable. Three research reports (`docs/research/`) and a phone audit led to design system v2 and a reform of the storefront:

- Shell: one header on every device (menu, wordmark, search, bag; wishlist and account in the menu on phones); the phone tab bar, the announcement bar's gold text and the splash loader are gone. Any page adds at most one sticky action.
- Home: hero (one line, one link, three cross-fading views on desktop only), new arrivals, the three collections on a 7/5 split, occasions, one campaign image, the green box, service rows, newsletter band. About 6,500 px on a phone, down from 10,600.
- Product: 7/5 split with a stacked gallery; name, price, named colour, size buttons with the size guide beside them, one Add to bag, wishlist as text, accordions, packaging as a small photograph and a line. Quantity moved to the bag; Buy now removed.
- Cards: photograph, name, price, colour count. No pills, circular buttons or swatches.
- Type: Castoro Titling for capitals ≥ 20 px, Castoro for editorial text, Jost at 14 px desktop / 15 px phone, Amiri 16 px / 1.8 and Noto Kufi Arabic for Arabic headings; tracking only on 11–12 px caps; tabular numerals.
- Decoration retired: gold rules, gold frames, monogram watermarks and placeholders, textures, marquee, hero depth planes, collection ring, numbered chapters, staggered menu motion; shadows ≤ 4 %; feedback 150 ms, reveals 600 ms, nothing loops.
- Copy rewritten in both languages against the banned-word list in `docs/research/ANTI_GENERIC_DESIGN_RESEARCH.md` §4: sentence case, fabrics and cuts named, buttons are verbs, hedges kept.

Gates after the reform: typecheck 0 errors, lint 0 warnings, vitest 9/9, Playwright 9/9 (the phone journey now checks that no tab bar exists and that the single sticky bar opens the size sheet), `next build` pass.

## 4d. Interactive layer (1 December 2026, later the same day)

The owner asked for heroes at the level of the best houses, modern and interactive, with 3D, and sent a scroll-driven product hero as the reference. Built: the home hero as a three-act scroll stage with the gown turning in the round on a WebGL plane (drag, scroll, pause, view labels, reduced-motion poster, no-WebGL fallback), the collection ring and the scroll-driven 3D packaging reveal back on the home page, photograph heroes on shop, category and about pages, a hover lens on product galleries, pointer labels and magnetic buttons on fine pointers, and CSS scroll-driven reveals. Verified in headless Chromium with WebGL: the stage reaches act 03 at 81 % scroll on desktop and the callouts are clickable; no console errors; vitest 9/9, Playwright 9/9. Lighthouse figures for this build are in §4e.

The three-act hero was then withdrawn the same day at the owner's request ("no need for three, one is good; generate one that fits"): the home hero is now a single photograph generated for the frame (wide for desktop, tall for phones), with only a scroll push-in and pointer drift. The collection ring was withdrawn too, after eight rounds with the owner the three collections sit on Edel Green as three arches with the middle one set higher (the title and a line below in ivory, then the link and the count), the occasions are four cards (a 3:4 photograph with the title, the line and a Shop link set on its lower edge over a green shade, the number in the corner; four across, two on tablets, a rail on phones; the selector showcase was too big on wide screens and was dropped), placed after the green box, and the page runs ivory, green, ivory, green, ivory, green so no two neighbours share a ground, the services are the first build's hairline grid with gold-ringed icons and serif titles, and product cards gained a quick add (sizes on hover; a link to the quick view on touch screens). Gates after these changes: typecheck 0, lint 0, vitest 9/9, Playwright 9/9, `next build` pass.

## 4e. Lighthouse after the reform (mobile, local production build)

| Page | Perf | A11y | Best practices | Simulated LCP | Observed LCP (trace) | CLS | Transfer |
|---|---|---|---|---|---|---|---|
| Home `/en` | 79–84 | 97 | 100 | 4.5 s | 0.53 s | 0 | 772 KB |
| Home `/ar` | 75 | 97 | 100 | 4.9 s | not sampled | 0.003 | 1,084 KB |
| Shop `/en/shop` | 80–82 | 96 | 100 | 4.8–5.2 s | 0.55 s | 0 | 798 KB |
| Product `/en/products/elodie-dress` | 99 | 96 | 100 | 0.9 s | 0.9 s | 0 | 789 KB |

The home and shop figures are the simulation artefact already described in §2: the trace shows the LCP image requested at about 50 ms, received at about 90 ms and painted at about 530 ms (an "element render delay" of 460 ms while the main thread hydrates), which the throttled simulation stretches to 4.5 s. A Playwright `PerformanceObserver` on an iPhone 13 profile measures the same pages at 0.56 s (home) and 0.20 s then 0.56 s (shop, first and final candidate). Two things were changed on the evidence: product cards no longer fetch their hover image on phones (one image per card, 1,242 KB to 798 KB on the shop page) and the first card image and hero frame decode synchronously. Accessibility dropped from 100 to 96–97 on three pages; the audits should be read and fixed in the next round. Field data remains the acceptance measure.

## 5. Known limitations

- Payments are not connected; every order is a flagged test order. Transactional email is not connected.
- Product photography, prices, fabrics, policies, delivery fees and contact details are placeholders awaiting the business (flagged in the interface as sample or "to be confirmed").
- Eid and Wedding Guest seasonal edits from the SEO strategy are specified but not built.
- Supabase row types are hand-written from the migrations; regenerate with `supabase gen types` once a project is linked.

### 4f. Phone pass on the components (1 December 2026)

Every home component and the shop, product, menu, search, filter sheet, size sheet, bag, checkout and about pages were walked at 390 px. Four changes came out of it: the product card caption is a left-aligned stack (name, then price with the colour count, then "Add to bag" on touch screens) instead of four items fighting in a narrow column; the size sheet on a product page opens clean, with the "please select a size" line reserved for the in-flow panel on wide screens; the four services stack as a compact icon list on phones instead of four tall boxes; and all four footer groups collapse the same way, with no grid gap between them. The collections rail, the occasion cards, the campaign, the green box, the newsletter and the menu were left as they were.

### 4g. Phone-native home sections (1 December 2026)

The owner pointed out that the phone home page was the desktop grid squeezed into swipe rails with cards cut off at the edge. The home sections now have their own phone layouts, with the desktop page unchanged: new arrivals are two by two, so all four are in view; the three collections are three full-width landscape banners stacked, each with its title and count set on the picture and a chevron, using the landscape photographs (the arches with the portraits remain from md up, art-directed through one `<picture>` so a phone downloads one image per collection); the occasions are two-by-two tiles with the title on the picture and the line kept for tablets and up; section openers put the title and its link on one row, with the aside under them on phones. No rails remain on the home page.

### 4h. Our story rebuilt, a collections page, clickable header words (1 December 2026)

"Our story" is now told in chapters, each with a phone layout of its own: a photograph and a title (art-directed, the portrait on phones); one statement; the house (a photograph, two paragraphs, and what it makes as a hairline list with counts); the shapes and the fabrics as a numbered specimen on deeper ivory; the three colours as swatches with their hex and their role; the fit (S, M and L large on a hairline grid, the size guide link); Doha's calendar on green; the box; a close with the wordmark and two buttons. No business fact was added: the copy restates what the dictionaries already said, and the "once it is live" hedges stay. A `/collections` page now exists (the three collections as wide photographs with counts, then new arrivals and the packaging), and in the header the words "Dresses" and "Collections" are links (to the shop and to the collections page) with the chevron opening the menu, so both are clickable as the owner asked. The sitemap lists the new page.

### 4i. Our story, second pass: photographic chapters and a hero that fits every screen (1 December 2026)

The owner rejected the list-built chapters (shapes and fabrics as numbered rows, the colours as swatches, which also failed to paint on desktop, the fit as three letters, the calendar as rows) and asked for the hero to fit the screen. The chapters are now photographic: what we make as three wide picture tiles; each shape and each fabric shown on a dress from the catalogue (sample photography, mapped by index to the dictionary lists); the three colours as photographs of the garment bag, the bordeaux detail and the wax seals, each with its swatch, hex and role; the fit as the S, M and L rows of the shared reference chart (`src/config/size-chart.ts`, also used by the size guide) with its hedge; Doha's calendar as four wide picture tiles on green. The hero is a split: from lg the photograph column is exactly one screen tall (capped at 960 px) and the whole gown is contained in it, so nothing is cropped on 16:9 laptops, 16:10, 4K or portrait tablets; below lg it is a 4:5 frame on phones and 5:4 on tablets above the words. Checked at 1280×720, 1366×768, 1536×864, 1920×1080, 2560×1440, 1024×1366, 820×1180 and 390×844 in both languages.

### 4j. Listing headers that fit the screen; the story page's fabrics, colours and search structure (2 December 2026)

The dress listing pages (shop, new arrivals, the three categories) had a full-bleed photograph cropped to half the screen with the title over a gradient, and the same green gown on two of them. The header is now a band that fits any screen: the title, the line and breadcrumbs beside a photograph in a frame of fixed height (42 vh, between 300 and 480 px) on desktop, and a 16:9 frame above the words on phones. Each page has its own photograph: the gold gown for the shop, the rose gown for new arrivals, and the evening, occasion and day bands for the categories. Checked at 1366, 1440, 1920, a portrait tablet and a phone, in both languages.

On the story page, the fabrics and the colours were the weakest chapters because they reused dress photographs: bodice crops do not read as cloth and the seals image was a blurry upscale. Eight sample images were made for the page (five macro textile swatches, three colour stills: the green box, the bordeaux band over tissue, a gold seal with a plain ring and no letters), optimised through the pipeline and registered. The search structure follows `docs/research/ABOUT_PAGE_SEO_STUDY.md`: a facts list, a "how to shop" paragraph with links to the size guide and the FAQ, descriptive alt text on every meaningful photograph, and AboutPage JSON-LD whose subject points by `@id` at the Organization declared once in the layout. The copy grew from 278 to about 420 words without a fact the business has not stated.

### 4k. Our story, third pass: the owner's notes, a designer review, and the sizing correction (2 December 2026)

The owner rejected the facts table, the gold-icon fit cards, the swatch tiles and the tall calendar, corrected a business fact (sizes are not only S, M and L: larger sizes exist and dresses can be made to measure), and asked for a designer's review of the page. A senior-designer agent reviewed desktop and phone captures and returned eight ranked fixes and a reorder; the ones applied are: one heading system for every chapter (eyebrow, left-aligned 40 px title, 128 px of air on desktop, the house statement as the only centred moment); a larger hero headline (64–72 px) with the body in the text serif; the fit as three columns under one hairline with serif headings and no icons; the numerals off the shapes and fabrics, captions in italic serif; the colours as three equal squares on the page grid with the named box first (the owner's ask), a 14 px swatch beside the name and no hex codes; the calendar as four panels in one screen-high strip with no shade on the pictures, the date and the title set below each, the whole panel the link, and the panel under the pointer opening to show its line (two-by-two on phones); the facts as five under one hairline on desktop and one centred run separated by middle dots on phones; and the page reordered so the calendar precedes the fit and the box closes. Two of its points were set aside: the "blank chapters" it saw are an artefact of full-page capture with lazy images, and a phone rail for the fabrics was replaced by a list with a swatch, since the owner has ruled out rails. The sizing copy was corrected everywhere it appeared (meta descriptions, the home hero and campaign, the shop and collections pages, the FAQ, the size guide): "from S to L, with larger sizes and made to measure on request", with the exact range, timings and pricing left to be confirmed; the catalogue variants stay S, M and L until real data arrives.

### 4l. "What matters" in place of the facts strip; the calendar in two versions (2 December 2026)

The owner judged the five-fact strip a spec sheet and asked for the content that matters, presented the way houses present it. The strip is replaced by "What matters": four short promises in the text serif, each a sentence of plain facts and a link to the page that keeps it (a fit that is yours → size guide; made for Doha's calendar → shop; few shapes, done well → collections; it arrives as a gift → packaging). The city, sizes, delivery, languages and packaging still appear in those sentences and in the Organization markup. The owner then asked for a calendar-like version of "Doha's calendar" built under the existing strip, not in its place, to choose between: version B lays the twelve months across and the four occasions on them as bars where they fall (wedding season October to April, Ramadan and Eid where they fall in 2027 with a note that they move about eleven days earlier each year, National Day on 18 December, brunch as a dotted weekly line); the bar under the pointer opens the dress for it beneath; on phones it is a list with the span beside each title and a small photograph. Both versions are live on the page until the owner chooses; the eyebrow "The year, version B" marks the second.

### 4m. Calendar version B, another way (2 December 2026)

The owner asked for version B improved in another way. The bars are gone; the photographs sit on the months themselves. The year runs from October so the season reads as one run; each occasion is a picture card on the months it belongs to (weddings and galas across October to April on the first row; National Day on December and Eid and Ramadan evenings on February to March, where they fall in 2027, on the second), with a solid green caption bar carrying the span and the title, and Fridays as a dotted line under the year. The empty summer months stay as quiet hairline cells. Phones keep the list, in the order of the year with Fridays last. Version A stays above it until the owner chooses.

### 4n. Calendar version C, a timeline (2 December 2026)

A third version under A and B: the season as a timeline. One line across, made of fifty-two ticks, one for each Friday; the wedding months and the Ramadan weeks drawn solid on it; the four occasions hung off it as arch-topped photographs, above and below in turn, each with its span, its title and an arrow, the whole card a link; the line draws itself as the chapter scrolls in (`.sd-draw`, scroll-driven, off under reduced motion). Below lg the same four stand on a vertical line with a dot each, in the order of the season. Arabic mirrors the line and the cards. All three versions stay on the page until the owner chooses.

### 4o. Calendar: B removed, C improved (2 December 2026)

The owner chose to drop version B (the twelve-month grid) and asked for C to be better. C now has larger arch photographs (180 × 240), the short line of copy under each title, a hover that lifts the card a little and underlines the title, and a Bordeaux "today" mark on the line, placed in the browser from the device's date so a built page never shows a stale day (the one accent colour, used for the one live thing on the page). Version A stays above it until the owner decides between A and C.

### 4p. Listing headers, studied and rebuilt (2 December 2026)

The owner rejected the shop header (a portrait photograph of a model forced into a wide frame) and asked for every page off the main navigation to open in a way that fits, with a study first. The study is `docs/research/LISTING_HERO_STUDY.md`. Three wide photographs were made for the shop, new arrivals and the collections page (sample imagery, 1792 × 768), and every listing page now opens the same way: a full-bleed band composed for the width, about 42 % of the screen on desktop with the crop biased to the top so the dresses keep their heads, 16:9 on phones, and the breadcrumbs, eyebrow, title and one line under it on ivory, no scrim. The evening, occasion and day pages keep their bands. Version B of the calendar on the story page was removed at the owner's word and version C improved (larger arch photographs, a line of copy, a hover, and a Bordeaux "today" mark placed in the browser); A and C remain for the owner to choose.

### 4q. A Bordeaux hero for the story; calendar C in one screen (2 December 2026)

At the owner's ask the story hero gown is now Bordeaux: a new sample photograph of a silk-satin cowl-neck gown with its train, in profile in the same marble hall (`campaigns/dress-portrait-bordeaux.webp`, 1024 × 1280), contained beside the title from lg and a 4:5 frame on phones; the page's social image and AboutPage markup point at it. The owner found version C of the calendar too tall to judge, so it is rebuilt to fit one screen: the season line with its Friday ticks, the solid stretches and the "today" mark stays at the top, and the four occasions sit in one row beneath it, each tied to its place on the line by a thin elbow of hairline (a drop, a run, a climb to a dot), each an arch-topped photograph with its span, title and a line, the whole card a link. Checked at 1440 and 1920 and in Arabic, where the elbows mirror. The phone layout is unchanged. A and C remain for the owner to choose.

### 4r. The calendar decided: panels on desktop, the timeline on phones (2 December 2026)

The owner chose version A for desktop and version C for phones. The story page's calendar is now one chapter: from md the four panels in a screen-high strip (the one under the pointer opening), below md the four on a vertical line with a dot each, in the order of the season. The version labels, the desktop timeline, the "today" mark and the month lists are removed.

### 4s. Listing heroes, second pass: a proper hero (2 December 2026)

The owner rejected the slim bands as well ("not approved, do a proper hero, do research"). The second pass is in `docs/research/LISTING_HERO_STUDY.md` §4: the fault was photographs composed edge to edge, so any frame that was not exactly their shape cut the dresses. Six new heroes were made with the dresses in the middle band of the height and air above and floor below (shop, new arrivals, collections, evening, occasion, day), and the listing hero is now full-bleed in the language of the home hero: 7:3 where the screen allows, capped at 76 % of the screen's height and never under 440 px, crop at 45 %, the breadcrumbs, eyebrow, title, count and one line over the lower edge on a soft green shade. On phones the same photograph fills a 4:5 frame focused on the dresses. Checked at 1366 × 768, 1440 × 900, 1536 × 864, 1920 × 1080, 2000 × 900, a portrait tablet, and a phone, in both languages: the dresses are whole in every one. The earlier banner files were removed.

### 4t. Listing heroes, third pass: campaign photographs that fill the screen (2 December 2026)

The owner did not like the salon scenes with mannequins and asked that the hero fit the screen. The six heroes are now campaign photographs (sample, generated): a woman in the dress, seen from behind or in profile so no face is invented, whole from head to hem, in the right third of a calm setting that nods to Doha, with three figures in three arches for the collections page. The hero fills the screen under the header (the viewport less the announcement bar and the header, never under 560 px), which fits a 7:3 photograph by height so the figure is never cut; narrower screens trim the calm sides with the crop held on the figure; phones take seven-tenths of the screen. Checked at 1366 × 768, 1440 × 900, 1536 × 864, 1920 × 1080, 2000 × 900, a portrait tablet and a phone, in both languages. `docs/research/LISTING_HERO_STUDY.md` §5 records the pass.

### 4u. Listing heroes, fourth pass: photographs, not renders (2 December 2026)

The owner asked that the heroes not look like AI. The six were remade as location editorials in real places in and around Doha, on film, in natural light, with imperfections kept, and receive a film finish in the pipeline (`docs/research/LISTING_HERO_STUDY.md` §6). The frame is unchanged: the hero fills the screen under the header, the figure whole, the words over the lower edge.

### 4v. Listing heroes, fifth pass: covered gowns, proper settings (2 December 2026)

The owner rejected the new-arrivals rooftop (peeling walls) and the open back on the shop hero. Three heroes were remade with fully covered gowns (long sleeves, closed backs) in cared-for settings: Msheireb with olive trees for the shop, the Museum of Islamic Art arcade for new arrivals, the Corniche at blue hour for evening. The rule, covered dresses and proper settings for every image, is recorded in `docs/research/LISTING_HERO_STUDY.md` §7.

### 4w. The packaging page removed (2 December 2026)

At the owner's word the packaging page is gone: the route, its dictionary block and its three labels (the nav item, the footer link, the "see the packaging" button). What it said lives on the home page's green-box chapter and the story page's box chapter, which now carries `id="box"`; the product page's "what arrives" note, the collections page's card and the "it arrives as a gift" promise point there. Old links are redirected (301) to the story page's box chapter in both languages, and the sitemap no longer lists the page.

### 4x. Contact page rebuilt; customer-care links withheld (2 December 2026)

The contact page is now a customer-care page: a split opening with the house's stationery (the card, the tissue, the Bordeaux ribbon) beside the title and a line; "three ways to reach us" as serif columns under a hairline (write, WhatsApp, by appointment), each saying plainly that details come once confirmed, and each showing the email, number or address as soon as the settings carry them; then the form at a reading width with the care note under it. At the owner's word the links to the size guide, delivery, returns and FAQ pages are withheld for now: gone from the footer, from the contact page's "before you write" list (the list itself removed), and from the fit chapter of the story page. The footer regroups to Shop, The house (our story, contact, and the social accounts once set) and Legal, three accordions on phones. The product page keeps its size-guide link beside the size buttons, since that is part of buying.

### 4y. The footer, smaller (2 December 2026)

At the owner's ask the footer is smaller and the legal links move down: the wordmark and the line, then Shop and The house as two short columns, then one bottom line with the copyright, the privacy and terms links and the sample notice in 11 px. Two accordions on phones.
