# LA EDEL — Architecture Audit

*Read-only audit of the storefront + admin codebase at commit `b226285` ("Keep the portrait hero frame on phones and document the hero", 2026-11-29) plus the uncommitted working-tree changes present on 2026-11-30 (three.js packaging scene, `src/components/three/`, four new deps, `revealSteps` dictionary entries). Every claim below was checked by reading the file or by grep; line numbers refer to the files as they are today.*

**Baseline:** `npx tsc --noEmit` and `npx eslint src --max-warnings=0` both passed on the working tree at the time of the audit. There are **no tests** in the repository (no `tests/`, `*.test.*`, `*.spec.*` or Playwright config), although `README.md:186` describes a Playwright pass that was run but not committed.

**In-flight work observed while auditing (uncommitted, changing under this document):** a parallel session is (1) extracting the `@theme` block from `src/app/globals.css` into `src/styles/tokens.css` (119 lines, adds z-index/shadow/duration tokens — this matches Phase 1/2 below), (2) switching `src/lib/fonts.ts` from `next/font/google` to `next/font/local` with files under `src/styles/fonts/` — **that directory was empty at audit time, so `next build` will fail until the five `.woff2` files are added**, (3) adding `docs/SEO_STRATEGY.md`, and (4) the three.js packaging scene described in §1.8. Line numbers quoted for `globals.css` and `fonts.ts` refer to commit `b226285`; every other reference was re-checked against the working tree.

---

## 1. Architecture map (as built)

### 1.1 Routing (`src/app`)

| Area | Files | Notes |
| --- | --- | --- |
| Storefront, locale-prefixed | `src/app/[locale]/**` — 24 route files (home, `shop`, `[category]`, `new-arrivals`, `products/[slug]`, `bag`, `checkout`, `order-confirmation/[number]`, `order-tracking`, `account`, `wishlist`, `about`, `experience`, `contact`, `faq`, `size-guide`, `(policies)/{shipping,returns,privacy,terms}`) | `[locale]/layout.tsx` renders `<html lang dir>`, loads settings + categories, wraps in `I18nProvider`, Header/Footer/BagDrawer. `template.tsx` adds a CSS fade on every navigation. `loading.tsx` shows the monogram loader. |
| Admin | `src/app/admin/**` — 13 route files + `actions.ts` | Own root layout (`admin/layout.tsx`, `lang="en" dir="ltr"`), English-only by design. Every page calls `requireAdmin()` then `getProvider()`. |
| Server actions | `src/app/actions/{checkout,contact,newsletter,tracking}.ts`, `src/app/admin/actions.ts` (209 lines, 9 actions) | All `"use server"` modules live under `app/`, so moving them is safe but changes 9 import sites (§3). |
| API | `src/app/api/{products,search}/route.ts` | JSON lookups for client-side "recently viewed", wishlist and live search. `Cache-Control: no-store`. |
| Metadata | `src/app/{robots,sitemap}.ts`, `src/lib/seo/{metadata,jsonld}.ts` | Indexing gated by `NEXT_PUBLIC_ALLOW_INDEXING`. |
| 404 | `src/app/not-found.tsx` (own `<html>`), `src/app/[locale]/not-found.tsx` | No root `app/layout.tsx`; the two root layouts (`[locale]`, `admin`) are the multi-root pattern. **No `error.tsx` / `global-error.tsx` anywhere.** |
| Middleware | `src/middleware.ts` | (a) HMAC-verifies the admin cookie for `/admin/*` except `/admin/login`; (b) locale detection: URL → cookie → `Accept-Language` → `en`, then redirect; persists `la-edel-locale` cookie. Matcher excludes only `_next/static`, `_next/image`, `favicon.ico`; `/api`, `/robots.txt`, `/sitemap.xml` and files with an extension are short-circuited in code (`:23-32`). |

The `[category]` segment is a catch-all at the locale root (`/en/<anything>`), so any unknown path resolves to `src/app/[locale]/[category]/page.tsx:35` → `notFound()`. It also means future top-level routes silently shadow category slugs and vice-versa.

### 1.2 Data layer and providers (`src/lib/data`)

```
getProvider()  (provider.ts:84, memoised per module instance)
   ├─ isSupabaseConfigured()  → createSupabaseProvider()  (supabase-provider.ts, service-role client)
   └─ else                    → createDemoProvider()      (demo-provider.ts, seed data + .data/store.json)
```

* `DataProvider` interface (`provider.ts:35-69`): 23 methods covering products, categories/collections, orders, customers, newsletter, enquiries, settings, content, admin stats.
* Shared domain logic: `order-utils.ts` (`buildOrderItems`, `computeTotals`, `generateOrderNumber`) — prices and stock are always taken from server-side product data, never from the client. Good.
* Demo provider: seed products from `products.ts` (12 dresses, built from a `Seed[]` DSL) merged with `store.productOverrides`; stock overlay in `store.stock`; everything else in `.data/store.json`, cache keyed on file mtime (`demo-provider.ts:44-60`) to survive Next's per-route module instances.
* Supabase provider: `products` + `product_variants` + `product_images` + `categories(slug)` joined via `PRODUCT_SELECT` (`:82`); `reserve_stock()` RPC for atomic per-variant reservation; `site_settings`/`site_content` single-row JSON tables.
* **Static data bypasses the provider** in three places: `src/app/[locale]/[category]/page.tsx:4` (`findCategory`, `activeCategories`), `src/app/[locale]/products/[slug]/page.tsx:11,15` (`findCategory`, `seedProducts` for `generateStaticParams`), `src/components/shop/CollectionPage.tsx:11` (`colorOptions` for the colour filter). In Supabase mode, admin-created colourways never appear in the filter and admin-edited category names are ignored on category pages.

### 1.3 Client state (`src/lib/store`, zustand)

| Store | Persisted key | Used by |
| --- | --- | --- |
| `cart.ts` (`useCart`, `BagLine`) | `la-edel-bag` | Header, BagDrawer, BagPage, CheckoutForm, `useAddToBag` |
| `wishlist.ts` | `la-edel-wishlist` | Header, WishlistButton, WishlistGrid |
| `recently-viewed.ts` | `la-edel-recent` | PurchasePanel (push), RecentlyViewed |
| `quick-view.ts` (not persisted) | — | ProductCard, QuickView, LazyQuickView |

`hydrated` flags gate badge/empty-state rendering to avoid hydration mismatches. Bag lines carry a snapshot of name/price/image; the server re-prices at checkout.

### 1.4 i18n

* Locale in URL segment; `src/lib/i18n/config.ts` (`locales`, `isLocale`, `dirOf`, `href`, `stripLocale`), `src/lib/i18n/index.ts` (`getDictionary`, `L`, `fmt`).
* Dictionaries `en.ts` (463 lines → 473 in working tree) and `ar.ts` typed as `Dictionary = Widen<typeof en>`; the 22 top-level sections match 1:1 (verified).
* Server components call `getDictionary(locale)` (46 sites named `d`); client components call `useI18n()` (27 sites named `dict`). Content records carry `{ en, ar }` pairs (`Localized`).
* RTL handled by `[dir="rtl"]` overrides in `globals.css:74-79,92,101,110,113` and 69 inline `[dir=rtl]_&:` utilities across 21 files.

### 1.5 Auth

