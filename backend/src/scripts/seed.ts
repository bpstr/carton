import type { ExecArgs } from "@medusajs/framework/types";
import { ContainerRegistrationKeys, Modules, ProductStatus } from "@medusajs/framework/utils";
import {
  createApiKeysWorkflow,
  createInventoryLevelsWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  createTaxRatesWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows";
import { catalog } from "./catalog";
import { findStorefrontKey, storefrontKeyTitle } from "./store-key";

export default async function seed({ container }: ExecArgs) {
  const country = (process.env.SEED_COUNTRY ?? "de").toLowerCase();
  const currency = (process.env.SEED_CURRENCY ?? "eur").toLowerCase();
  const regionName = process.env.SEED_REGION ?? "Germany";
  const taxRate = Number(process.env.SEED_TAX_RATE ?? 19);
  const shippingPrice = Number(process.env.SEED_SHIPPING_PRICE ?? 5.9);
  const origin = new URL(process.env.SEED_STOREFRONT_URL ?? "http://localhost:4321");
  if (!/^[a-z]{2}$/.test(country) || !/^[a-z]{3}$/.test(currency)
    || !Number.isFinite(taxRate) || taxRate < 0 || taxRate > 100
    || !Number.isFinite(shippingPrice) || shippingPrice < 0) {
    throw new Error("Check the demo country, currency, tax rate and shipping price.");
  }

  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const fulfillment = container.resolve(Modules.FULFILLMENT);
  const inventory = container.resolve(Modules.INVENTORY);
  const products = container.resolve(Modules.PRODUCT);
  const storeService = container.resolve(Modules.STORE);
  const [store] = await storeService.listStores();

  let [channel] = await container.resolve(Modules.SALES_CHANNEL).listSalesChannels({
    name: "Carton Online Store",
  });
  if (!channel) {
    ({ result: [channel] } = await createSalesChannelsWorkflow(container).run({
      input: { salesChannelsData: [{ name: "Carton Online Store" }] },
    }));
  }

  let [region] = await container.resolve(Modules.REGION).listRegions({ name: regionName });
  if (!region) {
    ({ result: [region] } = await createRegionsWorkflow(container).run({
      input: { regions: [{
        name: regionName,
        currency_code: currency,
        is_tax_inclusive: true,
        countries: [country],
        payment_providers: ["pp_system_default"],
      }] },
    }));
  }

  const taxService = container.resolve(Modules.TAX);
  let [taxRegion] = await taxService.listTaxRegions({ country_code: country, parent_id: { $eq: null } });
  if (!taxRegion) {
    ({ result: [taxRegion] } = await createTaxRegionsWorkflow(container).run({
      input: [{ country_code: country, provider_id: "tp_system" }],
    }));
  }
  const rates = await taxService.listTaxRates({ tax_region_id: taxRegion.id });
  const standardRate = rates.find((rate) => rate.is_default);
  if (!standardRate) {
    await createTaxRatesWorkflow(container).run({
      input: [{
        tax_region_id: taxRegion.id, name: "Demo standard rate", code: "CARTON-DEMO",
        rate: taxRate, is_default: true,
      }],
    });
  }

  let [location] = await container.resolve(Modules.STOCK_LOCATION).listStockLocations({
    name: "Carton Warehouse",
  });
  if (!location) {
    ({ result: [location] } = await createStockLocationsWorkflow(container).run({
      input: { locations: [{ name: "Carton Warehouse", address: { country_code: country, address_1: "" } }] },
    }));
  }

  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: {
        name: process.env.SEED_STORE_NAME ?? "Carton",
        default_sales_channel_id: channel.id,
        default_region_id: region.id,
        default_location_id: location.id,
        supported_currencies: [{ currency_code: currency, is_default: true, is_tax_inclusive: true }],
      },
    },
  });

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: { id: location.id, add: [channel.id] },
  });
  await link.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: location.id },
    [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" },
  });

  let [profile] = await fulfillment.listShippingProfiles({ type: "default" });
  if (!profile) {
    ({ result: [profile] } = await createShippingProfilesWorkflow(container).run({
      input: { data: [{ name: "Carton Parcels", type: "default" }] },
    }));
  }
  const setName = `Carton home delivery · ${regionName}`;
  let [set] = await fulfillment.listFulfillmentSets({ name: setName }, { relations: ["service_zones"] });
  if (!set) {
    set = await fulfillment.createFulfillmentSets({
      name: setName,
      type: "shipping",
      service_zones: [{
        name: regionName,
        geo_zones: [{ country_code: country, type: "country" }],
      }],
    });
  }
  await link.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: location.id },
    [Modules.FULFILLMENT]: { fulfillment_set_id: set.id },
  });

  const zoneId = set.service_zones[0].id;
  const [option] = await fulfillment.listShippingOptions({ name: "Home delivery", service_zone: { id: zoneId } });
  if (!option) {
    await createShippingOptionsWorkflow(container).run({
      input: [{
        name: "Home delivery",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: zoneId,
        shipping_profile_id: profile.id,
        type: { label: "Standard", code: "carton-home-delivery", description: "Standard parcel delivery" },
        prices: [{ currency_code: currency, amount: shippingPrice }],
        rules: [
          { attribute: "enabled_in_store", value: "true", operator: "eq" },
          { attribute: "is_return", value: "false", operator: "eq" },
        ],
      }],
    });
  }

  let key = await findStorefrontKey(container);
  if (!key) {
    ({ result: [key] } = await createApiKeysWorkflow(container).run({
      input: { api_keys: [{ title: storefrontKeyTitle, type: "publishable", created_by: "" }] },
    }));
  }
  await linkSalesChannelsToApiKeyWorkflow(container).run({ input: { id: key.id, add: [channel.id] } });

  for (const item of catalog) {
    const [existing] = await products.listProducts({ handle: item.handle });
    const thumbnail = new URL(`/images/${item.image}`, origin).href;
    if (!existing) {
      await createProductsWorkflow(container).run({
        input: { products: [{
          title: item.title,
          handle: item.handle,
          subtitle: item.subtitle,
          description: item.description,
          status: ProductStatus.PUBLISHED,
          thumbnail,
          images: [{ url: thumbnail }],
          metadata: { carton_label: item.label },
          sales_channels: [{ id: channel.id }],
          shipping_profile_id: profile.id,
          options: [{ title: "Size", values: item.sizes.map((size) => size.title) }],
          variants: item.sizes.map((size) => ({
            title: size.title,
            sku: size.sku,
            manage_inventory: true,
            options: { Size: size.title },
            prices: [{ currency_code: currency, amount: size.price }],
          })),
        }] },
      });
    }

    const { data: items } = await query.graph({
      entity: "inventory_item",
      fields: ["id"],
      filters: { sku: item.sizes.map((size) => size.sku) },
    });
    for (const stockItem of items) {
      const [level] = await inventory.listInventoryLevels({ inventory_item_id: stockItem.id, location_id: location.id });
      if (!level) {
        await createInventoryLevelsWorkflow(container).run({
          input: { inventory_levels: [{ inventory_item_id: stockItem.id, location_id: location.id, stocked_quantity: 200 }] },
        });
      }
    }
  }

  console.log(`MEDUSA_PUBLISHABLE_KEY=${key.token}`);
}
