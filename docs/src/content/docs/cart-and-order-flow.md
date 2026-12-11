---
title: Cart, checkout, and confirmation
description: Design the order of the cart, guest checkout, delivery options, payment review, and post-order confirmation.
---

## Cart

Start with the item list. Each line should show a product link, the selected option, its price basis, quantity, line total, and an accessible **Remove** action. Follow with the order summary and a prominent **Proceed to checkout** link. On wide screens the summary can sit beside the list. On mobile put the summary after the items and before the checkout action.

- Update the total and inventory feedback after changing a quantity. Give the control an accessible name that identifies the item. Explain a rejected quantity and keep the line available to edit.
- Present item subtotal, applied discounts, delivery, applicable tax treatment, and the payable total with distinct labels. When the delivery amount depends on buyer details, say “At checkout” or show a labelled estimate.
- Give an empty cart a direct path back to the catalogue. When a product becomes unavailable, explain the issue next to the affected item and offer a way to remove it or edit the quantity.

Carton uses `cart.astro`, `Totals.astro`, and the cart actions under `storefront/src/pages/actions/`. Keep the amount derived from Medusa when changing the display. [Baymard’s checkout flow research](https://baymard.com/blog/checkout-flow-ux-optimization)

## Guest checkout and delivery

1. **Contact and address.** Make guest checkout easy to start. Ask for the details needed to deliver and support this order. Use persistent labels, explicit optional fields, and relevant browser autocomplete. Offer a separate billing address when the merchant needs it. Place a form-level error summary near the start of the form and identify each affected field.
2. **Delivery choice.** Show the destination with an edit link. Present service name, cost, and delivery window together for each method. Explain any cutoff, surcharge, or restriction that changes the estimate.
3. **Payment and review.** Present the available methods and what each asks of the buyer. Let them review and edit their address, delivery, item quantities, and method before the final action. Show the final charge and links to the applicable terms near the order button.
4. **Confirmation.** Show the actual Medusa order result and explain what happens next.

Keep the step indicator, heading, editable form, and summary in a consistent order. A sticky summary or button on mobile should leave the focused control and the total visible. Give the browser Back button, progress links, and edit actions the same predictable behavior. Keep the customer’s valid entries when they return from a validation error. [Baymard’s guest checkout research](https://baymard.com/research-articles/make-guest-checkout-prominent) · [GOV.UK’s check-answers pattern](https://design-system.service.gov.uk/patterns/check-answers/) · [GOV.UK’s error summary component](https://design-system.service.gov.uk/components/error-summary/)

## Payment, order submission, and recovery

For **cash on delivery**, explain when the buyer pays and any carrier rules. For **bank transfer**, tell the buyer when they will see the bank instructions and when dispatch begins. Use an order button that clearly communicates the action and meets the requirements for the market. Review those requirements in [the go-live checklist](/go-live/).

Use the current Medusa total, inventory, delivery method, and region payment provider when placing the order. Revalidate changes that happen between review and submission. If the total changes, return the buyer to an updated review for approval. During a slow submission, keep the page understandable and make retries safe. If the outcome is uncertain, check the cart or order state before allowing another purchase attempt.

Carton’s step pages are under `storefront/src/pages/checkout/`. The server action compares the reviewed total to the current cart total and distinguishes a completed order from a cart that still needs attention. Both offline options use the manual provider and store the selected method on the order. [Medusa’s payment setup](https://docs.medusajs.com/resources/storefront-development/checkout/payment) · [Medusa’s cart completion guide](https://docs.medusajs.com/resources/storefront-development/checkout/complete-cart)

## Confirmation and post-order information

Start with an order-placed heading and order number. Follow with the amount, payment method and required next action, delivery or dispatch expectations, and a way to get help. For bank transfer, group the account name, IBAN, amount and matching reference together in live mode. For cash on delivery, tell the customer what to prepare when the parcel arrives.

Separate order placement from payment and shipment status. Give the buyer a durable order confirmation through the configured transactional email path. Keep the order number easy to copy, expose only the details needed by that customer, and respect the browser session boundary. The Medusa Admin order and receipt email provide context after the storefront’s recent confirmation cookie expires. [GOV.UK’s confirmation page pattern](https://design-system.service.gov.uk/patterns/confirmation-pages/) · [Carton order operations](/operations/)

Run the full flow for both payment methods on a disposable shop. Check address corrections, unavailable delivery, a changed cart price, a rejected quantity, one repeated submission, and a lost confirmation page. Compare the receipt with the Medusa order number, amount, and payment method.
