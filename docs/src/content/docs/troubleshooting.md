---
title: Troubleshooting
description: Diagnose a missing catalogue, local port conflicts, checkout errors, and deployment problems.
---

## Local setup stops early

Run `node -v`, `docker compose version`, and `docker info`. Start Docker if the daemon is unavailable. The quick start reserves loopback ports `54329` for PostgreSQL and `56379` for Redis.

When a development port is occupied, choose another explicitly and update the matching origins before seeding. `MEDUSA_URL` points to the Medusa API. `STORE_CORS` and `SEED_STOREFRONT_URL` point to Astro. Check the actual addresses printed by both servers.

## Catalogue is empty or unavailable

1. Check Medusa’s `/health`.
2. Run `npm --prefix backend run store:key`. Compare the displayed publishable key with the storefront’s environment.
3. Check `MEDUSA_REGION_NAME` against the region’s exact name in Admin.
4. Check that products are published, their variants are priced in the region currency, and the products and key share the same sales channel.
5. On a free deploy, check whether Render is starting or Supabase is paused. Use the actual storefront URL when testing product images.

## Checkout offers no delivery

Verify the address is in a service zone that has an enabled shipping option. Check the product’s shipping profile and the warehouse links. Make sure that warehouse stocks the variant and is attached to the storefront’s sales channel. Complete checkout once for every delivery country you intend to support.

## An order exists but the buyer cannot see confirmation

Open Admin and locate the order by its number or test buyer email. Confirm its payment method before retrying any manual process. The confirmation cookie lasts one hour in the browser that placed the order. The order and its payment record remain in Medusa.

## Deploy fails after a schema change

Check the migration output against the expected database. On the paid Render setup, use the pre-deploy step. On the free demo, migrate from a trusted environment before redeploying. Check `/health`, then confirm the connected storefront can retrieve products and start a cart.
