# LA EDEL — Deployment

## Environments

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical origin, no trailing slash (`https://laedel.qa`). Used for canonical/hreflang, sitemap, JSON-LD. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | yes | Keep `false` until content is approved; `true` enables indexing, product JSON-LD and sitemap exposure. |
| `ADMIN_SESSION_SECRET` | yes (prod) | Long random string signing the admin cookie. Rotate to invalidate every session. |
| `ADMIN_DEMO_PASSWORD` | yes (prod, demo auth) | Admin password while Supabase Auth is not used. Minimum 12 characters. |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | for Supabase mode | Without them the site runs in demo mode. The service role key is server-only; never expose it with `NEXT_PUBLIC_`. |
| `ADMIN_HOST` | recommended (prod) | The dashboard's own host, e.g. `admin.laedel.qa`. With it set, the dashboard answers only on that host at clean paths (`/orders`) and `/admin` on the shop's domain returns 404. Leave unset locally and for previews. |
| `RESEND_API_KEY` | for email | Server-only. Sender, reply-to and recipients are set in Admin → Settings → Notifications; the sender's domain must be verified in Resend. Without the key every email is logged as skipped. |
| `ADMIN_EMAIL` | seed only | The Supabase Auth user that `npm run db:seed` makes the first owner. |
| `NEXT_PUBLIC_IMAGE_HOSTS` | optional | Comma-separated extra image hosts for `next/image`. The Supabase host is allowed automatically. |
| `PAYMENT_PROVIDER`, `PAYMENT_PUBLIC_KEY`, `PAYMENT_SECRET_KEY` | later | Reserved; payments are not implemented. Orders stay flagged as test. |

## Vercel (recommended)

1. Import the repository; framework preset Next.js; Node 20+.
2. Set the variables above for Production and Preview. Demo mode on serverless keeps runtime writes in memory per instance, so use Supabase for anything shared.
3. Deploy. `npm run build` first runs `prebuild`, which generates the responsive image variants into `public/assets/_opt/` (git-ignored, about 11 MB for the sample catalogue); no extra step. Self-hosted builds need `sharp` (installed with Next).
4. Point the domain, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Supabase

1. Create a project; apply `supabase/migrations/0001` to `0010` in order (`supabase link` then `supabase db push`, or the SQL editor). 0009 adds the owner and staff roles; 0010 the order pipeline, inventory ledger, discounts, audit and notification logs and rate limits.
2. The `products` storage bucket (public) is created by 0002; uploads from the admin go there.
3. Create the first administrator in Authentication → Users, then seed: `NEXT_PUBLIC_SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… ADMIN_EMAIL=owner@… npm run db:seed` (safe to re-run; stock is kept).
4. Verify RLS: anonymous clients must not read orders, enquiries, subscribers, discounts or the logs (`0002_rls.sql`, `0010`).
5. Set `RESEND_API_KEY`, then the sender and recipients in Admin → Settings → Notifications.

## The dashboard on its own subdomain

The storefront and the dashboard are one Next.js application; the subdomain is a routing rule in `src/middleware.ts` (`src/lib/admin-host.ts`), not a second deployment.

1. In Vercel → Settings → Domains, add `admin.<your-domain>` to the same project. Vercel shows the DNS record to add at the registrar: a CNAME for `admin` pointing at `cname.vercel-dns.com` (or the value shown).
2. Set `ADMIN_HOST=admin.<your-domain>` for Production only (not Preview) and redeploy.
3. Open `https://admin.<your-domain>`: the sign-in page. Dashboard pages are `https://admin.<your-domain>/orders`, `/products`, `/inventory`, and so on; old `/admin/...` links on that host redirect to the clean path. `https://<your-domain>/admin` answers 404, and the admin host serves a robots file that disallows everything.
4. Emails and team invitations link to the admin host automatically.

The session cookie is scoped to the admin host, so a signed-in administrator carries nothing to the shop's domain. Next steps for a hardened dashboard: two-factor sign-in through Supabase Auth, and, if the team works from fixed offices, an allow-list of IP addresses in the same middleware.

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
- [ ] Payment provider integrated (checkout currently creates test orders only; cash on delivery works) and Resend connected with a verified domain.
- [ ] Team invited with the right roles (Admin → Team); the demo password removed from production.
- [ ] `ADMIN_SESSION_SECRET` and `ADMIN_DEMO_PASSWORD` set; admin URL not linked publicly.
- [ ] `NEXT_PUBLIC_SITE_URL` set; `NEXT_PUBLIC_ALLOW_INDEXING=true`; submit `/sitemap.xml` to Search Console; verify hreflang.
- [ ] Run `npm run typecheck && npm run lint && npm test && npm run build && npm run test:e2e` on the release commit.
- [ ] Lighthouse mobile ≥ 90 on home, category, product (see docs/QA_REPORT.md for the measured baseline).

## Operations

- Logs: `lib/logger.ts` writes JSON lines to stdout (`level`, `event`, context). Pipe to the host's log drain.
- Backups: Supabase point-in-time recovery; in demo mode copy `.data/store.json`.
- Rotating the admin secret signs everyone out; rotating the service role key requires redeploy.