* **Admin:** `src/lib/admin-auth.ts` signs `{sub,name,mode,exp}` with HMAC-SHA256 (Web Crypto, edge-safe), 12 h TTL; cookie `la-edel-admin` is `httpOnly`, `sameSite=lax`, `secure` in production (`admin/actions.ts:37`). Verified in middleware (`middleware.ts:11-20`) *and* in every page/action via `requireAdmin()` (`admin-session.ts:11`). Two modes: Supabase email/password + `profiles.role = 'admin'` check, or `ADMIN_DEMO_PASSWORD` (dev default `laedel-admin`, `admin-auth.ts:49-54`).
* **Customers:** not implemented. `AccountPanel.tsx` sends a Supabase magic link when configured; nothing consumes the session afterwards. `LAST_ORDER_COOKIE` (httpOnly, 24 h, holds `{number,email}`) authorises the confirmation page.

### 1.6 Admin

`AdminShell` (sidebar + compact `<select>` nav) around pages for dashboard, products (list/new/edit with up to 4 colourways × `SIZES` stock), orders (list/detail with status + payment + note), customers (derived from orders), content (hero banner + 4 policy templates), enquiries, subscribers (CSV via data-URI), settings. Forms are `useActionState` client components posting to `admin/actions.ts`; shared primitives in `components/admin/ui.tsx`.

### 1.7 SEO

`pageMetadata()` builds title/description/canonical/hreflang/OG/Twitter/robots per page; Organization JSON-LD in the layout, Product + Breadcrumb JSON-LD on PDPs (Product only when indexing is on), FAQPage JSON-LD on `/faq`. `sitemap.ts` enumerates static paths + categories + products for both locales.

### 1.8 Motion

Three coexisting systems:

1. **CSS-only** (preferred after the refactor): `@theme` keyframes + `.reveal`/`.reveal-img` driven by `IntersectionObserver` in `components/motion/Reveal.tsx`; `Parallax.tsx`; `HeroDepth.tsx` writes `--mx/--my`; `.drawer-panel`/`.fade-overlay` used by `FilterPanel` and `Gallery`; `CollectionRing.tsx` and `PackagingReveal.tsx` write transforms directly.
2. **framer-motion** still used by exactly four components: `MobileNav.tsx:3`, `SearchOverlay.tsx:4`, `BagDrawer.tsx:4`, `QuickView.tsx:4` (all loaded through `next/dynamic`, so deferred but still shipped: 9.5 MB installed, ~35 kB gz on first open).
3. **three.js / R3F** (uncommitted): `components/three/PackagingScene.tsx` (224 lines) + `PackagingExperience.tsx` (138 lines) replace `SignaturePackaging` on the home page with a 340 vh scroll-driven 3D box; adds `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`.

### 1.9 Styling

Tailwind v4, single entry `src/app/globals.css` (184 lines at HEAD): brand tokens in `@theme` (`:3-62` at HEAD; now `@import "../styles/tokens.css"` in the working tree), base RTL font switching, a component layer of ~30 classes (`.btn-*`, `.eyebrow`, `.display-*`, `.field`, `.texture-*`, `.wordmark`, `.monogram`, drawer transitions), then un-layered homepage signatures (`:139-184` at HEAD). Fonts via `next/font/google` in `src/lib/fonts.ts` at HEAD (Castoro Titling, Jost, Amiri, Cormorant Garamond italic); the working tree moves them to `next/font/local`.

---

## 2. Technical debt and code-quality findings

### 2.1 Correctness bugs (verified in code)

| # | Finding | Where |
| --- | --- | --- |
| C1 | **Components declared inside the render body are re-created on every render, so React unmounts/remounts their subtree.** In `CheckoutForm`, `Field` and `Section` are `const` arrow components (`CheckoutForm.tsx:44-59`) and the form holds `useState` for shipping and payment (`:23-24`, updated by the radios at `:106` and `:118`). Clicking a delivery or payment option therefore re-renders the form, replaces every `<Field>` with a new component type, and **all uncontrolled inputs lose what the customer typed**. The same pattern after a validation error wipes the form. `ContactForm.tsx:22` (`F`) has the same defect on error re-render; `FilterPanel.tsx:52,58` (`Group`, `Check`) remount on every filter click (focus loss); `Header.tsx:56` (`Dropdown`) remounts on scroll-state change (transition glitch). | CheckoutForm, ContactForm, FilterPanel, Header |
| C2 | **`next.config.ts` has no `images.remotePatterns`**, but `ProductForm.tsx:37` and `README.md` (“Replacing the sample catalogue”, step 2) tell the admin to paste Supabase bucket URLs. Any absolute image URL saved through `saveProduct` (`admin/actions.ts:88-89`, no validation) makes `next/image` throw at render time on the PDP, cards, bag and admin list (500 page). | `next.config.ts:4` |
| C3 | Supabase `createOrder` is **not transactional**: stock is reserved per variant via RPC (`supabase-provider.ts:159-166`), then `orders`/`order_items`/`payments` are inserted (`:175-186`). If the `orders` insert fails (e.g. the random 6-char `number` collides with the `unique` constraint, `order-utils.ts:3-8` uses `Math.random` and never retries) the reservation is never rolled back and the action throws an unhandled error. | supabase-provider.ts |
| C4 | `listOrders` interpolates the admin search string into a PostgREST `or()` filter (`supabase-provider.ts:198`): commas, parentheses or `.` in the query break or alter the filter (filter injection; admin-only input). `upsertProduct` builds a `not in (...)` list by string concatenation (`:121`). | supabase-provider.ts |
| C5 | Demo-mode stock reservation is read-modify-write on a shared in-memory object with a non-locked file (`demo-provider.ts:217-221`, `:62-75`); concurrent checkouts can oversell. Acceptable for demo, must not reach production (README already says so). | demo-provider.ts |
| C6 | `placeOrder` maps zod messages with `issue.message === "Required"` (`checkout.ts:26`) — a zod v3 string; zod v4 (installed `^4.6.7`) emits “Invalid input: expected string, received null”. It only works because the client falls back to `requiredField` (`CheckoutForm.tsx:43`). `z.string().email()` is deprecated in v4 at `validation.ts:21,39`, `tracking.ts:9`, `newsletter.ts:7`. | actions, validation |
| C7 | After hydration `PackagingExperience` switches from a normal section (`:78-97`, rendered on the server) to a 340 vh sticky section (`:99-136`) → large layout shift below the fold; `SignaturePackaging` in `HomeSections.tsx:238` becomes an unused export. `PackagingScene.tsx:84-85` mutates the loader-cached texture on every render. (Working tree only.) | components/three |

### 2.2 Security observations

