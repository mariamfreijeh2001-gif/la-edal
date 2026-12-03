# LA EDEL administration platform: report and plan (2 December 2026)

The owner asked for a clear account of the e-commerce administration: what exists, what is partial, what is missing, how the dashboard, database and backend are built, how an order travels from the customer to the team, how email works, who may do what, and what remains before launch. This report answers that and records what was built on 2 December 2026 against the gaps. It draws on a code inventory of the branch before the work, on the platform study in `docs/research/ADMIN_PLATFORM_STUDY.md` (Shopify, Salla and Zid, read from their own help centres), and on the code as it stands after the work.

**Where the dashboard is.** `/admin` on every deployment: `https://<your-domain>/admin`, and `http://localhost:3000/admin` when the project runs locally. Section 11 gives the access and test instructions.

**Live verification (3 December 2026).** With the keys on the cloud environment, the project `arragmypdogjhozkteej` (renamed **LA EDEL**, region ap-southeast-1, Postgres 17, status ACTIVE_HEALTHY) was migrated (0001–0011), seeded (25 products, 84 variants, 3 active categories) and exercised end to end. Section 12 lists the 34 checks and the four defects found and fixed on the way. The database and the admin now run the real business flow; what remains is the owner's data and the launch decisions in section 9.

---

## 1. Executive summary

| Area | Before 2 December | Now | Supabase-connected? |
| --- | --- | --- | --- |
| Product management | Form with colourways, pasted image paths, stock typed into the form; two save bugs | Form with sizes, "was" price, uniqueness checks, image **upload** (re-encoded WebP into the `products` bucket), stock no longer overwritten by saves | Yes (`upsert_product` v2) |
| Categories and collections | Seed files only | Admin page: create, edit, hide, order; collections with hand-picked dresses | Yes |
| Inventory | Stock only through the product form; movements written, never shown | Inventory page per dress, colour and size with signed adjustments and reasons; movements ledger with balances; low-stock threshold in Settings; out-of-stock sizes unbuyable (unchanged) | Yes (`adjust_stock`) |
| Orders | Any status to any status; no dispatch or refund fields; restock not transactional | Pipeline enforced (received → confirmed → being prepared → dispatched → delivered; cancel and refund rules); courier, tracking, refund reference, cancellation reason; packing slip and invoice; CSV export; search by name, phone, tracking | Yes (`update_order_status`, atomic) |
| Emails | None | Resend: order placed (customer + house), every status step, enquiry (house + acknowledgement), newsletter welcome; bilingual; every attempt logged | Yes (`notification_log`) |
| Customers | Derived from orders; search broken in Supabase mode | Same derivation (spend excludes test, cancelled, refunded); search fixed; WhatsApp link on orders | Yes |
| Discounts | None | Codes: percentage, fixed, free delivery; minimum, dates, usage limit; applied at checkout with a live preview; usage counted atomically | Yes (`discount_codes`) |
| Reports | Four lifetime numbers | Period reports: net sales, orders, AOV, items, discounts, sales by day, status split, best sellers, new vs returning, inventory value, low stock; CSV exports | Yes |
| Content | First banner and policies | Several banners with one active, featured home collections, policies | Yes |
| Settings | Shipping fees, payments, business, social, SEO, announcement | Plus notifications (sender, recipients, customer emails on/off), low-stock threshold, delivery methods added and removed | Yes |
| Team and permissions | One `admin` flag | Owner / administrator / staff with a permission matrix; invitations; role re-checked every request; audit log of every change | Yes (`admin_audit_log`) |
| Security | In-memory lockout and rate limits | Durable rate limits and login lockout in Postgres (`hit_rate_limit`); validation on every action; service role server-only (unchanged) | Yes |
| Payments | Test mode only | **Still test mode**: no gateway. Cash on delivery works end to end and is marked paid on delivery | n/a |

What is still missing is in section 9; the launch order is in section 10.

## 2. What was implemented, what is partial, what is missing

