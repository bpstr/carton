---
title: Navigation, home, and catalogue
description: Order the storefront navigation, homepage, search results, product lists, and support pages around how shoppers find products.
---

## Site header

1. **Brand and home link.** Give the logo a clear accessible name. Keep the header consistent across storefront pages.
2. **Shopping paths.** Use customer terms such as *Mailers* or *Shipping boxes* for categories. Keep direct access to the full catalogue. Make search easy to reach when buyers often arrive with a product name, size, or SKU.
3. **Cart and support.** Pair the cart icon with an accessible text label. Keep delivery, returns, and contact reachable from storefront pages and checkout. Use an announcement bar when it conveys a current detail that helps customers decide, such as a delivery restriction.

Carton’s shared header and footer live in `storefront/src/layouts/Base.astro`. On narrow screens, open the navigation with the keyboard and check that search, product categories, and the cart remain easy to reach. Use visible focus styles and return focus to the menu button when a navigation drawer closes. [Baymard’s homepage and navigation research](https://baymard.com/research-articles/ecommerce-navigation-best-practice) · [W3C focus order and visibility](https://www.w3.org/TR/WCAG22/#focus-order)

## Homepage

Put the shop’s range and main shopping link first. Follow with representative products or categories, then the service details that help customers decide whether to browse, such as delivery area and payment methods. Finish with business information and support links. Match the imagery to the breadth of the range. Carton’s homepage uses a short brand introduction, an image of the packaging, a link to the catalogue, and a product collection.

Let long headlines wrap on mobile. Check that the first screen still gives a visitor enough information to choose the next action. When your catalogue grows, give the main categories more space so the hero image leaves room to browse. [Baymard’s homepage and category navigation research](https://baymard.com/research/homepage-and-category-usability)

## Category pages and search

Put the **page title or search query** first, followed by any useful category introduction, the controls for narrowing and sorting results, the product cards, and pagination. Keep the search query available to edit after submission. On mobile, give filter controls a visible label and show which filters are active when the filter panel closes.

- Use facets that match purchase decisions, such as internal dimensions, material, and pack size. Give buyers a way to remove one filter or clear all filters. A small catalogue with three products may need only search and a simple list.
- Preserve the query, applied filters, and page position when a visitor returns from a product page. Represent browse pages with stable URLs and crawlable pagination links when you paginate.
- Give an empty search a useful next step. Show the search term and offer an edit, filter reset, or a link to the nearest category. Use a distinct message and retry action when the catalogue service is unavailable.

Carton uses a server-rendered search form and page links in `storefront/src/pages/products/index.astro`. Use a filter panel when demand from your larger catalogue warrants it. [Baymard’s list and filtering research](https://baymard.com/research/ecommerce-product-lists) · [Google Search Central’s ecommerce pagination guide](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)

## Product cards

Use the same reading order in every card.

1. Product image or a stable placeholder with the same dimensions.
2. Product name and direct link to the product page.
3. Current price or a clearly labelled starting price for a range of variants.
4. The one or two facts buyers use to compare items, such as internal dimensions, pack quantity, or available sizes. Give sale, stock, and pack-price indicators a text label when they affect the choice.

Apply one image ratio and price format across cards. Give a card one understandable product link and keep any separate quantity or save controls outside that link. Carton’s shared component is `storefront/src/components/ProductCard.astro`. Compare a long title, a missing image, and products with different variant prices at mobile and desktop widths. [Baymard’s research on product-list information](https://baymard.com/research-articles/product-listing-information)

## Footer, help, and policy pages

Group order help separately from business information in the footer. Give delivery, returns, and payment pages a clear heading, an at-a-glance answer, the detailed conditions and timelines, and the next step for a question or return. Put the support address and any identifiers a customer needs, such as an order number, near the contact action.

Link short delivery and return summaries from the product page and checkout to the full policies. Keep advertised fees, timings, and supported destinations consistent with Medusa’s settings. Carton’s policy routes share `storefront/src/pages/[information].astro` and the copy in `storefront/src/lib/policies.ts`. Review the [go-live checklist](/go-live/) for market-specific disclosures.
