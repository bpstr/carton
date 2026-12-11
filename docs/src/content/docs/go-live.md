---
title: Go-live checklist
description: Verify the merchant setup, terms, payment handling, and storefront before accepting real orders.
---

## Merchant and catalogue

- Verify the legal business name, registered address, tax identity, support email, and delivery markets.
- Confirm product descriptions, image usage, real stock counts, gross or net price display, and taxes for representative destinations.
- Check product choice, cart editing, and checkout error recovery by keyboard and on mobile. Use the [component checks](/component-standards/#responsive-and-keyboard-checks) and [order-flow scenarios](/cart-and-order-flow/#confirmation-and-post-order-information) on a disposable shop.

## Terms and customer information

Replace the demo policies and review seller disclosures, order-button wording, withdrawal, returns, privacy, accessibility, and any durable confirmation requirements for your market. Assess whether your jurisdiction requires an online withdrawal function. [EU distance selling requirements](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/ecommerce-distance-selling/) · [German checkout requirements](https://www.gesetze-im-internet.de/bgb/__312j.html) · [EU withdrawal function](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32023L2673)

## Payment, delivery, and data

- Confirm the bank details and transfer reference with the merchant. Verify carrier support for COD and agree who records when cash is received.
- Send an end-to-end staging order for both methods. Check the exact amount, order records, carrier steps, and the confirmation email.
- Set backend JWT and cookie secrets, configure database backups, and keep a separate staging database and publishable key.
- Set `legalReviewed: true`, `STORE_MODE=live`, and the production `STOREFRONT_SESSION_SECRET` after review. The live checkout gate also checks the merchant name and address, support email, store API key, and bank details.