| # | Finding | Where |
| --- | --- | --- |
| S1 | No rate limiting or lockout on `adminLogin` (`admin/actions.ts:15-39`); demo password compared with `!==` (`:33`, not constant-time). Low risk while the admin is behind `ADMIN_SESSION_SECRET` + strong password, but brute force is unbounded. | admin/actions.ts |
| S2 | Supabase sign-in path creates Supabase auth cookies through `supabaseServer()` (`:22-25`), but nothing reads them afterwards (the app trusts only the HMAC cookie) and `adminLogout` (`:41-44`) never calls `auth.signOut()`, so a Supabase session cookie outlives the admin session. | admin/actions.ts |
| S3 | Admin-entered URLs are rendered as `href` without validation: `Footer.tsx:35,38,57`, `contact/page.tsx:37` (`settings.social.*`), `Hero.tsx:63` (`banner.ctaHref`), image `src` from `hero_image`/`cw_*_images`. A `javascript:` URL saved by an admin account is stored XSS for every visitor. `saveSettings`/`saveContent` have **no zod schema at all** (`admin/actions.ts:145-209`). | admin/actions.ts, Footer, Hero |
| S4 | JSON-LD is injected with `JSON.stringify` + `dangerouslySetInnerHTML` (`layout.tsx:44`, `products/[slug]/page.tsx:51-52`, `faq/page.tsx:24`). `JSON.stringify` does not escape `</script>`; a product description containing it would break out of the script tag (admin-controlled content). Escape `<` as `<`. | layout, PDP, faq |
| S5 | `updateOrderStatus` and `setEnquiryStatus` cast form values to union types without validation (`admin/actions.ts:128-129,140`); invalid values are written to the store / DB (`order_status` enum will reject in Supabase, demo mode accepts anything). | admin/actions.ts |
| S6 | `.data/store.json` (currently 20 kB, 4 orders) holds customer names, phones, addresses and emails in plain text on disk, world-readable (`-rw-r--r--`), with no retention policy. Git-ignored (good). | demo-provider.ts |
| S7 | `getOrderByNumber(number, email?)` makes the e-mail optional in the interface (`provider.ts:48`); both call sites pass it, but the contract allows an unauthenticated lookup by order number alone. Make `email` required. | provider.ts |
| S8 | No Content-Security-Policy; `next.config.ts` sets only nosniff / X-Frame-Options / Referrer-Policy / Permissions-Policy. | next.config.ts |
| S9 | `ADMIN_SESSION_SECRET` and `ADMIN_DEMO_PASSWORD` have dev fallbacks (`admin-auth.ts:11,53`) printed on the login page (`admin/login/page.tsx:21`). Production guard exists (`:10`). Fine, but `NODE_ENV` is the only switch. | admin-auth.ts |

### 2.3 Input validation gaps

* `saveSettings` (`admin/actions.ts:145-177`): no schema; `siteUrl`, social URLs, `whatsapp`, numeric fees (`num()` silently coerces NaN → 0) unvalidated.
* `saveContent` (`:180-209`): `hero_href`, `hero_image`, `hero_image_portrait` unvalidated; policy bodies unbounded.
* `saveProduct` (`:62-115`): image URLs unvalidated (see C2); slug uniqueness not checked (`:73,100`) — demo mode silently creates two products with the same slug, Supabase throws a raw unique-violation; `price` has no upper bound; SKU format unchecked.
* `api/search` and `api/products`: fine (length-capped), but no rate limit.
* `checkout.ts`: good (`checkoutSchema`), but `lines` quantity is capped at 10 in the schema while the UI cap is `min(10, stock)`; harmless, server re-checks stock.

### 2.4 Error handling and logging gaps

* **13 Supabase reads discard `error`** (`supabase-provider.ts:105,109,135,139,146,192,200,219,235,246,258,266,276`) → a DB outage renders an empty catalogue / “order not found” with no log line. **10 writes discard the result** (`:121,122,123,128,131,182,186,262,272,282`).
* Server actions `placeOrder`, `sendEnquiry`, `subscribeNewsletter`, `trackOrder` and all admin actions have no `try/catch`; provider exceptions surface as Next's generic error overlay with no customer-facing message.
* No `error.tsx` boundaries (grep: none). No logger abstraction; the only logging is two `console.warn` in `demo-provider.ts:56,73`.
* Client fetches never check `res.ok`: `WishlistGrid.tsx:20`, `RecentlyViewed.tsx:15`, `SearchOverlay.tsx:41`.
* `AccountPanel.tsx:22` shows raw Supabase `error.message` to the customer.

### 2.5 Duplicated code and components

| Pattern | Copies (file:line) | Suggested extraction |
| --- | --- | --- |
| Body scroll lock (`document.body.style.overflow`) | `BagDrawer.tsx:20-21`, `MobileNav.tsx:14-15`, `FilterPanel.tsx:117`, `Gallery.tsx:17,24`, `QuickView.tsx:26` | `hooks/useScrollLock(open)` |
| Escape-key close | `SearchOverlay.tsx:29`, `BagDrawer.tsx:24`, `Gallery.tsx:19`, `QuickView.tsx:28` | `hooks/useEscapeKey(onClose, enabled)` (or one `useDialog`) |
| Drawer/overlay shell (backdrop + aside + close button) | `MobileNav`, `BagDrawer`, `SearchOverlay`, `QuickView` (framer) vs `FilterDrawerButton` (CSS `.drawer-panel`) and `Gallery` zoom (`.fade-overlay`) | `components/ui/Drawer`, `components/ui/Modal` on the CSS system; delete framer-motion |
| Quantity stepper (−/qty/+ with `aria-label="−"`) | `PurchasePanel.tsx:75-79`, `BagDrawer.tsx:68-72`, `BagPage.tsx:55-59` | `components/ui/QuantityStepper` |
| Line-item row (image · name · colour/size · price) | `BagDrawer.tsx:55-76`, `BagPage.tsx:40-63`, `CheckoutForm.tsx:134-141`, `OrderSummary.tsx:47-55`, `admin/orders/[id]/page.tsx:27-31` | `components/commerce/LineItem` (+ `OrderLineItem`) |
| Totals block (subtotal / shipping / gold rule / total) | `BagPage.tsx:69-77`, `CheckoutForm.tsx:144-152`, `OrderSummary.tsx:72-80`, `admin/orders/[id]/page.tsx:34-38` | `components/commerce/PriceSummary` |
| Empty state (monogram + heading + lede + CTA) | `BagPage.tsx:21-28`, `CheckoutForm.tsx:35-40`, `WishlistGrid.tsx:26-32`, `app/not-found.tsx:10-15`, `app/[locale]/not-found.tsx:6-14`, `ContactForm.tsx:16-20` | `components/ui/EmptyState` |
| Colour ↔ size interplay (`selectColor`: clear size, set hint) | `PurchasePanel.tsx:30-37` and `QuickView.tsx:62` | `features/products/useVariantSelection` |
| Form field with label/optional/error | `CheckoutForm.tsx:44-53` (`Field`), `ContactForm.tsx:22-34` (`F`), `TrackingForm.tsx:13-20`, `AccountPanel.tsx:37-40`, `LoginForm.tsx:10-11`, admin `ui.tsx:51-73` (`Input`/`Textarea`/`Checkbox`) | one `components/ui/FormField` (+ `BilingualField` for admin) |
| Per-page `generateMetadata` boilerplate (`await params; if (!isLocale) return {}; const d = …; return pageMetadata({...})`) | 20 route files (19 with the identical guard) | `localePage(path, (d, locale) => ({title, description}))` helper, or a `LocaleParams` type + `withLocale()` |
| `const { locale } = await params; if (!isLocale(locale)) notFound();` | 20 route files, redundant with the same check in `[locale]/layout.tsx:36` | `getLocale(params)` helper that narrows the type once |
| `money()` vs `formatPrice()` | `components/admin/ui.tsx:82` vs `lib/utils.ts:5` | one formatter with an `admin` style |
| Wax-seal `clip-path` polygon | `Hero.tsx:37`, `PackagingReveal.tsx:6` (`SEAL`) | `constants/shapes.ts` or a CSS class |
| Image path maps keyed by category slug | `app/[locale]/[category]/page.tsx:10-19` (`heroes`, `seoTitles`), `HomeSections.tsx:66-70` (`collectionImages`), `:114`, `:206`, `Footer.tsx:11` (hard-coded `/evening-dresses`, `/occasion-dresses`) | put `heroImage`/`seo` on the `Category` record (already has `image`) and drive Footer from categories |

