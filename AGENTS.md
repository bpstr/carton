# Carton

Carton is a template for an Astro storefront backed by Medusa. Start with [README.md](README.md) and [docs/src/content/docs/configure-a-store.md](docs/src/content/docs/configure-a-store.md).

- Use the Astro and Medusa project skills in `.agents/skills/` for framework-specific changes. Run `scripts/install-medusa-skills.sh` to install the additional official Medusa skills.
- Keep the two package locks independent so Render and Netlify can build their app directories. Use the Node version in `.nvmrc`.
- Treat `backend/src/scripts/catalog.ts` as seed data. Keep product prices in Medusa, links between the sales channel, stock location, shipping option, region, and public key intact, and storefront prices based on Medusa’s responses.
- Keep the cart and checkout server-side. The two offline payment choices use the system provider and record `carton_payment_method` on the order. The storefront must use Medusa’s total and order ID.
- Seed and run guest order tests only against a disposable store. Keep real customer, payment and infrastructure data out of tracked files and test fixtures.
- Check affected behavior with the commands in [docs/src/content/docs/operations.md](docs/src/content/docs/operations.md). Adjust the legal templates, mail and launch checks for the merchant before turning on live checkout.
