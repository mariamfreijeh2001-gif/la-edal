# LA EDEL — Architecture

## Overview

Next.js 15 App Router, React 19, TypeScript strict. One codebase serves the bilingual storefront (`/en`, `/ar`), the administration dashboard (`/admin`) and two small JSON endpoints (`/api/search`, `/api/products`). Data comes through a single `DataProvider` interface with two implementations: a zero-config demo provider (seed catalogue + a JSON file for runtime writes) and a Supabase provider (Postgres with RLS, service-role access on the server only). Nothing in the browser talks to the database.

```
Browser ──► Next.js (RSC + server actions) ──► DataProvider ──► demo store (.data/store.json)
                                                             └─► Supabase (service role, server only)
```

## Repository layout

```
src/
  app/
    [locale]/            storefront routes; layout.tsx resolves the locale, loads settings + categories,
                         mounts header/footer/bag drawer/toaster/entrance
      page.tsx           homepage (seven editorial chapters)
      shop, new-arrivals, [category], products/[slug]
      bag, checkout, order-confirmation/[number], order-tracking, account, wishlist
      about, collections, contact, faq, size-guide, (policies)/{shipping,returns,privacy,terms}
      design-system      internal component preview (noindex)
      error.tsx, not-found.tsx, template.tsx
    admin/               login, dashboard, products, orders, customers, enquiries, subscribers, content, settings
    api/                 search (JSON), products (JSON)
    sitemap.ts, robots.ts, not-found.tsx, globals.css
  components/
    ui/                  design-system primitives (Button, Field, Drawer, Dialog, Toast, States, …)
    commerce/            LineItem, PriceSummary
    layout/              Header, MobileNav, SearchOverlay, Footer, AnnouncementBar
    editorial/           PageHeader, PolicyPage, RichText, PackagingReveal (CSS box), home/* chapters
    motion/              Reveal, Parallax, HeroDepth (CSS + IntersectionObserver + rAF)
    three/               PackagingScene (R3F), PackagingExperience (scroll wrapper + fallback)
    brand/               Logo (Wordmark, Monogram), MonogramLoader, BrandEntrance
    icons/, providers/   icon set, I18nProvider (locale + dictionary context for client components)
  features/              one folder per domain: products, collections, cart, wishlist, checkout, orders,
                         account, contact, newsletter, admin — each with components/, store/, hooks/,
                         actions.ts (server actions), schema.ts (zod)
  services/
    data/                provider.ts (interface + getProvider), demo-provider.ts, supabase-provider.ts,
                         order-utils.ts (pipeline, discounts, totals), reporting.ts, seed/{products,categories,settings}.ts
    email/               resend.ts (REST client), templates.ts (bilingual), notify.ts (what is sent when)
    supabase/            admin.ts (service role), server.ts, client.ts, types.ts (row types)
  lib/                   i18n (dictionaries access, href/fmt/L helpers, route helpers), seo (metadata, jsonld),
                         fonts, logger, url (safeHttpUrl, jsonLdString), utils
  config/site.ts         SITE_URL, ALLOW_INDEXING, SITE_NAME
  constants/             cookie names, brand hex values
  hooks/                 useScrollLock, useEscapeKey, useFocusTrap, useMediaQuery/useReducedMotion
  messages/              en.ts (source of the Dictionary type), ar.ts (must mirror it)
  styles/                tokens.css (@theme), fonts/*.woff2
  types/                 domain types (Product, Colorway, Order, Category, …)
  middleware.ts          locale redirect + cookie, admin session gate
supabase/migrations/     0001 schema · 0002 RLS · 0003 colourways · 0004 create_order · 0005 category SEO · 0006 gift note ·
                         0007 RPC privileges · 0008 upsert_product · 0009 roles · 0010 admin platform (pipeline, ledger, discounts, logs, limits)
scripts/seed.ts          seeds Supabase from the seed files
tests/unit, tests/e2e    vitest, Playwright
docs/                    research, strategy, guidelines, reviews
public/assets/           brand, campaigns, packaging, products, icons (see docs/ASSET_REGISTER.md)
```

Rules: pages and components never import seed data; they call the provider. Client components receive locale and dictionary through `useI18n()`. Server-only modules import `"server-only"`.

## Request flow