### 2.6 Oversized / mixed-responsibility units

* `src/components/home/HomeSections.tsx` — 312 lines, 9 exported sections in one file; split one section per file under `components/editorial/home/`.
* `src/app/admin/actions.ts` — 209 lines mixing auth, form-to-domain mapping for products/settings/content, revalidation and redirects.
* `src/components/shop/CollectionPage.tsx` and `src/components/content/PolicyPage.tsx` are **async server components in `components/` that fetch data** (`getProvider()`), blurring route vs component. Load in the route (or a `features/*/loaders.ts`) and pass props.
* `PurchasePanel.tsx` mixes a side-effect (`useRecentlyViewed.push` at `:39`), variant logic and markup; `Header.tsx` builds nav models + 7 `useState`s + dynamic imports + markup.
* `demo-provider.ts` mixes persistence (`load/save`), migration (`normalise`) and domain (`customersFromOrders`); `supabase-provider.ts` inlines row mappers.

### 2.7 Dead code / unused exports (verified by grep, 0 references outside the definition)

| Symbol | File:line |
| --- | --- |
| `Lockup` | `components/brand/Logo.tsx:24` |
| `GlobeIcon` | `components/icons/index.tsx:56` |
| `sizeLabel` | `lib/store/cart.ts:67` |
| `orderLocaleName` | `lib/data/order-utils.ts:64` |
| `SAMPLE_PRICE` | `lib/data/products.ts:15` |
| `once` prop | `components/motion/Reveal.tsx:24` (declared, never read) |
| `fullscreen` prop | `components/brand/MonogramLoader.tsx:4` (never passed) |
| `dict.errors.*` (4 keys) and `dict.loader.label` | `lib/i18n/en.ts:453-459`, `ar.ts` — defined, unused; the 404 pages hard-code English instead |
| `SignaturePackaging` | `components/home/HomeSections.tsx:238` (unused once the working-tree `page.tsx` lands) |
| `const colorway = …; void colorway;` | `PurchasePanel.tsx:26-27` |
| `const { website: _w, …}; void _w;` | `app/actions/contact.ts:18-19` (use `contactSchema.omit({website:true})` or destructure in the schema) |

### 2.8 Dependencies

| Package | Verdict |
| --- | --- |
| `framer-motion` | Used by only 4 components, all of which have CSS equivalents already in `globals.css` (`.drawer-panel`, `.fade-overlay`, `animate-fade-in`). **Removable** (−1 dep, −~35 kB gz on first drawer open). `README.md:15` still lists it as *the* motion layer. |
| `@supabase/ssr` | Used (`lib/supabase/client.ts` → `AccountPanel`, `lib/supabase/server.ts` → admin login). Keep, but note S2: the server client only exists to call `signInWithPassword`; `supabase-js` alone would do if customer accounts stay unbuilt. |
| `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three` | New (uncommitted). 24 MB + 3 MB installed; loaded via `next/dynamic` with a 600 px `rootMargin` trigger (`PackagingExperience.tsx:49`), so most home-page visits download it. Decide consciously (see P1-12). |
| `tsx` | Dev-only for `supabase/seed.ts`. Fine. |
| Missing | No test runner, no prettier, no `@next/bundle-analyzer`, no env validation (`zod` is available). |

### 2.9 `any` usage

Exactly one site: `supabase-provider.ts:13-14` (`/* eslint-disable no-explicit-any */ type Row = Record<string, any>`). Replace with generated Supabase types (`supabase gen types`) or explicit row interfaces in `services/data/supabase/types.ts`.

### 2.10 Inconsistent patterns and naming

* Two import paths for the same module: `@/lib/i18n/config` (18 files) vs `@/lib/i18n` (31 files); three files import both (`WishlistGrid.tsx`, `BagDrawer.tsx`, `BagPage.tsx`).
* Dictionary variable: `d` (46) vs `dict` (29). `Hero.tsx:17` (server, `getDictionary`) wraps `HeroFrames.tsx:15` (client, `useI18n`).
* `href()` helper name collides with the `href` prop it feeds (`href={href(locale, …)}` in ~40 places) — rename to `localePath()`/`lp()`.
* Single-letter exports `L`, `fmt`, `F` (ContactForm), `Td` arrow component beside function components in `admin/ui.tsx`.
* File naming: `components/admin/ui.tsx` (lower-case, multi-component) vs PascalCase elsewhere; `useAddToBag.ts` lives in `components/product/` rather than a hooks folder; `Lazy*` wrappers duplicate the "mount after first open" pattern twice (`LazyBagDrawer.tsx`, `LazyQuickView.tsx`).
* `BagLine.name: { en: string; ar: string }` (`cart.ts:7-8`) instead of `Localized`.
* `admin/ui.tsx:55,65` infers `dir="rtl"` from `className?.includes("font-arabic")` — an explicit `lang="ar"` prop is the honest API.
* `QuickView` state is `color`, `PurchasePanel` is `colorSlug`; `ProductView` seeds from `product.colorways[0]?.slug ?? product.color.slug`.
* Route pages use both `type Props = …` and inline param types; `Params` in `page.tsx` vs `Props` elsewhere.
* `[dir=rtl]_&:tracking-normal` / `[dir=rtl]_&:text-xs|text-sm|text-[13px]` appears **69 times in 21 files**; the same intent already exists as `[dir="rtl"] .eyebrow` etc. in CSS. Add `.caps-xs/.caps-sm` component classes with the RTL override once.
* Micro-label utility soup: `text-[11px] uppercase tracking-[0.18em]` ×11, `…tracking-[0.2em]` ×8, plus 12 other size/tracking combinations — 14 variants of the same "caps label" that should be 2–3 tokens.

### 2.11 Hard-coded styling values that should be tokens

* Brand green as raw `rgba(31,63,52,…)` shadows: `Header.tsx:60,80`, `HomeSections.tsx:43,56`, `ColorSelector.tsx:36`; black shadows `rgba(0,0,0,…)` ×8 in `PackagingReveal.tsx`, `Hero.tsx:37`, `CollectionRing.tsx:91` → `--shadow-luxe-*` tokens.
* `#1F3F34` repeated in `app/[locale]/layout.tsx:16` (`themeColor`), `admin/actions.ts:87`, `ProductForm.tsx:47`, `PackagingScene.tsx:20-23` → export a `BRAND` constant from `src/styles/tokens.ts` (also needed by three.js materials).
* Sticky offsets coupled to header height: `lg:top-28` ×4 (`ProductView.tsx:15`, `BagPage.tsx:67`, `CheckoutForm.tsx:130`, `FilterPanel.tsx:102`), `lg:top-32` (`about/page.tsx:46`); header height itself is `h-[72px] lg:h-24` / `h-16 lg:h-[72px]` (`Header.tsx:83`) → `--header-h` custom property.
* Ad-hoc z-index: `z-10`, `z-40`, `z-50` ×7, `z-[60]`, `z-[100]` → `--z-header/-drawer/-modal/-skip`.
* Magic durations `duration-[1200ms|1400ms|1600ms]` ×6, `transition-all duration-500 ease-[var(--ease-luxe)]` repeated → `--duration-luxe-*` tokens or `.transition-luxe`.
* Container `max-w-[1440px]` and `aspect-[3/4]` (product ratio, ~15 sites) are fine as-is but deserve `--container-max` / `.aspect-product`.