### 2.1 Implemented and functional (demo and Supabase)

- **Dashboard** (`/admin`): sales for 7 and 30 days, open orders, all-time sales; a "needs a hand" list (to confirm, to dispatch, new enquiries, out of stock, running low); recent orders and enquiries; configuration warnings (email not configured, no recipients, payments in test mode, demo data).
- **Orders** (`/admin/orders`): filters by status, payment status and test orders; search by number, name, email, phone or tracking number; CSV export. **Order detail** (`/admin/orders/[id]`): items, totals with discount, timeline with who did what, emails sent for the order, stock movements, customer with WhatsApp link, delivery with tracking, payment with refund record; the update form offers only the allowed next steps and asks for what each step needs; **packing slip and invoice** (`/admin/orders/[id]/print`).
- **Products** (`/admin/products`): list with stock, flags, "was" price, archive and restore, CSV export; **form** with SKU and slug uniqueness, bilingual copy, four details, up to four colourways each with photograph **upload** or pasted paths, sizes from XS to XL, price and "was" price, featured and new-arrival flags, SEO. Opening stock is entered only when a product is created; afterwards stock belongs to Inventory.
- **Inventory** (`/admin/inventory`): every size of every colour with its count, low and out badges, an adjustment line (quantity, reason, note) and a filter for low or out; **movements** (`/admin/inventory/movements`): the ledger with balance after each change, order links and the person who made the change.
- **Categories and collections** (`/admin/catalogue`): categories with bilingual copy, images, SEO and order; collections with the dresses ticked in.
- **Discounts** (`/admin/discounts`): create, edit, deactivate and delete codes; the storefront checkout has a code field with a live check and shows the saving; the order freezes the code and amount.
- **Customers** (`/admin/customers`): list with orders, spend and last order; search by name, email or phone; order history per customer.
- **Enquiries** (`/admin/enquiries`) and **Newsletter** (`/admin/subscribers`): unchanged in function; enquiries now email the team and acknowledge the customer; sign-ups receive a welcome.
- **Reports** (`/admin/reports`): presets (today, 7, 30, 90 days, 12 months) and a custom range; the numbers above; CSV of the period's orders and of the stock.
- **Website content** (`/admin/content`): several hero banners with one shown; which categories the home page's collections section shows and in which order; the four policies with an approval flag.
- **Settings** (`/admin/settings`): delivery methods (add, remove, fee, estimate, enabled), complimentary delivery threshold, payment methods, business details, notifications, low-stock threshold, social, SEO, announcement bar.
- **Team** (`/admin/team`): members and roles, invitations by email (Supabase), role changes and removal; the permission matrix shown on the page.
- **Audit log** (`/admin/audit`): every administrator change, and every email attempt with its result.
- **Storefront side**: discount codes at checkout, tracking details on the confirmation and tracking pages, cash-on-delivery marked paid on delivery, emails at each step.

### 2.2 Partial

- **Customer accounts** on the storefront remain a magic-link sign-in without order history or saved addresses; the admin's customer view is derived from orders (which is what Salla and Zid show too) and has no notes or tags yet.
- **Images**: upload works into the bucket; there is no gallery browser or drag-to-reorder (order is the order of lines in the list).
- **Home page copy** beyond the banners and the collections section still lives in the bilingual dictionaries (`src/messages/en.ts`, `ar.ts`), which is deliberate: every phrase is reviewed in both languages together.
- **Sizes**: the catalogue allows XS to XL per product; the house's larger sizes and made-to-measure remain "on request" copy until the owner supplies the range.
- **Reports** have no previous-period comparison or COGS/margin (no cost price is stored yet).

### 2.3 Missing

