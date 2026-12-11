---
title: Catalogue, regions, and delivery
description: Configure products, priced variants, stock, tax, shipping, and sales-channel links in Medusa.
---

## Build the catalogue

For a fresh shop, edit `backend/src/scripts/catalog.ts` before seeding, or create products in Medusa Admin. Give each product a stable lowercase handle, title, description, images, and published status. Give every variant a distinct SKU, size option, price, and inventory level. Seed prices use major currency units, such as `3.20` EUR.

The example seed supplies three products with two sizes each, a warehouse, and the **Carton Online Store** sales channel. It also creates a publishable key named **Carton Storefront**. Re-running the seed in a disposable shop reuses existing resources and preserves existing variant quantities. Use Admin or a planned migration to change a live catalogue.

## Connect the Medusa settings

1. Create a region with the currency and countries you support. Give its exact name to the storefront as `MEDUSA_REGION_NAME`.
2. Connect products and the publishable key to the same sales channel. Link that channel to the stock location that holds the inventory.
3. Link the stock location to the **Manual** fulfillment provider and a shipping fulfillment set. Add service zones for eligible countries.
4. Attach the shipping profile to your products. In its service zone, add a store-enabled, flat-rate **Home delivery** shipping option and enter the price.
5. Enable the manual system payment provider for the region.

Test each supported country with a real-format sample address and a stock-bearing variant. If the storefront lists stock but checkout offers no shipping, check the zone’s country, the item’s profile, and the location’s channel assignment together.

## Present the catalogue

Use the [catalogue layout guide](/navigation-and-catalogue/#product-cards) to choose which details belong on cards. The [product page guide](/product-page/) covers how buyers compare options, price, stock and delivery before adding an item.

## Price and tax review

The demo uses EUR and one illustrative tax rate with tax-inclusive product pricing. Configure the registration, tax rules, price preferences, and shipping taxes for your own business. Review prices on the product page and the full checkout total using representative addresses before launch. [Medusa tax-inclusive pricing](https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing)
