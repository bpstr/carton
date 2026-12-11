import type { ExecArgs, MedusaContainer } from "@medusajs/framework/types";
import { Modules } from "@medusajs/framework/utils";

export const storefrontKeyTitle = "Carton Storefront";

export async function findStorefrontKey(container: MedusaContainer) {
  const [key] = await container.resolve(Modules.API_KEY).listApiKeys({
    title: storefrontKeyTitle,
    type: "publishable",
    revoked_at: { $eq: null },
  });
  return key;
}

export default async function storeKey({ container }: ExecArgs) {
  const key = await findStorefrontKey(container);
  if (!key) throw new Error("Run the Carton seed before requesting the storefront key.");
  console.log(`MEDUSA_PUBLISHABLE_KEY=${key.token}`);
}
