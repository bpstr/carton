---
title: Order operations and verification
description: Reconcile offline payments, fulfil orders, and verify changes.
---

## Manual payments and fulfillment

A completed cart becomes an order with an authorized manual payment. The payment choice is saved as `carton_payment_method` in order metadata and appears in the Admin order sidebar, the confirmation page and optional email. A browser confirmation means the order was placed. Record and capture payment in Admin when money is received.

- **Cash on delivery**. Fulfill the order, create the shipment with the carrier and arrange COD collection. Capture the payment after collection is confirmed or reconciled.
- **Bank transfer**. Use the confirmation reference `CARTON-<order number>` to reconcile the transfer. Wait for funds to clear, capture the payment in Admin, then fulfill and ship the order.
- **Exceptions**. Confirm whether money has actually moved before cancelling, recording a refund or sending replacement goods. Process any off-platform refund with the relevant payment method and reconcile its record in Admin.
- **Email**. The optional Medusa `order.placed` subscriber sends a plain-text receipt via Resend, using the order ID as the idempotency key. Set `RESEND_API_KEY`, `ORDER_EMAIL_FROM` and optionally `ORDER_EMAIL_REPLY_TO`. For bank transfer, give the backend the same `BANK_*` details as the storefront. Add the merchant’s final durable confirmation text where required using `ORDER_EMAIL_POLICY_TEXT`. Use a verified sending domain and review Resend delivery status and Medusa worker logs. Demo and CI leave the mail credentials unset. [Resend email API](https://resend.com/docs/api-reference/emails/send-email)

## Verification

Run the following from the root after setting up the demo.

```sh
(cd backend && npm exec -- tsc --noEmit)
npm --prefix backend run build
npm --prefix storefront run check
npm --prefix storefront run build
```

For the browser checks, start both servers with a disposable stock and order database, then run:

```sh
cd storefront
npx playwright install chromium
npm run test:e2e
```

Set `CARTON_TEST_URL` or `CARTON_TEST_MEDUSA_URL` to use other local ports. Set `CARTON_CHROME_PATH` to use an installed Chromium-compatible browser. To verify the orders through the admin API, create `admin@carton.example` on the **test** backend and supply its password as `CARTON_TEST_ADMIN_PASSWORD`. CI does this and checks each order’s saved payment method, quantity and shipping method. Browser tests also cover search, quantity editing, removal, empty checkout recovery, mobile layout and information routes.

Check the Netlify build separately with `DEPLOY_TARGET=netlify npm --prefix storefront run build`. To validate the Blueprint without syncing resources, run `render blueprints validate render.yaml`. `docker compose config --quiet` checks the local Compose plan.
