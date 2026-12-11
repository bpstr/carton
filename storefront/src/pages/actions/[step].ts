import type { APIRoute } from "astro";
import { checkoutReady, isPaymentMethod } from "../../lib/config";
import { cartCookie, saveCart, saveReceipt } from "../../lib/session";
import {
  cartPath, getCart, getRegion, getShippingOptions, medusa, StoreError,
  type Address, type Cart, type Order,
} from "../../lib/medusa";

class InputError extends Error {}

function text(form: FormData, name: string, limit = 150) {
  const value = form.get(name);
  if (typeof value !== "string" || value.length > limit) return "";
  return value.trim();
}

function quantity(form: FormData) {
  const value = Number(text(form, "quantity", 3));
  if (!Number.isInteger(value) || value < 1 || value > 200) throw new InputError("quantity");
  return value;
}

function readAddress(form: FormData): Address {
  return {
    first_name: text(form, "first_name"),
    last_name: text(form, "last_name"),
    phone: text(form, "phone", 40),
    address_1: text(form, "address_1"),
    address_2: text(form, "address_2"),
    city: text(form, "city"),
    province: text(form, "province"),
    postal_code: text(form, "postal_code", 32),
    country_code: text(form, "country_code", 2),
  };
}

const fallback: Record<string, string> = {
  add: "/products",
  update: "/cart",
  remove: "/cart",
  address: "/checkout",
  delivery: "/checkout/delivery",
  order: "/checkout/review",
};

export const POST: APIRoute = async (context) => {
  const { cookies, params, redirect, request, url } = context;
  const step = params.step ?? "";
  if (!Object.hasOwn(fallback, step)) return new Response(null, { status: 404 });
  let returnTo = fallback[step];
  const go = (path: string) => redirect(path, 303);

  try {
    const form = await request.formData();

    if (step === "add") {
      const handle = text(form, "handle");
      if (/^[a-z0-9][a-z0-9_-]*$/i.test(handle)) returnTo = `/products/${handle}`;
      const variantId = text(form, "variant_id");
      if (!/^variant_[a-z\d]+$/i.test(variantId)) throw new InputError("missing");
      const count = quantity(form);
      let cart = await getCart(cookies.get(cartCookie)?.value);
      if (!cart || cart.completed_at) {
        const region = await getRegion();
        ({ cart } = await medusa<{ cart: Cart }>("/carts", "POST", { region_id: region.id }));
      }
      saveCart(cookies, url, cart.id);
      await medusa(`${cartPath(cart.id)}/line-items`, "POST", { variant_id: variantId, quantity: count });
      return go("/cart");
    }

    const cart = await getCart(cookies.get(cartCookie)?.value);
    if (!cart || !cart.items.length) return go("/cart");
    const path = cartPath(cart.id);

    if (step === "update" || step === "remove") {
      if (cart.completed_at) return go("/checkout/confirmation");
      const item = cart.items.find(({ id }) => id === text(form, "item_id"));
      if (!item) throw new InputError("missing");
      const endpoint = `${path}/line-items/${encodeURIComponent(item.id)}`;
      if (step === "remove") await medusa(endpoint, "DELETE");
      else await medusa(endpoint, "POST", { quantity: quantity(form) });
      return go("/cart");
    }

    if (!checkoutReady) throw new InputError("closed");

    if (step === "address") {
      if (cart.completed_at) return go("/checkout/confirmation");
      const address = readAddress(form);
      const email = text(form, "email", 254);
      const region = await getRegion();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        || !address.first_name || !address.last_name || !address.address_1 || !address.city || !address.postal_code
        || !region.countries.some(({ iso_2 }) => iso_2 === address.country_code)) {
        throw new InputError("address");
      }
      await medusa(path, "POST", { email, shipping_address: address, billing_address: address });
      return go("/checkout/delivery");
    }

    if (!cart.email || !cart.shipping_address?.country_code) return go("/checkout");
    if (step === "delivery") {
      if (cart.completed_at) return go("/checkout/confirmation");
      const option = (await getShippingOptions(cart.id)).find(({ id, amount }) =>
        id === text(form, "option_id") && typeof amount === "number");
      if (!option) throw new InputError("delivery");
      await medusa(`${path}/shipping-methods`, "POST", { option_id: option.id });
      return go("/checkout/review");
    }

    if (!cart.shipping_methods.length) return go("/checkout/delivery");
    const method = text(form, "payment_method");
    if (!isPaymentMethod(method) || form.get("terms") !== "on") throw new InputError("payment");

    if (!cart.completed_at) {
      if (text(form, "quoted_total") !== String(cart.total)) throw new InputError("changed");
      await medusa(path, "POST", {
        metadata: { carton_payment_method: method },
      });

      const { payment_providers } = await medusa<{ payment_providers: { id: string }[] }>(
        `/payment-providers?${new URLSearchParams({ region_id: cart.region_id })}`,
      );
      const provider = payment_providers.find(({ id }) => id === "pp_system_default");
      if (!provider) throw new InputError("unavailable");

      const collection = cart.payment_collection ?? (
        await medusa<{ payment_collection: { id: string } }>("/payment-collections", "POST", { cart_id: cart.id })
      ).payment_collection;
      await medusa(`/payment-collections/${encodeURIComponent(collection.id)}/payment-sessions`, "POST", {
        provider_id: provider.id,
      });
    }

    const result = await medusa<{ type: "order"; order: Order } | { type: "cart" }>(
      `${path}/complete?fields=+metadata,+total`, "POST",
    );
    if (result.type !== "order") throw new InputError("order");
    const persistedMethod = result.order.metadata?.carton_payment_method;
    saveReceipt(cookies, url, {
      number: result.order.display_id,
      total: result.order.total,
      currency: result.order.currency_code,
      method: isPaymentMethod(persistedMethod) ? persistedMethod : method,
    });
    return go("/checkout/confirmation");
  } catch (error) {
    let code = error instanceof InputError ? error.message : "unavailable";
    if (error instanceof StoreError && error.status < 500) {
      if (error.kind === "insufficient_inventory" || error.kind === "not_allowed") code = "inventory";
      else if (error.status === 404) code = "missing";
      else code = step === "order" ? "order" : "required";
    }
    return go(`${returnTo}?error=${code}`);
  }
};
