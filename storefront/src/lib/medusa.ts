import { MEDUSA_PUBLISHABLE_KEY, MEDUSA_REGION_NAME, MEDUSA_URL } from "astro:env/server";

export interface Region {
  id: string;
  name: string;
  currency_code: string;
  countries: { iso_2: string; display_name: string }[];
}

export interface Variant {
  id: string;
  title: string;
  manage_inventory: boolean;
  allow_backorder: boolean;
  inventory_quantity?: number | null;
  calculated_price?: { calculated_amount: number; currency_code: string } | null;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  subtitle: string | null;
  description: string | null;
  thumbnail: string | null;
  metadata: Record<string, unknown> | null;
  variants: Variant[];
}

export interface Address {
  first_name: string;
  last_name: string;
  address_1: string;
  address_2?: string;
  city: string;
  province?: string;
  postal_code: string;
  country_code: string;
  phone?: string;
}

export interface CartItem {
  id: string;
  product_title: string;
  product_handle: string;
  variant_title: string;
  thumbnail: string | null;
  quantity: number;
  total: number;
}

export interface Cart {
  id: string;
  completed_at: string | null;
  region_id: string;
  email: string | null;
  shipping_address: Address | null;
  shipping_methods: { id: string; name: string; shipping_option_id: string }[];
  currency_code: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  discount_total: number;
  shipping_total: number;
  tax_total: number;
  payment_collection?: {
    id: string;
    payment_sessions?: { id: string; provider_id: string; status: string }[];
  } | null;
}

export interface ShippingOption {
  id: string;
  name: string;
  amount: number | null;
}

export interface Order {
  id: string;
  display_id: number;
  total: number;
  currency_code: string;
  metadata?: Record<string, unknown> | null;
}

export class StoreError extends Error {
  constructor(public status: number, public kind?: string) {
    super(`Medusa Store API returned ${status}`);
  }
}

export async function medusa<T>(path: string, method = "GET", data?: object): Promise<T> {
  if (!MEDUSA_PUBLISHABLE_KEY) throw new StoreError(503);
  let response: Response;
  try {
    response = await fetch(new URL(`/store${path}`, MEDUSA_URL), {
      method,
      signal: AbortSignal.timeout(10_000),
      headers: {
        "x-publishable-api-key": MEDUSA_PUBLISHABLE_KEY,
        ...(data && { "Content-Type": "application/json" }),
      },
      body: data && JSON.stringify(data),
      redirect: "error",
      cache: "no-store",
    });
  } catch {
    throw new StoreError(503);
  }
  if (!response.ok) {
    const error = await response.json().catch(() => undefined);
    throw new StoreError(response.status, error?.type);
  }
  return response.json();
}

export async function getRegion() {
  const { regions } = await medusa<{ regions: Region[] }>("/regions?limit=100");
  const region = regions.find(({ name }) => name === MEDUSA_REGION_NAME);
  if (!region) throw new StoreError(503);
  return region;
}

export async function getProducts(region: Region, filters: Record<string, string> = {}) {
  const params = new URLSearchParams({
    region_id: region.id,
    fields: "+metadata,+variants.calculated_price,+variants.inventory_quantity",
    limit: "12",
    order: "created_at",
    ...filters,
  });
  return medusa<{ products: Product[]; count: number }>(`/products?${params}`);
}

export const cartPath = (id: string) => `/carts/${encodeURIComponent(id)}`;

export async function getCart(id?: string) {
  if (!id || !/^cart_[a-z\d]+$/i.test(id)) return null;
  try {
    const { cart } = await medusa<{ cart: Cart }>(`${cartPath(id)}?fields=+items.total,+payment_collection.id,+payment_collection.payment_sessions.*`);
    return cart;
  } catch (error) {
    if (error instanceof StoreError && error.status === 404) return null;
    throw error;
  }
}

export async function getShippingOptions(id: string) {
  const { shipping_options } = await medusa<{ shipping_options: ShippingOption[] }>(
    `/shipping-options?${new URLSearchParams({ cart_id: id })}`,
  );
  return shipping_options;
}

export function sellable(variant: Variant) {
  return Boolean(variant.calculated_price) && (
    !variant.manage_inventory || variant.allow_backorder
    || variant.inventory_quantity == null || variant.inventory_quantity > 0
  );
}