### 2.12 Accessibility gaps

* Quantity buttons use `aria-label="−"`/`"+"` (`PurchasePanel.tsx:76,78`, `BagDrawer.tsx:69,71`, `BagPage.tsx:56,58`) — announce as "minus"/"plus" with no object; use dictionary strings ("Decrease quantity of …").
* No focus trap or initial focus in any dialog (`MobileNav`, `BagDrawer`, `QuickView`, `FilterDrawerButton`, `Gallery` zoom); grep for `inert`/`autoFocus`/focus-trap finds nothing. `SearchOverlay` focuses the input (`:23`) but does not trap.
* `Gallery.tsx:37-38`: a `<div role="button">` with `onKeyDown` handling Enter only (not Space); the zoom overlay is always in the DOM with `aria-hidden` toggled but its `<button>`s only get `tabIndex` toggled.
* `CollectionRing.tsx:101`: `aria-live="polite"` on a caption that changes every ~6 s while the ring auto-rotates → continuous screen-reader chatter.
* English-only accessibility strings in the Arabic UI: `layout.tsx:46` “Skip to content”, `Header.tsx:92` `aria-label="Main"`, `:111` “LA EDEL — home”, `:120` “Currency”, `Breadcrumbs.tsx:6` “Breadcrumb”, `MonogramLoader.tsx:4` “LA EDEL is loading” (dictionary key exists, unused).
* `AdminNav.tsx:16` compact nav navigates with `window.location.href` (full reload, no `Link`).
* `Header.tsx:94,100` dropdowns open on hover and toggle on click, but there is no `Escape`/outside-click close and the two dropdowns can be open simultaneously.

### 2.13 i18n gaps (strings outside the dictionaries)

* 404 pages hard-code English (`app/not-found.tsx:12-14`, `app/[locale]/not-found.tsx:8-12`) while `dict.errors.notFoundTitle/Body` exist unused.
* `OrderSummary.tsx:65` “Zone ”, `PackagingReveal.tsx:44` “Thank you”, `PurchasePanel.tsx:53` shows the **English slug** (`categorySlug.replace(/-/g," ")`) as the eyebrow in Arabic.
* SEO copy inline with ternaries: `shop/page.tsx:14-15`, `about/page.tsx:17`, `[category]/page.tsx:15-19` (`seoTitles`).
* `contact/page.tsx:43` reads `d.faq.items[6].a` — a magic index into an array that reorders freely.
* `ProductForm.tsx:18` default SKU `LE-DR-013`; admin copy is English by design but mixes with bilingual field hints.
* `Footer.tsx:11` links to `/evening-dresses` and `/occasion-dresses` by literal path; if a category slug changes in the admin/DB the footer 404s.

### 2.14 Performance

* **Client/server split:** 45 of 55 files in `src/components` are `"use client"`. `ProductCard` is a client component (quick-view store + swatch state), so every product grid (home, collection, PDP related, wishlist, recently viewed) is client-rendered. `Reveal` (client) wraps most server sections (12 import sites) — acceptable, but each wrapped subtree is serialised as RSC payload.
* **Over-fetching:** `api/products` (`:10`) and `api/search` (`:13`) call `listProducts()` (full catalogue, all variants/images) per request with `no-store`; `admin/orders/[id]/page.tsx:17` loads **all orders** to find one (no `getOrderById` in the provider); `supabase getAdminStats` (`:286-290`) loads every order, product and enquiry; `listCustomers` (`:223`) derives customers from all orders on each request.
* **PDP** issues three provider calls (`products/[slug]/page.tsx:35,39,40`); the `more` fallback loads the full catalogue again.
* `sitemap.ts:17` uses `lastModified: new Date()` for every URL (defeats crawl prioritisation); product `updatedAt` is available.
* Quick view is mounted on five surfaces (`page.tsx`, `CollectionPage`, PDP, `WishlistGrid`) — fine since only one is on screen, but it belongs in the layout once.
* Build artefacts in `.next/` are from a dev build (only `/[locale]/page` in the app-paths manifest), so static/dynamic classification could not be verified here; `[locale]/layout.tsx` calls `getProvider()` (fs read) per request in demo mode with no `unstable_cache`/`"use cache"`.
* Images: `public/products` 2.0 MB (60 WebP), `public/campaign` 1.2 MB, OG image 135 kB JPEG. Reasonable. `CollectionRing` renders 8 `next/image` at `sizes="240px"` plus the New Arrivals grid of the same products — duplicates on the home page.
* Fonts: four Google families; Amiri and Cormorant `preload:false`. Arabic LCP pays for Amiri on demand (README Lighthouse 65–76 mobile).
* `template.tsx` fades every navigation (also admin? no — admin has its own root), including back/forward — minor but visible.
* three.js (working tree): ~600 kB min JS + drei; `hardwareConcurrency <= 2` and width < 640 gate are sensible, but there is no `saveData`/network gate and the scene starts loading 600 px before view.

### 2.15 Docs and repo hygiene

* `README.md:15` (“Motion | Framer Motion”) and `:186` (Playwright pass) are stale/unverifiable; no ADRs; `docs/` holds business studies only.
* `.gitignore` correctly excludes `.env*`, `.data/`, `*.tsbuildinfo`; `git ls-files` confirms none are tracked.
* `supabase/seed.ts` imports app code via relative path (`../src/lib/data/...`) — will need updating in the restructure.

---

## 3. Refactor plan toward the target structure

Target (adapted to App Router — routes stay under `src/app`, server actions may move, middleware stays at `src/middleware.ts`):

```
src/app                      routes, layouts, route handlers, metadata files only
src/components/{ui,layout,commerce,editorial,motion,three}
src/features/{products,collections,cart,wishlist,checkout,orders,account,admin}
src/hooks  src/services  src/lib  src/config  src/constants  src/types  src/styles  src/messages
public/assets/{brand,products,campaigns,collections,packaging,models,icons}
tests/  docs/  scripts/
```

Guiding rules: `features/*` may import `components/*`, `services/*`, `lib/*`; `services/*` never imports `features/*` or `components/*`; `app/*` imports `features/*` and `components/*` only. Keep `@/` alias; add `paths` entries only if a second alias is wanted.

### Phase 0 — Safety net (do first, ~1 day)

1. Add Vitest + `tests/unit/{catalogue,order-utils,validation,admin-auth}.test.ts` (pure functions, no mocks needed).
2. Add Playwright with one smoke spec: home → PDP → add to bag → checkout (change delivery method **after** typing — this fails today, C1) → confirmation; admin login → order status.
3. Commit or stash the three.js work on its own branch so the restructure diff is clean.

### Phase 1 — Mechanical moves (no behaviour change, ~1.5 days). Each row: old → new, and what imports change.

