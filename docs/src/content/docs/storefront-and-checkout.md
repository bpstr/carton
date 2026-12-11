---
title: Storefront and checkout
description: Rebrand the Astro storefront and understand customer checkout and manual payment behavior.
---

## Change the storefront

- Edit `storefront/src/store.config.ts` for name, locale, language, contact information, delivery window, and merchant identity.
- Edit `storefront/src/pages/index.astro` for the landing page and `storefront/src/styles/site.css` for the colour and typography tokens.
- Replace the photography under `storefront/public/images/` and set descriptive alternative text for meaningful images. Existing Medusa image URLs can also point to your public catalogue bucket.
- Replace demo policies in `storefront/src/lib/policies.ts`. If a store serves a new language, translate the navigation, validation, checkout, emails, and policy links together.

Preview a narrow screen and keyboard navigation. Leave form labels visible and test each error state for missing addresses, unavailable variants, and stale carts.

## Follow the checkout

A buyer adds a priced variant, then enters an email and delivery address. Medusa returns the eligible shipping options and recalculates the total. The buyer selects an offline payment option, accepts the terms, and submits the order. The storefront clears the cart and shows the order number when Medusa confirms completion.

Both options use Medusa’s system payment provider. The choice is saved as `order.metadata.carton_payment_method`. Cash on delivery is collected by your carrier. Bank transfer uses the order reference to match funds. Staff record payment capture in Admin when money arrives. See [order operations](/operations/) for the merchant workflow.

Demo mode shows sample policies and transfer references without publishing real bank instructions. For live mode, configure the reviewed merchant identity, session secret, payment details, and transactional email before testing the launch checklist.
