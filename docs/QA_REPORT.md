# LA EDEL — QA Report

Date: 2026-11-30 · Branch `claude/blissful-archimedes-nuimiz` · Production build (`next build`) measured locally.

## 1. Automated gates

| Check | Result |
|---|---|
| `npm run typecheck` (TypeScript strict, no `any`) | pass, 0 errors |
| `npm run lint` (ESLint, Next core-web-vitals) | pass, 0 warnings |
| `npm test` (vitest: catalogue filters/search, colour×size stock, order pricing from catalogue, stock rejection, totals) | 9 / 9 pass |
| `npm run test:e2e` (Playwright, desktop Chrome + Pixel 7: locale direction, real 404s, size gate → bag drawer → guest checkout with gift message → confirmation, Arabic prices and RTL) | 8 / 8 pass |
| `npm run build` | pass |

## 2. Lighthouse (local production build, headless Chromium)

Mobile (default throttling) · Desktop preset. SEO is capped by the intentional `noindex` until `NEXT_PUBLIC_ALLOW_INDEXING=true`; every other SEO audit passes.

| Page | Perf mobile | Perf desktop | A11y | Best practices | LCP mobile | CLS |
|---|---|---|---|---|---|---|
| Home `/en` | 88–99 (3 runs, median 99) | 98 | 100 | 100 | 1.1 s (one run 3.5 s) | 0 |
| Home `/ar` | 96 | 99 | 100 | 100 | 1.1 s | 0.006 |
| Shop `/en/shop` | 92 | 99 | 100 | 100 | 3.3 s | 0 |
| Product `/en/products/elodie-dress` | 100 | 100 | 100 | 100 | 0.9 s | 0 |

Total transfer on the mobile home page: 463 KB (was 544 KB before the font subset and hero-frame fixes). Scripts: 136 KB; three.js never loads on phones.

## 3. Manual verification

Screens reviewed in English and Arabic at 1440×900 and 390×844: home (seven chapters, entrance curtain once per session, ring, 3D reveal and its CSS fallback), shop and categories with filters, product page (colour×size interplay, zoom, "what arrives"), bag drawer and page, checkout (validation, delivery and payment choices, gift message), confirmation, tracking, account, wishlist, about, experience, contact, FAQ, size guide, policies, 404, admin (login, dashboard, products, orders, content, settings), design-system preview.

## 4. Independent reviews

See `docs/reviews/`. Findings and their resolution are listed below once the reviews complete.

| Review | Findings | Fixed in this delivery | Deferred (needs business input) |
|---|---|---|---|
| Design director | pending | | |
| Customer journey | pending | | |
| Engineering and security | pending | | |
| SEO and content | pending | | |

## 5. Known limitations

- Payments are not connected; every order is a flagged test order. Transactional email is not connected.
- Product photography, prices, fabrics, policies, delivery fees and contact details are placeholders awaiting the business (flagged in the interface as sample or "to be confirmed").
- Eid and Wedding Guest seasonal edits from the SEO strategy are specified but not built.
- Supabase row types are hand-written from the migrations; regenerate with `supabase gen types` once a project is linked.
