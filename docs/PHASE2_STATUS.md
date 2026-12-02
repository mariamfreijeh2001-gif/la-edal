# Phase 2: production readiness. Where things stand (2 December 2026)

The owner's brief for Phase 2 asks that the site be taken from a visually finished demonstration to a market-ready, professionally run shop: the real dress collection, a Supabase backend, a complete administration dashboard, real order management, Resend email, and a launch. This note records what the repository already has, what is half there, and what is missing, so the work can be planned against facts. It was drawn from a read of the code on the working branch (`claude/blissful-archimedes-nuimiz`), not from the deployed site.

## 0. Update of 2 December 2026

The administration platform was built on 2 December: see `docs/ADMIN_PLATFORM_REPORT.md` for the current state, the schema (migrations 0009–0010), the order workflow, email, permissions and the remaining plan. Sections 1–3 below describe the state before that work and are kept for the record.

## 1. What exists and works

**Data layer** (`src/services/data/`)
- A `DataProvider` interface with two implementations: `demo-provider.ts` (catalogue from `seed/*.ts`, everything else saved to `.data/store.json`) and `supabase-provider.ts` (Postgres through the service role). `getProvider()` picks Supabase when `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set.
- Entities: products (colourways as jsonb), variants (stock per colour and size), categories, collections, orders with items and a jsonb timeline, customers (derived from orders), enquiries, subscribers, settings (one row), content (one row).
- `order-utils.ts`: order numbers `LE-XXXXXX`, server-side pricing of lines (never trusting the client), duplicate-line merging, quantity 1–10, totals with the free-shipping threshold, one-time restock on cancel or refund before dispatch.

**Supabase** (`supabase/migrations/0001` to `0008`)
- Tables for profiles, catalogue, addresses, carts, wishlists, orders, order items, payments, inventory movements, newsletter, enquiries, site settings and site content; a `products` storage bucket.
- Row-level security: catalogue public, orders readable only by their owner, admin by `profiles.role`; anonymous insert and read rights removed from newsletter, enquiries, settings and content (0007).
- `create_order()` is atomic: decrements stock, writes inventory movements, inserts the order, its items and a payment row, raises `OUT_OF_STOCK`. The provider retries number collisions.
- `upsert_product()` keeps variants that past orders refer to, with stock 0.
- `scripts/seed.ts` loads the catalogue, settings and content, and promotes `ADMIN_EMAIL` to admin.

**Administration** (`src/app/admin/`, `src/features/admin/`)
- Login by Supabase password with the admin-role check, or a demo password; lockout after 5 failures per IP and email; a 12-hour HMAC cookie checked by the middleware and `requireAdmin()`.
- Dashboard stats; products (search, archive, restore, a form with up to four colourways, pasted image paths, stock per size per colourway); orders (filter by status, search by number or email, a test badge; a detail page that changes order and payment status, adds an internal note, restocks on cancel); customers with order history; enquiries with status; subscribers with a safe CSV export; settings (delivery methods and fees, free-shipping threshold, payment methods, contact, socials, SEO, announcement); content (the home hero copy and the four policies with an approved flag).

**Checkout and orders** (`src/features/checkout/`, `src/features/cart/`)
- Zod validation including Qatar phone numbers with Arabic digits; rate limit 10 per 10 minutes; an httpOnly cookie for the confirmation page; confirmation and tracking pages that expose only public fields.
- Payment is test mode: every order is flagged `isTest` with `paymentStatus: "test"`.

**Security and operations**
- Honeypot on the contact form; rate limits on contact and newsletter; JSON-line logging; `ADMIN_SESSION_SECRET` required in production; robots and indexing off until `NEXT_PUBLIC_ALLOW_INDEXING=true`; security headers in `next.config.ts`.

**Tests**
- Unit: order utilities, catalogue filters and bilingual search. End to end: both locales, 404s, add to bag and a test checkout, the phone shell, Arabic RTL.

## 2. What is partial

- **Customer accounts**: a magic-link sign-in only; no order history, saved addresses or wishlist sync; `orders.profile_id` is never set.
- **Dispatch and refunds**: no fields for courier, tracking number or refund reference; the customer never sees dispatch details. Payment status is set by hand; there is no provider to refund against.
- **Images**: the storage bucket exists but the admin only accepts pasted paths; no upload, no resizing on upload.
- **Stock**: editable only through the full product form; `setVariantStock` exists but is unused; the demo provider's stock writes are not atomic.
- **Home content**: only the hero copy and images are editable; the rest of the home page reads the dictionaries.
- **Delivery**: fees seeded at 0, timings "to be confirmed", areas free text; no zones.
- **Rate limits and login throttling**: in memory, per process; they reset on each deploy.

## 3. What is missing

- Any email, SMS or WhatsApp sending; no Resend, SMTP or Twilio code or variables.
- A payment provider and its webhooks.
- Admin management of categories and collections (seed only); order export, packing slips, invoices, bulk actions; an audit log; roles beyond one admin flag.
- Tests for the admin, auth, tracking, contact, newsletter, rate limits, the Supabase provider and the SQL functions.
- The `carts`, `addresses`, `wishlists` and `payments` tables are unused by the app.

## 4. What the owner must supply, and in which form

1. **The local project**, pushed to the working branch: the real photographs under `public/assets/products/<dress>/...` and any edits. The cloud session cannot read a computer it is not attached to.
2. **A Supabase access token**, saved on the "la-edal" cloud environment as `SUPABASE_ACCESS_TOKEN` (Network secrets or an environment variable), and a **new session** started on that environment, since a running session does not pick it up. Also the project's reference (the `xxxx` in `https://xxxx.supabase.co`), so its host can be allowed on the environment's network.
3. **A Resend account**: its API key saved the same way as `RESEND_API_KEY`, and a sending domain verified in Resend (DNS records the owner adds at the domain registrar).
4. **Business facts** for the content: delivery areas, fees and timings; returns and exchange terms; the customer-care email and WhatsApp number; social accounts; the legal name and registration for the policies.
5. **A payment decision**: a Qatar gateway (Tap, Dibsy, QPay) with a merchant account in the business's name, or cash on delivery at launch.

