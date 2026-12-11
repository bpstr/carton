---
title: Storefront component standards
description: Use consistent storefront controls, accessible layouts, and measurable performance checks across the shopping journey.
---

## Reusable controls and feedback

- **Primary action.** Use a button for submitting a change and a link for navigation. Use specific labels such as **Add to cart** or **Continue to delivery**, and use the merchant’s approved wording on the final purchase button. Group secondary actions nearby with lower visual emphasis.
- **Form field.** Use a persistent label, field-specific help when needed, and a clear required or optional state. Use native inputs, fieldsets for related choices, and appropriate autocomplete for email and addresses.
- **Feedback and empty state.** Explain what happened and what the shopper can do next. Associate errors with the affected controls. Announce meaningful dynamic cart or form updates to assistive technology when focus stays in place.
- **Price and order summary.** Use a consistent currency, price basis, and tax presentation. Keep the summary readable and the total easy to compare with the primary action. Give fees and discounts their own labels.
- **Steps, cards, and media.** Keep the reading and tab order aligned with the visual order. Use stable image dimensions and descriptive alternatives for images that convey information. Give the current checkout step a visible and programmatic indication.

In Carton, shared components are under `storefront/src/components/`. Review `Feedback.astro`, `Totals.astro`, `CheckoutSteps.astro`, `CheckoutSummary.astro`, and `ProductCard.astro` together before changing a repeated pattern. [W3C forms tutorial](https://www.w3.org/WAI/tutorials/forms/) · [W3C status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

## Responsive and keyboard checks

- Use content-driven breakpoints. Check at 320 CSS pixels and zoom the desktop browser to confirm single-column reading without horizontal page scrolling. Keep prices and variant labels readable when translated or when the product has a long name.
- Tab through navigation, filters, product choices, cart updates, checkout, and dialog controls. Keep the tab indicator visible with sticky headers, menus, or checkout buttons. Verify sensible focus placement after a dialog closes or a form returns errors.
- Check normal text contrast against its actual background. For WCAG 2.2 AA, normal text generally needs a ratio of at least 4.5:1. Pointer targets generally need a minimum size of 24 by 24 CSS pixels or qualifying space around them, subject to the criteria’s exceptions. Give frequently used touch controls more room when the layout allows.
- Test the native form experience with JavaScript disabled where feasible, and sample the route with a screen reader. A short review can start with one product, one cart update, and one complete address-to-order flow.

[W3C reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow) · [WCAG contrast minimum](https://www.w3.org/TR/WCAG22/#contrast-minimum) · [WCAG focus visibility](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) · [WCAG target size](https://www.w3.org/TR/WCAG22/#target-size-minimum)

## Performance and findability

- Keep the main product or hero image sized to its rendered use. Load it promptly when it is the Largest Contentful Paint candidate, and defer images below the initial viewport. Reserve image and summary space to reduce layout shifts. Use Astro’s image tooling where it fits your asset source and keep checkout interactions small. [Astro’s images guide](https://docs.astro.build/en/guides/images/) · [web.dev’s LCP guide](https://web.dev/articles/optimize-lcp)
- Check home, listings, and product pages on a slower mobile connection. A useful production target is the “good” Core Web Vitals range at the 75th percentile of real visits: LCP at or under 2.5 seconds, INP at or under 200 milliseconds, and CLS at or under 0.1. Use lab tests to diagnose issues before real traffic is available. [Web Vitals thresholds](https://web.dev/articles/vitals)
- Link live catalogue and product pages through ordinary anchors, use descriptive page titles, and keep category and product URLs stable. Verify that real product markup and visible content agree. Keep the demo, cart, checkout, and private order pages out of public search results. [Google Search Central’s ecommerce site structure guide](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure) · [Google Search Central’s indexing controls](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