| Old path | New path | Imports to update |
| --- | --- | --- |
| `src/lib/types.ts` | `src/types/{common,catalogue,order,customer,settings,content}.ts` + `src/types/index.ts` barrel; `SIZES`, `ALL_SIZES` → `src/constants/sizes.ts` | ~45 files import `@/lib/types` → `@/types`; `SIZES` users: `validation.ts`, `products.ts`, `admin/actions.ts`, `ProductForm`, `SizeSelector`, `FilterPanel`, `size-guide/page.tsx`, `supabase-provider.ts` |
| `src/lib/constants.ts` | `src/constants/cookies.ts` (+ `src/constants/routes.ts` for `/shop`, `/checkout`…) | `checkout.ts`, `order-confirmation/[number]/page.tsx`, `admin-auth.ts`, `middleware.ts` |
| `src/lib/utils.ts` | `src/lib/cn.ts`, `src/lib/format.ts` (`formatPrice`, merge admin `money`/`when`), `src/lib/slug.ts`, `src/lib/id.ts` | ~30 files |
| `src/lib/validation.ts` | `src/lib/validation/phone.ts`; `checkoutSchema` → `src/features/checkout/schema.ts`; `contactSchema` → `src/features/contact/schema.ts` (or `features/account`) | `app/actions/checkout.ts`, `contact.ts` |
| `src/lib/catalogue.ts` | `src/features/products/{search,filters,variants}.ts` | `CollectionPage`, `FilterPanel` (SortKey), `ProductCard`, `PurchasePanel`, `ColorSelector`, `SizeSelector`, `QuickView`, `useAddToBag`, `ProductView`, `api/search/route.ts` |
| `src/lib/i18n/{en,ar}.ts` | `src/messages/{en,ar}.ts` | `lib/i18n/index.ts`, `I18nProvider.tsx` (`type Dictionary`) |
| `src/lib/i18n/{config,index}.ts` | keep at `src/lib/i18n/`; **delete the `config` import path** by re-exporting everything from `index.ts` (already does) | 18 files switch `@/lib/i18n/config` → `@/lib/i18n` |
| `src/lib/seo/*` | `src/lib/seo/*` (keep); `SITE_URL`, `ALLOW_INDEXING` → `src/config/site.ts` | `metadata.ts`, `jsonld.ts`, `robots.ts`, `sitemap.ts`, `[locale]/layout.tsx` |
| `src/lib/fonts.ts` | `src/styles/fonts.ts` | `[locale]/layout.tsx`, `admin/layout.tsx`, `app/not-found.tsx` |
| `src/app/globals.css` | keep as the Tailwind entry but reduce to `@import "tailwindcss"; @import "../styles/tokens.css"; @import "../styles/base.css"; @import "../styles/components.css"; @import "../styles/motion.css";` (Tailwind v4 resolves relative `@import`s; keep `@theme` in `tokens.css`). **`tokens.css` is already extracted in the working tree; `base`/`components`/`motion` are not.** | none (3 layouts import `./globals.css`) |
| `src/lib/data/provider.ts` | `src/services/data/provider.ts` | `getProvider` has 28 import sites (all routes/actions/`CollectionPage`/`PolicyPage`/`sitemap`/api) |
| `src/lib/data/demo-provider.ts` | `src/services/data/demo/{index,store,customers}.ts` | `provider.ts` dynamic import only |
| `src/lib/data/supabase-provider.ts` | `src/services/data/supabase/{index,mappers,types}.ts` | `provider.ts` dynamic import only |
| `src/lib/data/order-utils.ts` | `src/services/data/shared/order-utils.ts` (not `features/` — both providers depend on it) | both providers |
| `src/lib/data/{products,categories,settings}.ts` | `src/services/data/seed/{products,categories,settings}.ts` | both providers, `supabase/seed.ts` (→ `scripts/seed-supabase.ts`), and the three route/component sites that bypass the provider (fix in Phase 3) |
| `src/lib/supabase/{admin,client,server}.ts` | `src/services/supabase/{admin,browser,server}.ts` | `supabase-provider.ts`, `admin/actions.ts`, `AccountPanel.tsx` |
| `src/lib/admin-auth.ts`, `admin-session.ts` | `src/features/admin/auth/{token,session}.ts` | `middleware.ts` (**must stay edge-safe: `token.ts` uses only Web Crypto — keep it that way, do not import `server-only` there**), `admin/actions.ts`, `admin/login/page.tsx`, `AdminShell.tsx`, 12 admin pages (`requireAdmin`) |
| `src/lib/store/cart.ts` | `src/features/cart/store.ts` | Header, BagDrawer, LazyBagDrawer, BagPage, CheckoutForm, useAddToBag |
| `src/lib/store/wishlist.ts` | `src/features/wishlist/store.ts` | Header, WishlistButton, WishlistGrid |
| `src/lib/store/recently-viewed.ts`, `quick-view.ts` | `src/features/products/{recently-viewed,quick-view}.store.ts` | PurchasePanel, RecentlyViewed, ProductCard, QuickView, LazyQuickView |
| `src/app/actions/checkout.ts` | `src/features/checkout/actions.ts` (`"use server"` stays at the top) | `CheckoutForm.tsx` |
| `src/app/actions/contact.ts` | `src/features/account/actions/contact.ts` | `ContactForm.tsx` |
| `src/app/actions/newsletter.ts` | `src/features/account/actions/newsletter.ts` | `Newsletter.tsx` |
| `src/app/actions/tracking.ts` | `src/features/orders/actions.ts` | `TrackingForm.tsx` |
| `src/app/admin/actions.ts` | `src/features/admin/actions/{auth,products,orders,enquiries,settings,content}.ts` (+ `src/features/admin/forms/*.ts` for the FormData→domain mapping) | `AdminShell`, `LoginForm`, `ProductForm`, `SettingsForm`, `ContentForm`, `admin/products/page.tsx`, `admin/orders/[id]/page.tsx`, `admin/enquiries/page.tsx`. The inline `"use server"` closure at `admin/products/page.tsx:33` must stay in the route file. |
| `src/components/ui/{Accordion,Breadcrumbs,PageHeader}.tsx` | `src/components/ui/` (keep) + new `FormField`, `QuantityStepper`, `EmptyState`, `Drawer`, `Modal`, `CapsLabel` | — |
| `src/components/brand/{Logo,MonogramLoader}.tsx` | `src/components/ui/brand/` | 20+ sites import `@/components/brand/Logo` |
| `src/components/icons/index.tsx` | `src/components/ui/icons.tsx` | 15 sites |
| `src/components/layout/{Header,MobileNav,SearchOverlay,Footer,AnnouncementBar}.tsx` | `src/components/layout/` (keep) | — |
| `src/components/layout/{BagDrawer,LazyBagDrawer}.tsx` | `src/features/cart/components/{BagDrawer,LazyBagDrawer}.tsx` | `[locale]/layout.tsx` |
| `src/components/product/{ProductCard,Gallery,ColorSelector,SizeSelector,WishlistButton}.tsx` | `src/components/commerce/` | PDP, HomeSections, CollectionPage, RecentlyViewed, WishlistGrid, QuickView, PurchasePanel |
| `src/components/product/{ProductView,PurchasePanel,QuickView,LazyQuickView,RecentlyViewed}.tsx`, `useAddToBag.ts` | `src/features/products/components/*`; `useAddToBag` → `src/features/cart/hooks/useAddToBag.ts` | PDP, `page.tsx`, CollectionPage, WishlistGrid |
| `src/components/shop/{CollectionPage,FilterPanel}.tsx` | `src/features/collections/components/{CollectionPage,FilterPanel}.tsx`; the data loading in `CollectionPage.tsx:31-35` → `src/features/collections/loaders.ts` | `shop/page.tsx`, `[category]/page.tsx`, `new-arrivals/page.tsx` |
| `src/components/checkout/{BagPage,CheckoutForm,OrderSummary,TrackingForm}.tsx` | `BagPage` → `features/cart/components`; `CheckoutForm` → `features/checkout/components`; `OrderSummary`, `TrackingForm` → `features/orders/components` | `bag/page.tsx`, `checkout/page.tsx`, `order-confirmation`, `order-tracking` |
| `src/components/account/{AccountPanel,WishlistGrid}.tsx` | `features/account/components/AccountPanel.tsx`, `features/wishlist/components/WishlistGrid.tsx` | `account/page.tsx`, `wishlist/page.tsx` |
| `src/components/content/{PolicyPage,RichText,ContactForm}.tsx` | `PolicyPage`, `RichText` → `components/editorial/`; data load in `PolicyPage.tsx:9` → route; `ContactForm` → `features/account/components/` | 4 policy routes, `contact/page.tsx` |
| `src/components/home/{Hero,HeroFrames,HomeSections,CollectionRing,PackagingReveal,Newsletter}.tsx` | `src/components/editorial/home/` one file per section (`SignatureMarquee.tsx`, `BrandIntro.tsx`, …); `Newsletter` → `features/account/components/` | `[locale]/page.tsx`, `experience/page.tsx` (`PackagingReveal`) |
| `src/components/home/HeroDepth.tsx`, `src/components/motion/{Reveal,Parallax}.tsx` | `src/components/motion/{Reveal,Parallax,HeroDepth}.tsx`; `useInView` → `src/hooks/useInView.ts` | `Hero.tsx`, 12 `Reveal` sites |
| `src/components/admin/{AdminNav,AdminShell,*Form,SubmitButton,ui}.tsx` | `src/features/admin/components/` ; `ui.tsx` → `src/features/admin/components/primitives/{Card,Table,Badge,Stat,PageTitle,Input,Textarea,Checkbox,LinkButton}.tsx` | 12 admin routes |
| `src/components/providers/I18nProvider.tsx` | `src/lib/i18n/I18nProvider.tsx` (or keep `components/providers`) | 27 `useI18n` sites |
| `src/components/three/*` (working tree) | `src/components/three/` (already matches target) | — |
| `supabase/seed.ts` | `scripts/seed-supabase.ts` (`package.json` `db:seed`); keep `supabase/migrations/` | — |
| new | `src/config/env.ts` (zod-validated `process.env`), `src/config/site.ts`, `src/config/images.ts` (remotePatterns consumed by `next.config.ts`), `src/constants/{routes,cookies,sizes,shapes}.ts`, `src/hooks/{useScrollLock,useEscapeKey,useInView,useParamState,useMediaQuery}.ts` | — |