## 5. The plan, in order

1. ~~Sync with the pushed local project; audit the real photographs; organise them; flag unclear products.~~ Done 2 December: `docs/PHOTOGRAPHY_AUDIT.md`.
2. ~~Replace the sample catalogue with the real collection in the seed.~~ Done 2 December per the owner's answers (audit §7): eighteen evening gowns by style code, four white dresses (provisional codes WD01 to WD04), three day-dress samples kept and labelled. Still open: real prices, stock or made-to-order per gown, the white-dress ownership and codes, the two campaign photographs, and the database seed once Supabase is linked. The sample badge now shows only on the three day samples; the footer line says prices and availability are placeholders.
3. Set up Supabase from the CLI: link the project, apply migrations, seed, promote the admin user, create the storage bucket policies; move product images to storage with the admin able to upload.
4. Complete the dashboard: image upload, stock per size and colour at a glance, dispatch fields (courier, tracking, date) and refund reference, categories and collections, order export, an audit log, packing slip and invoice views.
5. Order management: statuses as a real pipeline (new, confirmed, packed, dispatched, delivered, cancelled, refunded) with the timeline, customer-visible tracking, restock rules, durable rate limits.
6. Resend: order placed (customer and house), dispatched with tracking, cancelled or refunded, enquiry received (house), newsletter welcome; bilingual templates in the house style.
7. Content: every hedge replaced by the supplied facts; policies approved; settings filled.
8. Launch: payment or cash on delivery wired, indexing on, sitemap submitted, Lighthouse, tests across the new areas, the release checklist in `docs/DEPLOYMENT.md`.
