import { setTimeout as delay } from "node:timers/promises";
import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework";
import { getOrderDetailWorkflow } from "@medusajs/medusa/core-flows";

export default async function sendOrderConfirmation({ event, container }: SubscriberArgs<{ id: string }>) {
  const {
    RESEND_API_KEY: apiKey, ORDER_EMAIL_FROM: from, ORDER_EMAIL_REPLY_TO: replyTo,
    ORDER_EMAIL_STORE_NAME: storeName = "Carton", ORDER_EMAIL_LOCALE: locale = "en-DE",
    ORDER_EMAIL_POLICY_TEXT: policies, BANK_ACCOUNT_HOLDER: holder, BANK_IBAN: iban, BANK_BIC: bic,
  } = process.env;
  if (!apiKey || !from) return;

  const { result: order } = await getOrderDetailWorkflow(container).run({
    input: {
      order_id: event.data.id,
      fields: ["id", "display_id", "email", "currency_code", "total", "metadata", "items.*", "shipping_methods.*"],
    },
  });
  const method = order.metadata?.carton_payment_method;
  if (!order.email || (method !== "cod" && method !== "bank_transfer")) return;
  if (method === "bank_transfer" && (!holder || !iban)) {
    throw new Error("Missing bank details for the order email.");
  }

  const total = new Intl.NumberFormat(locale, { style: "currency", currency: order.currency_code }).format(Number(order.total));
  const number = order.display_id;
  const lines = [
    `Order #${number}`,
    "",
    ...(order.items ?? []).map((item) => `${item.quantity} × ${item.product_title ?? item.title} · ${item.variant_title ?? ""}`),
    ...(order.shipping_methods ?? []).map((shipping) => shipping.name),
    `Total payable: ${total}`,
    "",
    ...(method === "cod"
      ? [`Cash on delivery: have ${total} ready when your parcel arrives.`]
      : [
          "Bank transfer: we’ll prepare your delivery after receiving payment.",
          `Account holder: ${holder}`,
          `IBAN: ${iban}`,
          ...(bic ? [`BIC: ${bic}`] : []),
          `Payment reference: CARTON-${number}`,
        ]),
    ...(policies ? ["", policies] : []),
  ];

  const message: RequestInit = {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `carton-order/${order.id}`,
    },
    body: JSON.stringify({
      from,
      to: [order.email],
      reply_to: replyTo,
      subject: `${storeName} order #${number}`,
      text: lines.join("\n"),
    }),
  };

  let failure = "Order confirmation mail timed out or could not connect.";
  for (const wait of [0, 500, 1500]) {
    if (wait) await delay(wait);
    const response = await fetch("https://api.resend.com/emails", {
      ...message,
      signal: AbortSignal.timeout(8000),
    }).catch(() => undefined);
    if (!response) continue;
    if (response.ok) return;
    failure = `Order confirmation mail returned ${response.status}.`;
    if (response.status < 500 && response.status !== 429) break;
  }
  throw new Error(failure);
}

export const config: SubscriberConfig = {
  event: "order.placed",
  context: { subscriberId: "carton-order-confirmation" },
};