**Public assets:** `public/{brand,campaign,packaging,products}` → `public/assets/{brand,campaigns,packaging,products}`, `icon.svg` → `assets/icons/`, `og-default.jpg` → `assets/brand/`. There are **56 string references** (lib/data 9, components 23, app 19, `globals.css` 5 `url("/assets/brand/…")`), plus `jsonld.ts:11` and `metadata.ts:22`, plus runtime data that embeds paths: `.data/store.json` `productOverrides`/content and Supabase `product_images.url` / `products.colorways` / `site_content` rows. **Risky**: do it through a single `ASSET_BASE` constant + `assetUrl()` helper, keep a `redirects()` map in `next.config.ts` for the old prefixes for one release, and write a one-off migration for stored URLs. `collections/` and `models/` would be empty today — create them only when content exists.

### Phase 2 — De-duplicate and tokenise (~2 days)

1. `hooks/useScrollLock`, `hooks/useEscapeKey` → replace the 5 + 4 copies.
2. `components/ui/Drawer` + `Modal` on the CSS `.drawer-panel`/`.fade-overlay` system; port `MobileNav`, `BagDrawer`, `SearchOverlay`, `QuickView`; **remove `framer-motion`**. Add focus trap + initial focus + `aria-labelledby` once, in the primitive.
3. `components/ui/FormField` (label, optional marker, hint, error, `aria-describedby`) → `CheckoutForm`, `ContactForm`, `TrackingForm`, `LoginForm`, `AccountPanel`; `features/admin/components/primitives/BilingualField` for the EN/AR pairs (replaces the `[&_input]:font-arabic` className trick).
4. `components/ui/QuantityStepper`, `EmptyState`, `commerce/LineItem`, `commerce/PriceSummary`.
5. `features/products/useVariantSelection(product)` shared by `PurchasePanel` and `QuickView`.
6. `styles/tokens.css`: `--header-h`, `--z-*`, `--shadow-luxe-*`, `--duration-luxe-*`; `.caps-xs`/`.caps-sm` with the RTL override, replacing the 69 `[dir=rtl]_&:` utilities and 14 caps-label variants. Export the hexes from `styles/tokens.ts` for JS consumers (three.js, `themeColor`, admin defaults).
7. Route helpers: `lib/i18n/params.ts` → `getLocale(params)` and `localeMetadata(path, pick)` to collapse the 20 copies of `generateMetadata`/`notFound` boilerplate.
8. Move the per-slug maps (`heroes`, `seoTitles`, `collectionImages`, Footer paths) onto the `Category` record (`heroImage`, `seo`), served by the provider.

### Phase 3 — Data-access consistency (~1 day)

1. Add `getOrderById`, `getCategoryBySlug`, `listColorOptions` to `DataProvider`; remove the direct seed imports in `[category]/page.tsx`, `products/[slug]/page.tsx`, `CollectionPage.tsx`.
2. `generateStaticParams` for products from the provider (demo + Supabase) or drop it and rely on on-demand rendering + `revalidatePath`.
3. Supabase: generate types (`supabase gen types typescript`) → delete the `any` `Row`; make every read `if (error) throw`/log; wrap `createOrder` in a Postgres function (`create_order(jsonb)`) so reservation + insert are one transaction; parameterise `listOrders` search (two `ilike` calls combined with `.or` on sanitised input, or an RPC).
4. `services/logger.ts` (console in dev, structured in prod) and `error.tsx` under `[locale]` and `admin`; wrap server actions in a `safeAction()` that maps provider errors to `{status:"error", code:"GENERIC"}`.

### Phase 4 — Tests, scripts, docs (~1 day)

`tests/unit`, `tests/e2e`, `scripts/seed-supabase.ts`, `scripts/migrate-asset-paths.ts`, `docs/ADR-0001-data-provider.md`, `docs/ADR-0002-motion.md`; update `README.md` structure section and the stale Framer Motion/Playwright claims.

### Things that must not move / risks

* Anything under `src/app` that Next recognises by name (`page`, `layout`, `template`, `loading`, `not-found`, `route`, `robots`, `sitemap`, `favicon.ico`, `globals.css` import graph).
* `src/middleware.ts` stays at `src/`; whatever it imports must remain edge-compatible (today: `lib/i18n/config`, `lib/admin-auth` — both fine; do not pull `server-only`, `node:fs` or the provider into that graph).
* `"use server"` files: keep the directive as line 1 after moving; every exported function is a public endpoint, so do not co-locate helpers that should not be callable (`localized`, `colorCode`, `num`, `str` in `admin/actions.ts` are not exported — keep it that way).
* Zustand `persist` keys (`la-edel-bag`, `-wishlist`, `-recent`) and cookie names must not change or customers lose bags.
* The `[category]` catch-all route; moving category pages under `/collections/[slug]` would change public URLs (needs redirects).
* Multi-root layouts: keep `[locale]/layout.tsx` and `admin/layout.tsx` both rendering `<html>`; do not add a root `app/layout.tsx` without removing those.
* Asset path migration (above).

---