1. `middleware.ts` redirects `/` and locale-less paths to `/en` or `/ar` (cookie, then `Accept-Language`), persists the choice, and gates `/admin/*` on a valid HMAC-signed session cookie.
2. `app/[locale]/layout.tsx` validates the segment (`resolveLocale`), loads settings and categories from the provider, sets `lang`/`dir`, injects Organization JSON-LD, and mounts the shell.
3. Pages build metadata with `localeMetadata()` (`lib/i18n/route.ts`), which wraps `pageMetadata()` (canonical, hreflang en/ar/x-default, OG/Twitter, robots from `ALLOW_INDEXING`). Dynamic routes call `notFound()` inside `generateMetadata` so unknown slugs return a real 404 before any streaming starts.
4. Mutations are server actions in `features/*/actions.ts`: zod-validated, prices and stock always from the provider, structured logging via `lib/logger.ts`.

## Data model

`Product` has bilingual copy, `colorways[]` (each with its own images) and `variants[]` keyed by colour + size with stock. Helpers in `features/products/catalogue.ts` resolve colour×size availability. `Category` carries `heroImage` and optional per-locale `seo`. `Order` snapshots items, prices, address, delivery method, payment status, optional gift note and a timeline.

Demo provider: products = seed + admin overrides; stock = seed stock minus demo orders; everything written goes to `.data/store.json`, reloaded by file mtime so separate route bundles see each other's writes. Supabase provider: typed row mappers (`services/supabase/types.ts`), `must()` wrapper that logs and throws on PostgREST errors, `create_order` RPC reserving stock atomically with order-number retry.

## Client state

zustand with `persist` for bag, wishlist and recently viewed; `useToast` and quick-view state are in-memory. Bag lines store only identifiers and quantity; display data is re-fetched so prices can never be stale or tampered with.

## Internationalisation

Dictionaries are plain TypeScript objects; `Dictionary = Widen<typeof en>` makes the Arabic file structurally identical at compile time. Routes are prefixed; the locale cookie is `la-edel-locale`. RTL uses logical properties and the `.caps-*` utilities; prices keep Latin digits.

## Images

Raster assets under `public/assets/{campaigns,products,packaging}` get build-time responsive WebP variants from `scripts/optimise-images.mjs` (also run by `prebuild` and `predev`), written to `public/assets/_opt/<path>/<width>.webp` (git-ignored) with a manifest at `src/generated/image-manifest.json`. `next/image` uses the custom loader in `src/lib/image-loader.ts`, which maps a requested width to the smallest generated variant at or above it; URLs outside the manifest (remote hosts) pass through. The runtime optimiser is not used: it encodes on request and deduplicates in-flight work in a way that an abandoned client request could leave pending.

## Mobile shell

Phones get an app-like shell on top of the same routes: `components/mobile/{TabBar,StickyBar,SnapCarousel}`, the bottom-sheet variant of `ui/Drawer`, and the shared overlay store `ui/overlays.ts` (search open state used by the header and the tab bar). Pages switch composition with Tailwind breakpoints rather than separate route trees, so there is one HTML document per page.

## Motion and 3D

CSS first (`docs/MOTION_GUIDELINES.md`). The only WebGL is `components/three/PackagingScene.tsx`, loaded with `next/dynamic` when the section is near the viewport and skipped under reduced motion, small screens, weak CPUs or no WebGL (CSS `PackagingReveal` takes over).

## Security posture

Service role key server-only; admin cookie HMAC-signed with `ADMIN_SESSION_SECRET` (required in production, with a strong `ADMIN_DEMO_PASSWORD`); login throttled; server actions validate every field; JSON-LD serialised with `jsonLdString` (escapes `<`, `>` and `&`); image hosts allow-listed in `next.config.ts`; security headers set globally; indexing off until `NEXT_PUBLIC_ALLOW_INDEXING=true`. Payments are not connected: every order is a flagged test order.

## Testing

`npm test` runs vitest on catalogue and order utilities; `npm run test:e2e` runs the Playwright smoke suite (locales and direction, 404s, colour×size gate, bag, guest checkout with gift note to confirmation, Arabic prices) on desktop and mobile profiles against a production build. `npm run typecheck`, `npm run lint`, `npm run build` complete the gate.

## Decisions log

| Decision | Why |
|---|---|
| No animation library | CSS + two helpers cover every effect; removed framer-motion (bundle, duplicate motion systems). |
| three.js only for the reveal | The brief asks for a signature 3D moment; everything else is lighter as CSS. Loaded lazily. |
| Hand-written Supabase row types | No linked project to run `supabase gen types`; the file documents the contract and is replaceable. |
| Route-level `loading.tsx` removed | It flushed a 200 before `notFound()` could set the status; pages are fast enough without it, and the entrance covers first load. |
| Latin digits for prices in Arabic | Readability and consistency across cards, bag and invoices. |
| Indexing off by default | Content, prices and policies are placeholders until the business approves them. |