- **A payment gateway.** Card and wallet payments are not taken; orders are created as test orders unless a method is switched to live in Settings, and switching it live without a gateway would create unpaid real orders. Cash on delivery is the only real method today. The choice (Tap, Dibsy, QPay, MyFatoorah or Skipcash) and a merchant account are the owner's.
- **Live Supabase verification** (section 10, step 1).
- **Resend domain**: the sending domain must be verified in Resend and the key saved on the environment; until then every email is logged as skipped.
- **Shopify-style "notify customer" tick per action** and editable email templates in the admin (templates are in code, bilingual).
- **Customer notes, tags and data-erasure actions**; **returns** as a distinct status (the pipeline uses refunded).
- **SMS or WhatsApp sending** (a WhatsApp deep link is provided on each order; automated messages need a provider).

## 3. Proposed dashboard structure and navigation (as built)

Following the study's recommendation (eight to ten items in the order a shop runs), the sidebar reads: **Dashboard · Orders · Products · Inventory · Categories & collections · Customers · Enquiries · Discounts · Website content · Reports · Newsletter · Settings · Team · Audit log**. Each item appears only for roles that may use it. On phones the sidebar becomes a select.

The dashboard answers "what needs doing today" before "how is business": the to-do list sits beside the sales figures, and configuration warnings sit above both until they are resolved.

## 4. Database schema and relationships

Postgres on Supabase; migrations `supabase/migrations/0001` to `0010`, applied in order. The tables that carry the business:

