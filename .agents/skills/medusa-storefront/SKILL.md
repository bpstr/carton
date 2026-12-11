---
name: medusa-storefront
description: Configure or change Medusa catalogue, regions, stock, delivery, offline payments, orders, Admin, or database workflows in Carton.
---

# Medusa in Carton

- Check `backend/package.json` for the installed Medusa version. Use the [Medusa development docs](https://docs.medusajs.com/learn), [Store API reference](https://docs.medusajs.com/api/store) and [checkout guides](https://docs.medusajs.com/resources/storefront-development/checkout) for that version.
- Read `backend/src/scripts/seed.ts` before changing the demo's relationships. Link the region, stock location, shipping zone, sales channel and publishable API key. Keep each seeded variant priced and stocked.
- Use Medusa workflows for durable commerce changes. Use Medusa-calculated prices and totals in the storefront. Keep Admin credentials and keys out of storefront requests.
- Both payment choices use the built-in manual provider. Preserve `order.metadata.carton_payment_method` and confirm or capture funds manually in Admin when received.
- Install Medusa's official development, storefront and Admin skills from the repository root with `scripts/install-medusa-skills.sh`. Follow their focused references for new Medusa functionality. Use the project workflow and environment names documented here.
- Use a disposable database for seed, migration and checkout verification. Read [merchant operations](../../../docs/src/content/docs/operations.md) before changing order state.
