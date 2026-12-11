---
title: Configure a store
description: Turn the Carton starter into your own webshop and give your coding agent a clear setup brief.
---

Copy this prompt into your coding agent after cloning Carton. Supply merchant account details and secrets through the appropriate local or provider environment settings.

> Turn Carton into a webshop for [brand and business]. Use [language, market and currency], [catalogue source and photography], [stock location and shipping countries], [delivery rates and timing], and [enabled offline payments]. Start with the repository’s Astro and Medusa skills. Update the brand, catalogue, tax and regional settings, merchant identity and policies. Configure the Render, Supabase and Netlify examples for [environment and domains]. Use the storefront design guides to review page hierarchy, component behavior, and mobile layouts. Keep demo data out of the live shop. Verify product → cart → address → home delivery → payment → order for each enabled payment option and show how the merchant records payment and fulfils the order. Call out any merchant decisions or launch checks still open.

## Change the template

1. **Brand and language.** Edit `storefront/src/store.config.ts`, the homepage copy in `storefront/src/pages/index.astro`, and the theme tokens in `storefront/src/styles/site.css`. Replace the images in `storefront/public/images/`. Translate the checkout and policies for the markets you serve.
2. **Catalogue.** Replace `backend/src/scripts/catalog.ts` before seeding an empty shop, or create and maintain the live catalogue in Medusa Admin. Prices use major currency units, for example `3.20` EUR. Use stable handles and unique SKUs. Confirm prices, variant inventory, images, product descriptions and publication on the storefront sales channel.
3. **Region and delivery.** Start with `backend/.env.example`. Set the seed country, currency, region name, shipping amount and storefront origin together. Set `MEDUSA_REGION_NAME` in the storefront to the same name. The included checkout supports one Medusa region per deployment and flat-rate shipping options offered by that region. Configure inventory and fulfillment zones for every enabled delivery country.
4. **Payments.** The storefront offers both offline methods. To offer only one, change the review form and the server-side method validation together. Set the bank account holder, IBAN and optional BIC on the storefront and in the mail subscriber configuration. Update the payment reference prefix in the confirmation page and email together if you change it.
5. **Customer information.** Review `storefront/src/lib/policies.ts` and the contact and seller details in `storefront/src/store.config.ts`. Check the storefront footer to verify the pages and contact links.
6. **Agent setup.** The repo includes project skills and the Astro docs MCP configuration. Codex loads the project configuration in a trusted workspace. Enable `medusa-docs` in `.codex/config.toml` and run `codex mcp login medusa-docs` if you want Medusa’s OAuth documentation server. Run `./scripts/install-medusa-skills.sh` for the official Medusa backend, Admin and storefront skills. [Astro AI tools](https://docs.astro.build/en/guides/build-with-ai/) · [Medusa AI toolkit](https://docs.medusajs.com/cloud/ai-toolkit) · [Medusa Docs MCP](https://docs.medusajs.com/cloud/ai-toolkit/docs-mcp)

## Before accepting live orders

Use the [storefront design guides](/storefront-and-checkout/) to review the customer journey. Work through the [go-live checklist](/go-live/) with the merchant before turning on live checkout.
