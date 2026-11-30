# LA EDEL — Deployment

## Environments

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical origin, no trailing slash (`https://laedel.qa`). Used for canonical/hreflang, sitemap, JSON-LD. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | yes | Keep `false` until content is approved; `true` enables indexing, product JSON-LD and sitemap exposure. |
| `ADMIN_SESSION_SECRET` | yes (prod) | Long random string signing the admin cookie. Rotate to invalidate every session. |
| `ADMIN_DEMO_PASSWORD` | yes (prod, demo auth) | Admin password while Supabase Auth is not used. Minimum 12 characters. |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | for Supabase mode | Without them the site runs in demo mode. The service role key is server-only; never expose it with `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_IMAGE_HOSTS` | optional | Comma-separated extra image hosts for `next/image`. |
| `PAYMENT_PROVIDER`, `PAYMENT_PUBLIC_KEY`, `PAYMENT_SECRET_KEY` | later | Reserved; payments are not implemented. Orders stay flagged as test. |

## Vercel (recommended)

1. Import the repository; framework preset Next.js; Node 20+.
2. Set the variables above for Production and Preview. Demo mode on serverless keeps runtime writes in memory per instance, so use Supabase for anything shared.
3. Deploy. `npm run build` first runs `prebuild`, which generates the responsive image variants into `public/assets/_opt/` (git-ignored, about 11 MB for the sample catalogue); no extra step. Self-hosted builds need `sharp` (installed with Next).
4. Point the domain, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Supabase

1. Create a project; run `supabase/migrations/0001` to `0006` in order (SQL editor or CLI).
2. Create the storage bucket for product photography if images will be hosted there; add its host to `NEXT_PUBLIC_IMAGE_HOSTS` if it differs from the project URL.
3. Seed sample data (optional): `NEXT_PUBLIC_SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… npm run db:seed`.
4. Verify RLS: anonymous clients must not read orders, enquiries or subscribers (`0002_rls.sql`).

## Self-hosted (Node)

```bash
npm ci
npm run build
NODE_ENV=production PORT=3000 npm start
```

Put it behind a TLS-terminating proxy. In demo mode the `.data/` directory must be writable and persistent (bind-mount it) or orders vanish on restart.

## Pre-launch checklist

- [ ] Real products, prices, photography, fabrics, care instructions entered (admin or seed) and `sample` labels removed from the dictionaries.
- [ ] Delivery areas, fees, timings; returns and exchange terms; contact details and socials entered in Admin → Settings. Policy pages reviewed by counsel.
- [ ] Payment provider integrated (checkout currently creates test orders only); transactional email connected.
- [ ] `ADMIN_SESSION_SECRET` and `ADMIN_DEMO_PASSWORD` set; admin URL not linked publicly.
- [ ] `NEXT_PUBLIC_SITE_URL` set; `NEXT_PUBLIC_ALLOW_INDEXING=true`; submit `/sitemap.xml` to Search Console; verify hreflang.
- [ ] Run `npm run typecheck && npm run lint && npm test && npm run build && npm run test:e2e` on the release commit.
- [ ] Lighthouse mobile ≥ 90 on home, category, product (see docs/QA_REPORT.md for the measured baseline).

## Operations

- Logs: `lib/logger.ts` writes JSON lines to stdout (`level`, `event`, context). Pipe to the host's log drain.
- Backups: Supabase point-in-time recovery; in demo mode copy `.data/store.json`.
- Rotating the admin secret signs everyone out; rotating the service role key requires redeploy.
