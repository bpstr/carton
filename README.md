# Carton

Carton is a starter for an Astro storefront, a Medusa backend and Admin, and a PostgreSQL catalog. The demo sells kraft mailers, shipping boxes and corrugated pads. It ships with guest checkout, flat-rate home delivery, cash on delivery and bank transfer.

[Read the guide](https://carton.build) · [Preview the demo storefront](https://carton.build/#demo-storefront-preview)

## Run the demo

Install the Node version in `.nvmrc` and start Docker with Compose.

```sh
nvm use
./scripts/setup-local.sh
```

Open two terminals in the repo.

```sh
npm --prefix backend run dev
npm --prefix storefront run dev
```

- Storefront at [localhost:4321](http://localhost:4321).
- Medusa API at [localhost:9000/health](http://localhost:9000/health).
- Medusa Admin at [localhost:9000/app](http://localhost:9000/app). Create a local admin account from the backend directory.

```sh
cd backend
npm exec -- medusa user -e '<admin-email>' -p '<local-password>'
```

The example is an English-language, Germany and EUR demo with illustrative tax and shipping settings. Use sample buyer details. Both checkout choices place a real order in your **local Medusa database**. Demo bank transfer shows a total and reference without collecting funds.

## Start a new webshop

Clone the template, then give your agent the prompt in [Configure a store](docs/src/content/docs/configure-a-store.md), with your brand, country, currency, products, delivery and payment requirements. That guide maps the changes to the correct app and explains how to replace demo policies and confirm launch readiness.

- [Deployment on Render, Netlify and Supabase](docs/src/content/docs/deployment.md)
- [Order operations and verification](docs/src/content/docs/operations.md)
- [Astro skill](.agents/skills/astro-storefront/SKILL.md) and [Medusa skill](.agents/skills/medusa-storefront/SKILL.md)

The storefront’s layout takes inspiration from the [Astro Medusa Storefront listing](https://astro.build/themes/details/astro-medusa-storefront/) and its warm palette from the supplied [corrugated-cardboard photograph](https://www.ubeeco.com.au/wp-content/uploads/2019/07/Products_cardboard_cartons_pallet_pads_s_0-1-uai-1200x900.jpg). The template uses original generated photography in `storefront/public/images/`.

## Layout

- `backend/` owns products, inventory, pricing, regions, delivery, payments and orders.
- `docs/` contains the Astro and Starlight guide served at [carton.build](https://carton.build).
- `storefront/` owns product pages, the cart, guest checkout, order confirmation and shop information.
- `compose.yaml` runs local PostgreSQL and Redis. `render.yaml` and `netlify.toml` are configurable hosting examples.
- `.github/workflows/validate.yml` builds both apps and checks both checkout choices on a disposable shop.
