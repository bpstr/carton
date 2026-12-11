import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://carton.build",
  integrations: [
    starlight({
      title: "Carton",
      description: "Build, configure and deploy an Astro webshop with Medusa.",
      social: [{ icon: "github", label: "Carton on GitHub", href: "https://github.com/bpstr/carton" }],
      editLink: { baseUrl: "https://github.com/bpstr/carton/edit/main/docs/" },
      favicon: "/favicon.png",
      customCss: [
        "@fontsource/dm-sans/400.css",
        "@fontsource/dm-sans/500.css",
        "@fontsource/dm-sans/700.css",
        "@fontsource-variable/fraunces",
        "./src/styles/carton.css",
      ],
      sidebar: [
        { label: "Start here", items: ["quick-start", "architecture"] },
        { label: "Configure a shop", items: ["configure-a-store", "catalog-and-delivery"] },
        {
          label: "Storefront design",
          items: [
            "storefront-and-checkout",
            "navigation-and-catalogue",
            "product-page",
            "cart-and-order-flow",
            "component-standards",
          ],
        },
        { label: "Deploy", items: ["deploy-demo", "deployment", "domains"] },
        { label: "Operate", items: ["operations", "go-live", "troubleshooting"] },
        { label: "Example storefront", link: "https://store.carton.build", attrs: { rel: "external" } },
      ],
    }),
  ],
});
