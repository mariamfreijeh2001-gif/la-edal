# LA EDEL — Luxury Fashion E-Commerce

A bilingual (English / العربية) luxury fashion storefront and administration dashboard for **LA EDEL**, built as a digital extension of the brand's Packaging System: deep Edel Green, Bordeaux accents, fine gold details, the original wordmark and LE monogram.

> **Status: demonstration build.** The catalogue holds 12 sample dresses at a placeholder price (QAR 100) in three sizes (S, M, L), with AI-generated sample photography. Checkout is a *test checkout* — no payment is taken. Search-engine indexing is off. See [Remaining business configuration](#remaining-business-configuration) before launch.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4; every token in `src/styles/tokens.css` (`@theme`), shared classes in `src/app/globals.css` |
| Motion | CSS transitions/keyframes + IntersectionObserver reveals; three.js/React Three Fiber for the 3D packaging reveal only (lazy, with CSS fallback); all of it respects `prefers-reduced-motion` |
| Validation | Zod (server actions) |
| State | Zustand (bag, wishlist, recently viewed — persisted in the browser) |
| Data | Supabase (Postgres, Auth, Storage) **or** a zero-config demo provider |
| Fonts | Castoro Titling (wordmark, titles, capitals only), Castoro (editorial text, italics), Jost (interface), Amiri (Arabic text), Noto Kufi Arabic (Arabic headings), self-hosted via `next/font/local` |
| Deploy | Vercel-compatible |

## Quick start

```bash
npm install
cp .env.example .env.local   # optional — the site runs without it
npm run dev
```

Open <http://localhost:3000> — you are redirected to `/en` or `/ar` based on your saved preference or browser language.

| Route | Purpose |
| --- | --- |
| `/en`, `/ar` | Storefront (every page exists in both languages) |
| `/admin` | Administration dashboard (see [Admin access](#admin-access)) |
| `/sitemap.xml`, `/robots.txt` | Generated; robots disallows everything until indexing is enabled |

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Unit tests (vitest) |
| `npm run test:e2e` | Playwright smoke suite against a production build (`npm run build && npm start` first, or let the config start it); resets the demo store first unless `E2E_KEEP_STORE=1` |
| `npm run images` | Generate responsive WebP variants for `public/assets` (runs automatically before `dev` and `build`) |
| `npm run db:seed` | Seed Supabase with the sample catalogue, settings and content |

## Two data modes

The storefront and admin talk to a single `DataProvider` interface (`src/services/data/provider.ts`).

**Demo mode (default).** With no Supabase variables, products come from `src/services/data/seed/products.ts` and everything written at runtime — orders, enquiries, newsletter sign-ups, settings and admin product edits — is kept in `.data/store.json` (git-ignored). On read-only hosting it falls back to memory for the life of the process. This is what you get on a fresh clone.

**Supabase mode.** Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY`; the same interface reads and writes Postgres with server-side price validation and atomic stock reservation.

### Database setup (Supabase)

1. Create a project at supabase.com.
2. Run the migrations `0001` to `0006` in order, in the SQL editor or with the Supabase CLI:
   - `supabase/migrations/0001_schema.sql` — tables for products, variants, images, categories, collections, profiles, addresses, carts, wishlists, orders, order items, payments, inventory movements, newsletter subscribers, contact enquiries, site settings and content; the `reserve_stock()` function.
   - `supabase/migrations/0002_rls.sql` — Row Level Security policies (public read of the active catalogue, customers see their own data, admins write) and the public `products` storage bucket.
   - `0003` colourways, `0004` atomic `create_order()`, `0005` category hero image and SEO copy, `0006` gift message on orders.
3. Seed the sample data:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… npm run db:seed
   ```
4. Create the first owner: add a user in Supabase Auth, then `ADMIN_EMAIL=you@example.com npm run db:seed` (or set `role = 'owner'` on their row in `profiles`). Invite the rest of the team from Admin → Team.

Orders are only ever created by server code using the service role, so prices and stock cannot be manipulated from the browser.

## Admin access

`/admin` is protected by a signed, HTTP-only session cookie (HMAC-SHA256, 12 h) checked both in the middleware and in every admin page/action.

- **Supabase mode** — sign in with an email/password user whose profile role is `owner`, `admin` or `staff` (roles and the permission matrix: `src/features/admin/permissions.ts`; invitations from Admin → Team).
- **Demo mode** — sign in with `ADMIN_DEMO_PASSWORD`. In development, if that variable is unset, the password `laedel-admin` is used and shown on the login page. In production the variable is required and `ADMIN_SESSION_SECRET` must be set.

Modules: dashboard (sales, what needs doing, warnings), orders (pipeline with dispatch and refund records, packing slip and invoice, CSV), products (bilingual, colourways with photograph upload, sizes, prices, SEO), inventory (adjustments with reasons, the movements ledger), categories and collections, customers, enquiries, discount codes, website content (banners, featured collections, policies), reports (period sales, best sellers, stock, exports), newsletter, settings (delivery, payments, business, notifications, low-stock threshold), team (roles and invitations) and the audit log. Emails go through Resend. The full account is in `docs/ADMIN_PLATFORM_REPORT.md`.

## Environment variables

See `.env.example`.

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | production | Canonical URLs, sitemap, Open Graph |
| `NEXT_PUBLIC_ALLOW_INDEXING` | — | `true` opens the site to search engines and enables Product JSON-LD. Keep `false` until approved. |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase mode | Browser + server auth clients |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase mode | Server only — never exposed to the browser |
| `ADMIN_SESSION_SECRET` | production | ≥ 16 random characters |
| `ADMIN_DEMO_PASSWORD` | demo mode in production | Admin password when Supabase auth is not used |
| `PAYMENT_PROVIDER`, `PAYMENT_PUBLIC_KEY`, `PAYMENT_SECRET_KEY` | later | Reserved for the payment integration |

## Project structure

Feature-based; the full map and the reasoning are in `docs/ARCHITECTURE.md`.

```
src/
  app/[locale]/          storefront routes (en, ar) incl. design-system preview; app/admin; app/api
  components/            ui (primitives), commerce, layout, editorial, motion, three, brand, icons, providers
  features/              products, collections, cart, wishlist, checkout, orders, account, contact, newsletter, admin
  services/data          provider interface, demo + Supabase providers, order utils, seed data
  services/supabase      clients and row types
  lib/ config/ constants/ hooks/ types/ messages/ styles/
  middleware.ts          locale routing + admin protection
supabase/migrations/     0001–0006
scripts/seed.ts          Supabase seed
tests/unit, tests/e2e    vitest, Playwright
public/assets/           brand, campaigns, packaging, products, icons (docs/ASSET_REGISTER.md)
docs/                    research, strategy, guidelines, reviews, QA report
```

## Homepage hero and Italian design touches

The hero shows the gown itself, floating in a sunlit Italian loggia, as a slow cross-fade between front, profile and back views (Roman numerals I · II · III on desktop; phones keep the portrait frame). Cursor movement separates the photograph, the warm light, the gold hairline frame, the wax-seal monogram and the headline into depth planes. Frames are configured on the hero banner in `src/services/data/seed/settings.ts` (`frames`), and the admin Content module edits the banner text and main images.

Italian cues are kept to the arch (an image mask) and the Castoro italic; textures, watermarks, gold rules, numbered chapters and the splash loader were retired in the December 2026 reform (see `docs/research/` and `docs/DESIGN_SYSTEM.md`).

## Brand system

Tokens live in `src/styles/tokens.css` (`@theme`, imported by `globals.css`): `green #1F3F34`, `bordeaux #6B2131`, `gold #C2A062`, warm ivory canvas, plus display/body/arabic font variables. Reusable classes: `display-xl/lg/md`, `eyebrow`, `lede`, `btn-primary/gold/bordeaux/outline/outline-light`, `field`, `gold-rule`, `texture-linen`, `wordmark`, `monogram`.

The wordmark and monogram are rendered through CSS masks from the extracted vector files so they take `currentColor` without ever being retyped or stretched.

## Localisation

Locale lives in the URL (`/en/...`, `/ar/...`), is persisted in a cookie by the middleware, and sets `lang`/`dir` on `<html>`. All copy is in `src/messages/en.ts` and `ar.ts` (same shape, type-checked). Product, category, settings and policy text is stored as `{ en, ar }` pairs. Prices keep Latin digits in both languages (`QAR 100` / `100 ر.ق`). `hreflang` alternates are emitted on every page.

## Doha study and catalogue plan

- `docs/DOHA_MARKET_AND_DESIGN_STUDY.md` — how luxury fashion is bought and worn in Doha, the customer profiles, the social calendar that should drive merchandising, what customers expect from a boutique website, the design direction behind the homepage, and the decisions the business must make before launch.
- `docs/ORDERING_SCENARIOS.md` — every ordering scenario (finding, colour × size availability, bag, checkout, after-order, account, inventory, edge cases) with what the site does today and what still needs a decision.
- `docs/CATALOGUE_PLAN.md` and `docs/catalogue-plan.csv` — the proposed category structure (including Kaftans & Jalabiyas and Bridal & Henna, defined but inactive in code), product attributes for coverage and occasion filtering, and a 52-item list across launch and two further seasons with names in both languages, colours, silhouettes and proposed fabrics. Prices are left blank on purpose.

## Documentation

| Document | Contents |
| --- | --- |
| `docs/MARKET_RESEARCH.md` | Live-site research across GCC, Italian and international luxury e-commerce |
| `docs/SEO_STRATEGY.md` | Qatar/GCC search behaviour, keyword map, titles and metas (EN/AR), implementation status |
| `docs/DESIGN_SYSTEM.md` · `/en/design-system` | Design system v2: type, colour, layout, components, phone rules, motion, copy and imagery rules, the Figma library, the reviewer checklist |
| `docs/research/` | December 2026 studies: luxury design systems (14 sites, live CSS), mobile commerce UX (Baymard, NN/g, Apple, Google), what makes a site look AI-made, and the phone audit that started the reform |
| `docs/MOBILE_STUDY.md` | Phone research (benchmarks, principles, page-by-page spec, targets, QA checklist) |
| `docs/BRAND_GUIDELINES.md` | Digital application of the Packaging System identity |
| `docs/MOTION_GUIDELINES.md` | Motion principles, inventory and fallbacks |
| `docs/ARCHITECTURE.md` | Structure, request flow, data model, security posture, decisions |
| `docs/ASSET_REGISTER.md` | Every shipped asset with origin and rights |
| `docs/DEPLOYMENT.md` | Environments, Vercel/Supabase/self-hosted steps, pre-launch checklist |
| `docs/QA_REPORT.md` | Test results, Lighthouse, review findings and their resolution |
| `docs/reviews/*` | Independent design, customer, engineering/security and SEO reviews |
| `docs/ARCHITECTURE_AUDIT.md` | The audit that drove the restructure |

## Replacing the sample catalogue

1. Edit `src/services/data/seed/products.ts` (or use the admin Products module). Each product carries bilingual name/description/details, one or more **colourways** (each with its own photography and per-size stock), price and SEO fields. Three sample dresses (Élodie, Celeste, Valentina) ship with three colourways each; their extra colours are recoloured samples in `public/assets/products/<slug>/<colour>/`.
2. Drop photography into `public/assets/products/<slug>/` (3:4, WebP) or upload to the Supabase `products` bucket and paste the URLs.
3. Sizes are defined once in `SIZES` in `src/types/index.ts` (currently S, M, L; the database already accepts XS–XL).
4. Hair care: the inactive `hair-care` category exists in `categories.ts`; set `isActive: true` and add products when ready.

## Remaining business configuration

Nothing below has been invented; each item is a placeholder to be confirmed by the business and then entered in **Admin → Settings / Website content** or the dictionaries:

- Real products, prices, photography, fabric compositions and care instructions.
- Delivery areas, fees, timings and any complimentary-delivery threshold.
- Payment provider and merchant credentials (card / wallets / cash on delivery); until then every order is flagged `test`.
- Returns and exchange periods, refund conditions; shipping, privacy and terms wording; legal entity details.
- Contact email, WhatsApp, business location, Instagram / TikTok links.
- `NEXT_PUBLIC_SITE_URL`, then `NEXT_PUBLIC_ALLOW_INDEXING=true` once the above is approved.
- Customer accounts (Supabase Auth magic link is wired on the Account page once Supabase variables exist).
- Transactional email (order confirmation) — not yet connected to a mail provider.

## Deployment (Vercel)

1. Import the repository, framework preset *Next.js*.
2. Add the environment variables above (`NEXT_PUBLIC_SITE_URL`, `ADMIN_SESSION_SECRET`, Supabase keys or `ADMIN_DEMO_PASSWORD`).
3. Deploy. In demo mode on Vercel the JSON store is in-memory per instance, so use Supabase for anything beyond previews.

## Lighthouse (production build, measured)

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Home — mobile | 88–99 (median 95) | 100 | 100 | 58* |
| Home — desktop | 99 | 100 | 100 | 58* |
| Shop — mobile | 99 | 100 | 100 | 58* |
| Product — mobile | 100 | 100 | 100 | 58* |
| Product — desktop | 100 | 100 | 100 | 58* |
| Home (Arabic) — mobile | 77–95 (bimodal, see docs/QA_REPORT.md) | 100 | 100 | 58* |

\* SEO is capped while `NEXT_PUBLIC_ALLOW_INDEXING` is `false` (the "page is blocked from indexing" audit fails by design); every other SEO audit passes. Mobile performance varies run to run under Lighthouse's simulated throttling: the home page's LCP lands either before or after hydration in the trace, which the simulation reports as 1.1 s or about 4.5 s; measured resource timings are under 0.5 s in both cases.

## Quality checks run

`npm run typecheck`, `npm run lint`, `npm test` (vitest), `npm run build`, `npm run test:e2e` (Playwright smoke suite on desktop Chrome and Pixel 7), Lighthouse on the production build, visual review of every page in English and Arabic at desktop and mobile widths, and four independent reviews (design direction, customer journey, engineering and security, SEO and content) whose findings and resolutions are in `docs/QA_REPORT.md`.
