---
title: Deploy a free demo
description: Run the real Astro storefront and Medusa backend on free tiers with a disposable catalogue and checkout.
---

Use a single Render **Free** web service for Medusa, a **Free** Supabase project for PostgreSQL, and a Netlify **Free** project for Astro. Use only a demo database and invented contact details. Keep `STORE_MODE=demo` and leave transactional mail unset. Review the current limits before selecting plans. [Render Free services](https://render.com/docs/free) · [Supabase plans](https://supabase.com/pricing) · [Netlify credit-based plans](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)

## 1. Prepare the database and an Admin account

Create a Supabase project and copy its **Session pooler** connection string on port `5432`. Use a strong generated database password and require TLS. The session pooler supports IPv4 clients. [Supabase database connections](https://supabase.com/docs/guides/database/connecting-to-postgres)

In `backend/`, create a private `.env.production` file for the one-time setup. Keep it out of Git.

```dotenv
DATABASE_URL=postgresql://<user>:<password>@<session-pooler>:5432/postgres?sslmode=require
SEED_STOREFRONT_URL=https://store.your-domain.example
MEDUSA_DISABLE_TELEMETRY=1
```

With Node active, run the bootstrap from the backend directory.

```sh
npm ci
NODE_ENV=production node --env-file=.env.production node_modules/@medusajs/cli/cli.js build
cd .medusa/server
NODE_ENV=production node --env-file=../../.env.production ../../node_modules/@medusajs/cli/cli.js db:migrate
NODE_ENV=production node --env-file=../../.env.production ../../node_modules/@medusajs/cli/cli.js exec ./src/scripts/seed.js
NODE_ENV=production node --env-file=../../.env.production ../../node_modules/@medusajs/cli/cli.js user -e '<admin-email>' -p '<demo-admin-password>'
```

Save the output beginning with `MEDUSA_PUBLISHABLE_KEY=` for Netlify. Provision the database once from an authorized environment. Repeat migrations before deploying a schema change. Free Render services support a build and start command and have no pre-deploy command. [Render pre-deploy commands](https://render.com/docs/deploys#pre-deploy-command)

## 2. Create the Render web service

| Setting | Value |
| --- | --- |
| Source | Your GitHub repository and production branch |
| Instance | **Free** |
| Runtime | Node |
| Root directory | `backend` |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm run start:production` |
| Health check | `/health` |

Set `NODE_VERSION=24.19.0`, `NODE_ENV=production`, `MEDUSA_WORKER_MODE=shared`, `MEDUSA_DISABLE_TELEMETRY=1`, and the Supabase `DATABASE_URL`. Generate two distinct random values for `JWT_SECRET` and `COOKIE_SECRET` using `openssl rand -hex 32`. Put the storefront’s HTTPS origin in `STORE_CORS` and the backend’s HTTPS origin in `ADMIN_CORS` and `AUTH_CORS`. The demo uses Medusa’s single-instance defaults for caching, events, and locking. Leave `REDIS_URL` unset for this setup.

Start with manual deployments so you can apply database migrations before publishing a schema change. Confirm the Render URL returns a healthy response at `/health` and presents Admin at `/app`.

## 3. Connect the Netlify storefront

Import the same GitHub repository into a Netlify Free project. The root `netlify.toml` builds the `storefront/` directory using the Astro Netlify adapter. Set `MEDUSA_URL` to the Render HTTPS origin, `MEDUSA_PUBLISHABLE_KEY` to the seed key, `MEDUSA_REGION_NAME=Germany`, and `STORE_MODE=demo`. Make these variables available to Functions.

Deploy on the Netlify hostname, then add your storefront subdomain through [the domain guide](/domains/). Verify the catalogue and place a sample order. Visit `/app` on Render to see the order metadata. Choose different test products or quantities for the two payment methods.

## Free-tier behavior

Render can spin down an idle service. A first visit may start it while the catalogue is loading. Try the shop again once the backend has started. Supabase Free projects can pause after inactivity. Resume the project from Supabase if necessary. Netlify requests and builds consume credits. Treat all three as demonstration environments and use [the production setup](/deployment/) for an ongoing business. [Render limits](https://render.com/docs/free) · [Supabase project pausing](https://supabase.com/docs/guides/platform/free-project-pausing)