## 4. Prioritised fixes

Effort: S ≤ 2 h, M ≤ 1 day, L 1–3 days.

### P0 — correctness / security

| # | Fix | Files | Effort |
| --- | --- | --- | --- |
| P0-1 | Hoist `Field`/`Section`/`F`/`Group`/`Check`/`Dropdown` out of render bodies (module-level components taking an `error` prop) so inputs are not remounted; add the Playwright case that changes delivery method after typing. | `CheckoutForm.tsx:44-59`, `ContactForm.tsx:22-34`, `FilterPanel.tsx:52-65`, `Header.tsx:56-70` | S |
| P0-2 | Validate image URLs in `saveProduct`/`saveContent` (relative `/assets/...` or `https://<supabase-project>.supabase.co/storage/...`) and add matching `images.remotePatterns` from `config/images.ts`. | `admin/actions.ts:88,193-194`, `next.config.ts:4` | S |
| P0-3 | Validate URL-typed settings (`siteUrl`, social, `ctaHref`) with zod (`https?:` only, relative paths for `ctaHref`); escape `</script` in JSON-LD. | `admin/actions.ts:145-209`, `layout.tsx:44`, `products/[slug]/page.tsx:51-52`, `faq/page.tsx:24` | S |
| P0-4 | Zod-validate `updateOrderStatus`/`setEnquiryStatus` enums; make `getOrderByNumber(number, email)` require the e-mail. | `admin/actions.ts:125-142`, `provider.ts:48` | S |
| P0-5 | Supabase: check `error` on all 13 reads/10 writes; make order creation atomic (RPC) with retry on order-number collision; sanitise `listOrders` search. | `supabase-provider.ts` | M |
| P0-6 | Login hardening: constant-time compare, simple per-IP/per-email attempt throttle (in-memory or Supabase table), `auth.signOut()` on logout. | `admin/actions.ts:15-44`, `admin-auth.ts:49-54` | S–M |
| P0-7 | Add `error.tsx` for `[locale]` and `admin`; wrap server actions so provider failures return a localised error instead of the Next error page. | `app/[locale]/error.tsx` (new), `app/admin/error.tsx` (new), 5 action files | S |

### P1 — maintainability

| # | Fix | Effort |
| --- | --- | --- |
| P1-1 | Phase 1 restructure (folder moves + import rewrite; `tsc` and `eslint` as the gate). | L |
| P1-2 | Remove `framer-motion`; `Drawer`/`Modal` primitives with focus trap. | M |
| P1-3 | `useScrollLock`, `useEscapeKey`, `useVariantSelection`, `QuantityStepper`, `LineItem`, `PriceSummary`, `EmptyState`, `FormField`. | M |
| P1-4 | `getLocale()` + `localeMetadata()` helpers; delete 20 copies of the boilerplate; move inline SEO copy (`shop`, `about`, `[category]`) into `messages/*.meta`. | S |
| P1-5 | Provider completeness: `getOrderById`, `getCategoryBySlug`, `listColorOptions`; remove seed imports from routes/components; `generateStaticParams` via provider. | M |
| P1-6 | Replace `Row: any` with generated Supabase types; split mappers. | M |
| P1-7 | Tokens: `--header-h`, `--z-*`, shadows, durations, `.caps-*` with RTL override; delete the 69 `[dir=rtl]_&:` utilities and the raw `rgba`/`#1F3F34` literals. | M |
| P1-8 | Split `HomeSections.tsx` (9 sections) and `admin/actions.ts` (6 modules + form mappers with zod schemas). | S |
| P1-9 | Delete dead code (§2.7) and the `void` hacks; wire `dict.errors.*` into the two 404 pages and `dict.loader.label` into `MonogramLoader`. | S |
| P1-10 | `config/env.ts` with zod (fail fast on missing `ADMIN_SESSION_SECRET` in prod, typed `NEXT_PUBLIC_*`). | S |
| P1-11 | Logging abstraction + `res.ok` checks in the three client fetches; hide raw Supabase messages in `AccountPanel`. | S |
| P1-12 | three.js decision: either keep and (a) render the 340 vh layout on the server too (no post-hydration swap), (b) gate on `navigator.connection?.saveData` and `prefers-reduced-data`, (c) fix the per-render texture mutation, (d) delete `SignaturePackaging`; or revert to the CSS `PackagingReveal` (which already exists) and drop 4 deps. Memory note from the previous session says the user prioritises “modern, fancy luxury design” over functionality polish, so keeping it is consistent — but it needs (a)–(d). | M |
| P1-13 | Tests: Vitest for `catalogue`, `order-utils`, `validation`, `admin-auth`; Playwright smoke for checkout + admin. Commit them under `tests/`. | M |
| P1-14 | Admin perf: `getOrderById`, stats via count queries, customers via SQL view (Supabase) — stop loading whole tables per page. | M |

### P2 — polish

| # | Fix | Effort |
| --- | --- | --- |
| P2-1 | A11y: localised `aria-label`s (skip link, nav, breadcrumb, home link, quantity buttons), Space key on `Gallery` zoom trigger, remove `aria-live` from the rotating ring (or only announce on manual drag end), close dropdowns on Escape/outside click, `Link` in compact admin nav. | S–M |
| P2-2 | i18n leftovers: `OrderSummary` “Zone”, `PackagingReveal` “Thank you”, `PurchasePanel` category eyebrow via `category.name[locale]`, `contact/page.tsx` FAQ index → named key, Footer links from categories. | S |
| P2-3 | Rename `href()` → `localePath()`, `L` → `pick()`, unify `d`/`dict`, single i18n import path, `BagLine` uses `Localized`, PascalCase file names (`ui.tsx`). | S |
| P2-4 | `sitemap.ts` real `lastModified`; `api/products` by ids/slugs through the provider instead of full-list filter; cache settings/categories in the layout with `unstable_cache`/`"use cache"`. | S |
| P2-5 | Single `QuickView` mount in the locale layout; `Lazy*` wrappers → one `MountWhen` helper. | S |
| P2-6 | README: motion section, test claims, structure tree; add ADRs. | S |
| P2-7 | Prettier + import-order ESLint rule; `@next/bundle-analyzer` script. | S |
| P2-8 | Demo store: file permissions `0600`, redact PII after N days, or drop orders from the demo store in production builds. | S |

---

## 5. Metrics snapshot (working tree, 2026-11-30)

| Metric | Value |
| --- | --- |
| Source files (`src/**/*.ts(x)`) | 138 (8 290 lines at HEAD + 362 uncommitted) |
| Route files under `src/app` | 24 storefront + 13 admin + 2 API + 4 meta |
| `"use client"` components | 45 of 55 in `src/components` |
| Largest files | `en.ts` 473, `ar.ts` 471, `demo-provider.ts` 342, `HomeSections.tsx` 312, `supabase-provider.ts` 305, `products.ts` 290, `types.ts` 286, `settings.ts` 283, `PackagingScene.tsx` 224, `admin/actions.ts` 209 |
| `[dir=rtl]_&:` utilities | 69 in 21 files |
| `generateMetadata` copies | 20 (19 identical guards) |
| Scroll-lock / Escape copies | 5 / 4 |
| `any` | 1 declaration (`supabase-provider.ts:14`) |
| Supabase calls ignoring errors | 13 reads, 10 writes |
| Dead exports | 7 symbols + 2 unused props + 5 unused dictionary keys |
| Tests | 0 |
| `tsc` / `eslint` | clean |