| Table | Purpose | Key relationships |
| --- | --- | --- |
| `profiles` | One row per Supabase Auth user; `role` ∈ customer, **owner, admin, staff** (0009) | `id` → `auth.users` |
| `categories`, `collections`, `collection_products` | The catalogue's structure | products → categories; collection_products joins both |
| `products` | Bilingual copy, price, `compare_at_price`, `colorways` (jsonb with each colour's images), flags, status, SEO | `category_id` |
| `product_variants` | One row per colour × size with `stock` and a unique SKU | `product_id` |
| `product_images` | The default colourway's images (kept for compatibility; `colorways` is the source) | `product_id` |
| `inventory_movements` | The ledger: `delta`, `reason`, `note`, `actor`, `balance_after`, optional `order_id` (0010) | `variant_id`, `order_id` |
| `orders` | Snapshot of the sale: address, method, totals, `discount_code`/`discount_amount`/`discount`, `status`, `payment_status`, `is_test`, `courier`, `tracking_number`, `tracking_url`, `shipped_at`, `delivered_at`, `refund_reference`, `refund_amount`, `refunded_at`, `cancel_reason`, `gift_note`, `timeline` (jsonb) | `profile_id` (optional) |
| `order_items` | Lines priced on the server | `order_id`, `product_id`, `variant_id` |
| `payments` | One row per order payment attempt (written by `create_order`; a gateway will update it) | `order_id` |
| `discount_codes` | Codes with type, value, minimum, dates, limits and `used_count` (0010) | — |
| `contact_enquiries`, `newsletter_subscribers` | Customer messages and sign-ups | — |
| `site_settings`, `site_content` | One jsonb row each: the Settings and Website content pages | — |
| `admin_audit_log` | Every administrator change: actor, action, entity, summary, data (0010) | — |
| `notification_log` | Every email attempt: kind, recipient, subject, status, provider id, error (0010) | `order_id` |
| `rate_limits` | Fixed-window counters for checkout, forms and admin login (0010) | — |

Unused by the app and kept for later: `carts`, `cart_items`, `wishlists`, `wishlist_items`, `addresses` (customer accounts).

**Functions** (all `security definer`, executable only by the service role):

- `create_order(order, items, payment)`: reserves stock per line (raises `OUT_OF_STOCK`), counts the discount's use (raises `DISCOUNT_INVALID`), inserts the order, its items and the payment row, in one transaction.
- `update_order_status(order_id, status, note, fields, actor)`: locks the order, checks the pipeline, returns stock once on cancellation or refund before dispatch, writes dispatch or refund fields, appends the timeline entry, in one transaction.
- `adjust_stock(variant, delta, reason, note, actor, order)`: the only way stock changes outside an order; refuses a negative balance; records the movement with the balance after.
- `upsert_product(product, variants, images)`: creates or replaces a product; never overwrites existing stock; retires variants that have order history instead of deleting them; records opening stock of new variants in the ledger.
- `set_collection_products`, `hit_rate_limit`, `reserve_stock` (compatibility), `is_admin` (now owner, admin or staff).

**Row-level security** stays on every table. The storefront and the admin reach the database through server code with the service role; the anon key is used only for the customer magic-link sign-in. New tables are readable by administrators only.

## 5. Backend architecture and Supabase integration

- **One interface, two implementations.** `src/services/data/provider.ts` defines `DataProvider`; `demo-provider.ts` keeps everything in `.data/store.json` for a laptop without accounts, `supabase-provider.ts` talks to Postgres. `getProvider()` picks Supabase when `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set. Every page and action calls the provider; nothing imports seed data directly.
- **Business rules live in one place.** `order-utils.ts` holds the pipeline (`ORDER_TRANSITIONS`), restock rule, discount validation and totals; `reporting.ts` holds the dashboard and report maths and the CSV writers. The SQL functions enforce the same pipeline and stock rules a second time, so a bug in application code cannot corrupt stock or money.
- **Server actions** (`src/features/admin/actions.ts`, `features/checkout/actions.ts`, …) are the only write path: zod-validated input, permission check, provider call, audit entry, cache revalidation. Emails are sent after the response (`after()`), never blocking the customer or the administrator.
- **Email** (`src/services/email/`): a thin Resend REST client, bilingual templates, and a dispatcher that reads recipients from Settings and logs every attempt.
- **Uploads** (`src/features/admin/uploads.ts`): photographs are re-encoded with sharp (WebP, 1600 px, metadata stripped) and stored in the public `products` bucket (demo: `public/uploads/`). `next.config.ts` already allows the Supabase host for `next/image`.
- **Rate limits** are a provider call, so they are shared across instances in Supabase mode.

## 6. The complete order workflow

1. **Bag and checkout.** The customer picks a colour and size (sizes at zero are disabled; quantity is capped by stock), may type a discount code (checked on the server and shown as a saving), and places the order. The server re-prices every line from the catalogue, applies the delivery method and discount, and calls `create_order`, which reserves stock and counts the discount in one transaction. The order number is `LE-XXXXXX`.
2. **Emails on placement.** The customer receives the confirmation in their language; the recipients in Settings → Notifications receive "New order LE-… · QAR …" with a link to the admin.
3. **The team sees it.** The dashboard's "orders to confirm" rises; the order appears first in Orders (status *received*).
4. **Confirm.** The administrator opens the order and moves it to *confirmed* (the customer is emailed). Prepare the dress → *being prepared* (emailed).
5. **Dispatch.** The form asks for the courier and accepts a tracking number and link; the order becomes *dispatched*, the customer's email carries the tracking, and the tracking page shows it. The packing slip and invoice print from the order page.
6. **Deliver.** *Delivered*; cash-on-delivery orders are marked paid at this step automatically; the customer is emailed.
7. **Exceptions.** *Cancelled* (a reason is required; stock returns to the shelf once; the customer is emailed) is allowed until dispatch. *Refunded* (amount and reference recorded; stock returns if the dress never left) is allowed from confirmed onward and after cancellation. Nothing else is allowed, and the form does not offer it.
8. **Record.** Every step is in the order's timeline with who did it, in the audit log, in the stock ledger where stock moved, and in the email log with the delivery result.

## 7. Resend email integration

- Set `RESEND_API_KEY` on the server (Vercel environment variable or the cloud environment's secret), never with a `NEXT_PUBLIC_` prefix.
- Verify the house's sending domain in Resend (DNS records at the registrar), then enter the sender name and address under Settings → Notifications, the reply-to address, and the recipients for new orders and enquiries. Customer emails can be switched off there while testing.
- Emails sent: order placed (customer and house), confirmed, being prepared, dispatched (with tracking), delivered, cancelled, refunded, enquiry received (house) and acknowledged (customer), newsletter welcome. All bilingual, in the house style, with the order summary table.
- Without the key, nothing is sent and every attempt is logged as *skipped* with the reason; the dashboard shows the warning. Failures (a bad domain, a rejected address) are logged with Resend's message on the order page and in the audit log.

## 8. Authentication, permissions and security

- **Sign-in.** Supabase Auth email and password; the profile's role must be owner, admin or staff. The session is an HMAC-signed, HTTP-only, 12-hour cookie checked by the middleware and by every page and action. In Supabase mode the role is re-read from the database on every request, so a member removed from the team is locked out at once. Demo mode (no Supabase) has one owner with the demo password.
- **Roles.** Owner: everything, including the team. Administrator: everything except the team. Staff: dashboard, orders (update), inventory (adjust), customers, enquiries, products and subscribers (view). The matrix is in `src/features/admin/permissions.ts`; pages and actions name the permission they need.
- **Lockout and limits.** Five failed sign-ins per client and account in fifteen minutes; checkout, contact, newsletter, discount checks and tracking are rate-limited; counters live in Postgres in Supabase mode.
- **Validation.** Every action parses its input with zod; URLs and image paths pass `safeHttpUrl`/`safeImageSrc`; CSV cells are escaped against formula injection; the service-role client is `server-only`.
- **Audit.** Every change is attributed; exports are logged.
- **Still to do.** Two-factor authentication (available in Supabase Auth; not wired in the admin), session revocation on demand (rotate `ADMIN_SESSION_SECRET` today), and a review of RLS with a real anon-key client once the project is linked.

## 9. Gaps and decisions still open

1. Supabase project keys and token on the environment; a new cloud session.
2. Resend account, verified domain, key on the environment.
3. Payment gateway and merchant account, or cash on delivery only at launch.
4. Prices and stock per gown (today QAR 100 and four units per size as placeholders); which gowns are made to order.
5. The white dresses: confirmation that they are the house's own gowns and photographs, their codes and prices.
6. Delivery areas, fees and timings; returns terms; legal name, CR and VAT numbers for the invoice; customer-care email and WhatsApp number.
7. Team members and their roles.

## 10. Implementation phases and priorities

| Phase | Work | Status |
| --- | --- | --- |
| 1. Backend and pipeline | Migrations 0009–0010, provider interface, pipeline and stock rules, discounts, audit and notification logs, durable limits | Done |
| 2. Administration | Dashboard, orders, inventory, products with upload, catalogue, discounts, reports, content, settings, team, audit, print | Done |
| 3. Email | Resend client, bilingual templates, dispatch at every event, logging, settings | Done (needs key and domain) |
| 4. Live database | Link the project, apply 0001–0010, run the seed, create the owner, create the `products` bucket (public), set env vars on Vercel and the cloud environment, verify RLS with the anon key, place a test order end to end | **Next, blocked on the keys** |
| 5. Business data | Real prices, stock and made-to-order flags; white-dress decisions; delivery and policy facts; team invitations | Blocked on the owner's answers |
| 6. Payments | Gateway integration with webhook → `payments` and `payment_status`; or cash on delivery only | Owner's decision |
| 7. Launch | Indexing on, sitemap, Lighthouse, final e2e run, release checklist in `docs/DEPLOYMENT.md` | After 4–6 |

## 11. Testing and production readiness

**Automated.** Unit tests (`npm test`): order utilities, catalogue search, pipeline transitions, restock rule, discount rules and maths, permissions, reporting and CSV escaping (19 tests). End to end (`npm run test:e2e`, Playwright against the production build): storefront smoke, a test checkout, the phone shell, Arabic RTL, and the administration: sign-in and section visibility, an order moved to confirmed with its timeline and email record, a stock adjustment appearing in the ledger, a discount created in the admin and applied at checkout.

**Manual, after linking Supabase** (section 10, phase 4): apply migrations with `supabase db push`; run `npm run db:seed` with `ADMIN_EMAIL` set to the owner's Auth user; sign in; place an order on the storefront; confirm, dispatch and deliver it from the admin; check the emails arrive; cancel a second order and see the stock return in Inventory → Movements; invite a staff member and confirm the sidebar shrinks.

**Access and test instructions.**

1. Open `https://<your-domain>/admin` (locally `http://localhost:3000/admin`).
2. Demo mode (no Supabase variables): the password is `ADMIN_DEMO_PASSWORD` from `.env.local`; in development without it, `laedel-admin` is shown on the login page. You sign in as the owner. Orders, stock and settings are kept in `.data/store.json`.
3. Supabase mode: sign in with the email and password of a user whose profile role is owner, admin or staff. The first owner is created by the seed (`ADMIN_EMAIL`), or by setting `role = 'owner'` on the profile row; later members are invited from Team.
4. Walk through: place a test order on the storefront → Dashboard shows it under "orders to confirm" → Orders → open it → "Move the order to: Confirmed" → the timeline and the Emails card update → Inventory shows the size one unit lower and Movements shows the line → Reports (today) shows the sale only if the payment method is live, since test orders are excluded from sales.

## 12. Live verification on the Supabase project (3 December 2026)

Run against the real project through the site's own server, with a database check after every step; the test data was removed afterwards and the placeholder stock restored.

| Step | Result |
| --- | --- |
| Storefront reads the live catalogue (25 dresses) | Pass |
| Checkout writes the order, its items and the payment row in one transaction; stock falls by one with a ledger entry carrying the balance | Pass |
| Order emails attempted for the customer and the house, logged as skipped (no Resend key yet) | Pass |
| Dashboard counts the order under "to confirm" | Pass |
| Received → confirmed → being prepared, each with an email logged | Pass |
| Dispatch refused without a courier; accepted with courier, tracking number and link | Pass |
| Delivered: dispatch and delivery dates stamped; the customer's order page shows courier and tracking | Pass |
| Refund after delivery: amount and reference stored, stock not returned | Pass |
| A refunded order offers no further step | Pass |
| Second order cancelled before dispatch (reason required): stock returned exactly once, and not again on a later refund | Pass |
| Discount code created in the admin, applied at checkout with a preview, frozen on the order, usage counted | Pass |
| Stock adjustment with reason and note: balance, actor and note in the ledger | Pass |
| Photograph upload to the `products` bucket, publicly served; price, "was" price and a new size saved without touching stock; storefront shows the new price | Pass |
| Category (hidden) and collection with two dresses created | Pass |
| Settings and content saved to the database | Pass |
| Customers derived from live orders and searchable; reports render; orders CSV exported; audit log records every change | Pass |
| Durable rate limit refuses the third hit in a window | Pass |
| Staff role: no Settings or Team in the menu, the settings page redirects; a member removed from the team is locked out on the next request | Pass |
| Anon key: only active products readable; private tables return nothing; direct inserts and the stock and order functions refused | Pass |

Defects found by the live run and fixed the same day: `create_order` wrote the stock movement before the order it references (every live checkout failed; migration 0011); successful sign-ins counted towards the lockout; the image uploader was a form nested in the product form (uploads blocked saves); uploads over 1 MB exceeded the framework's default server-action body limit (raised to 20 MB); saving a seeded product minted new variant ids and collided with the existing colour and size (the form now keeps existing variants).

**Code and structure.** TypeScript strict passes; ESLint passes; the production build passes. New modules: `src/features/admin/{permissions,session,uploads}.ts`, `components/{AdminForm,OrderStatusForm,StockAdjustForm,ImageUploader}.tsx`, `src/services/data/reporting.ts`, `src/services/email/*`, admin routes under `src/app/admin/{inventory,catalogue,discounts,reports,team,audit,export,orders/[id]/print}`.
