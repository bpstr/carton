---
title: How the starter fits together
description: Understand the boundaries between Astro, Medusa, the database, and the hosting providers.
---

## The request path

1. The buyer visits the Astro storefront. Astro renders product, cart, and checkout pages on the server.
2. Astro calls the Medusa Store API using a publishable key linked to a sales channel. Browser forms post back to Astro and work without client-side JavaScript.
3. Medusa calculates totals and availability from the catalogue, region, inventory, and delivery setup in PostgreSQL.
4. Checkout creates a Medusa order. Admin is where the merchant checks payment and fulfils the parcel.

Astro keeps the cart identifier in an HTTP-only cookie and uses a separate signed cookie for the recent order summary. Cart and checkout responses use private, no-store caching. The Medusa publishable key is price and catalogue access for its sales channel. Admin credentials belong on the backend.

## Repository map

- `storefront/` contains the Astro routes, styles, brand settings, and checkout forms. Its root references the Medusa URL, key, and region by environment.
- `backend/` contains the Medusa configuration, seed catalogue, Admin order widget, and optional order email subscriber.
- `docs/` contains this separate static Astro and Starlight site. Run `npm ci` and `npm run dev` there to edit and preview the docs.
- `compose.yaml` runs local PostgreSQL and Redis. Render and Netlify examples use the lockfile in each app directory.
- `.github/workflows/validate.yml` builds and verifies the apps with disposable data. `.github/workflows/deploy-docs.yml` publishes this guide when Pages is configured.

## Choose a deployment

[The public demo](/deploy-demo/) prioritizes free hosting and accepts synthetic guest orders. [The production setup](/deployment/) adds a production plan, Redis, durable assets, separate staging, controlled migrations, and merchant launch checks. Keep each environment’s database, publishable key, and domains together.
