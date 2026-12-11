---
title: Product page and buying controls
description: Arrange product information, photos, variant selection, price, and delivery so buyers can choose and add the right item.
---

## Arrange the page

1. **Return path and product identity.** Show a breadcrumb or catalogue link, product name, and a short description of what the item is for.
2. **Product media and buying section.** Put the main image beside the buying section on wide screens. On a narrow screen, arrange the name, main image, price, and option controls in a short reading sequence. Give buyers access to the controls without paging through a long gallery.
3. **Purchase decision.** Show price and currency, variants, stock or lead time, quantity, and the primary **Add to cart** button in one group. Put a short delivery estimate or shipping-cost explanation and a returns link close to that group.
4. **Details and comparison.** Follow the buying section with dimensions, materials, what is included, usage details, and any relevant compatibility or storage notes. Give related products a lower position so they are available after the buyer has considered the current item.

For a packaging item, show internal dimensions if the buyer needs to know what fits, specify the unit, and distinguish between a single item and a pack. Use a photo that shows scale or how the carton is assembled when those details influence the choice. [Baymard’s product page research](https://baymard.com/research-articles/current-state-ecommerce-product-page-ux)

## Variant picker, price, and availability

- Use visible, named options for a short set of sizes or materials. Native radio buttons or a select with descriptive option labels work with keyboard, touch, and assistive technology. Include the dimensions or pack count in the option text.
- Tie the active price, stock state, and any variant-specific image to the same selection. For example, selecting a *250 × 180 × 65 mm* mailer should show that variant’s price and add that exact item to the cart. Show unavailable options with an understandable state and a way to choose a viable alternative.
- Label the unit and currency. Show a “From” price while the amount represents the lowest-priced option. Once a variant is selected, show its actual selling price and any per-pack or per-unit basis that matters.
- Use Medusa’s calculated region price and validate the variant and requested quantity when adding the item. On success, make the chosen item, quantity, and next actions apparent. On a stock or price change, explain what changed and keep the original product and viable options accessible.

Carton’s `storefront/src/pages/products/[handle].astro` renders Medusa-priced sizes in a native select. The product form and cart action give you a starting point for richer variant selection, pricing, and stock feedback. [W3C forms guidance](https://www.w3.org/WAI/tutorials/forms/) · [Medusa product variant prices](https://docs.medusajs.com/resources/storefront-development/products/price)

## Show delivery costs early

If you can compute a representative shipping cost, label it as an estimate and show the destination or assumptions on the product page. If the quote needs an address or depends on the cart, say when the exact amount will appear and link to delivery areas, typical timing, and any threshold you actually support. Repeat the confirmed charge in checkout. [Baymard’s research on showing shipping estimates](https://baymard.com/research-articles/show-shipping-costs-on-product-pages)

## Product images and search listings

- Give informative images a short description and reserve their space using width and height. Show additional angles or variants with keyboard-operable controls and names such as “Open carton, interior.” [Astro’s image guide](https://docs.astro.build/en/guides/images/) · [W3C image alternatives](https://www.w3.org/WAI/tutorials/images/)
- For an indexable live store, publish product structured data that matches the visible name, variant, price, currency, and availability. Use product variant markup where the catalogue warrants it. Validate the output and check a representative variant URL when variants have their own links. [Google’s merchant listing guide](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) · [Google’s product variant guide](https://developers.google.com/search/docs/appearance/structured-data/product-variants)

Verify on desktop and a real mobile device. Choose two different variants, compare their amounts, add each, and confirm the cart and Medusa order show the chosen size, quantity, and price. Try the out-of-stock case and the case where the catalogue loads without an image.
