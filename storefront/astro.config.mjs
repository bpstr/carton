import { defineConfig, envField } from "astro/config";
import netlify from "@astrojs/netlify";
import node from "@astrojs/node";

const target = process.env.NETLIFY === "true" || process.env.DEPLOY_TARGET === "netlify";

export default defineConfig({
  output: "server",
  adapter: target ? netlify() : node({ mode: "standalone" }),
  site: process.env.SITE_URL || undefined,
  env: {
    schema: {
      MEDUSA_URL: envField.string({ context: "server", access: "secret", default: "http://localhost:9000" }),
      MEDUSA_PUBLISHABLE_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      MEDUSA_REGION_NAME: envField.string({ context: "server", access: "secret", default: "Germany" }),
      STORE_MODE: envField.enum({ context: "server", access: "secret", values: ["demo", "live"], default: "demo" }),
      STOREFRONT_SESSION_SECRET: envField.string({ context: "server", access: "secret", optional: true }),
      BANK_ACCOUNT_HOLDER: envField.string({ context: "server", access: "secret", optional: true }),
      BANK_IBAN: envField.string({ context: "server", access: "secret", optional: true }),
      BANK_BIC: envField.string({ context: "server", access: "secret", optional: true }),
    },
  },
});
