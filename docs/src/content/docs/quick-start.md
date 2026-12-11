---
title: Quick start
description: Run the Astro storefront, Medusa API and Admin, PostgreSQL, and Redis on your computer.
---

## What you need

- Git and a terminal.
- Node.js **24.19.0**, pinned in the repository’s `.nvmrc`.
- A running Docker Engine with Docker Compose v2.

The starter creates an English-language, Germany and EUR demonstration shop. Use invented contact and address values in its checkout.

## Create and run the shop

Use [Carton’s GitHub template](https://github.com/bpstr/carton/generate) to create a repository. To explore the example as-is, clone Carton directly.

```sh
git clone https://github.com/bpstr/carton.git
cd carton
nvm install
nvm use
./scripts/setup-local.sh
```

The script starts PostgreSQL and Redis on loopback, installs each app from its lockfile, migrates the local database, seeds the catalogue, and fills the storefront’s publishable API key. Existing environment settings and the database volume are kept between runs.

Start Medusa and Astro in two terminals from the repo root.

```sh
npm --prefix backend run dev
```

```sh
npm --prefix storefront run dev
```

| Address | What runs there |
| --- | --- |
| [localhost:4321](http://localhost:4321) | Astro storefront |
| [localhost:9000/app](http://localhost:9000/app) | Medusa Admin |
| [localhost:9000/health](http://localhost:9000/health) | Backend health endpoint |

Create an admin account from the backend directory.

```sh
cd backend
npm exec -- medusa user -e '<admin-email>' -p '<local-password>'
```

Use a dedicated local password. Sign into Admin and check **Products** for the three example products and **Settings** for the region, stock location, and storefront sales channel.

## Place a sample order

1. Open a product and choose a size. Add it to the cart and change the quantity.
2. Enter a sample email, name, and a German delivery address. Choose **Home delivery**.
3. Choose cash on delivery or bank transfer. Review the total, accept the demo terms, and place the order.
4. Save the confirmation number. In Admin, open that order and check the amount, line items, delivery method, and the **Offline payment** sidebar.
5. For bank transfer, look for the matching `CARTON-<order number>` reference on both screens. Demo confirmation leaves out bank details and requires no payment.

If you started the apps on different ports or the catalogue fails to load, see [Troubleshooting](/troubleshooting/). When you’re ready to replace the demo theme or catalogue, [configure a store](/configure-a-store/).
