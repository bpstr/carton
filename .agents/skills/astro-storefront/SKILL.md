---
name: astro-storefront
description: Configure and maintain the Carton Astro storefront, routes, forms, server environment, or Netlify adapter.
---

# Astro storefront

- Use the Astro Docs MCP endpoint at `https://mcp.docs.astro.build/mcp` or read the [Astro docs](https://docs.astro.build/). Check `storefront/package.json` before applying version-dependent APIs.
- Keep Medusa requests and environment access in server files. Use environment fields in `storefront/astro.config.mjs` and import sensitive values from `astro:env/server`.
- Preserve server rendering for catalogue, cart, checkout and policy pages. Use progressive enhancement for interactions with native forms, visible labels and server redirects.
- Keep cart and checkout responses private and uncached. Use the existing cookie helpers and only expose information belonging to the current browser session.
- Update brand settings in `storefront/src/store.config.ts`, commerce language in the checkout pages, and operational policies in `storefront/src/lib/policies.ts`.
- Check changed paths with `npm --prefix storefront run check`. Build with the Node adapter and set `DEPLOY_TARGET=netlify` for the Netlify build.
