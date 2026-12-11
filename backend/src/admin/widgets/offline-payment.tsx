import { defineWidgetConfig } from "@medusajs/admin-sdk";
import type { AdminOrder, DetailWidgetProps } from "@medusajs/framework/types";

export default function OfflinePayment({ data: order }: DetailWidgetProps<AdminOrder>) {
  const method = order.metadata?.carton_payment_method;
  if (method !== "cod" && method !== "bank_transfer") return null;
  const transfer = method === "bank_transfer";

  return (
    <section className="shadow-elevation-card-rest bg-ui-bg-base rounded-lg px-6 py-4">
      <h2 className="txt-compact-small-plus text-ui-fg-base">Offline payment</h2>
      <dl className="txt-compact-small text-ui-fg-subtle flex flex-col gap-y-2 pt-3">
        <div className="flex items-start justify-between gap-x-3">
          <dt>Method</dt>
          <dd className="text-right">{transfer ? "Bank transfer" : "Cash on delivery"}</dd>
        </div>
        {transfer && (
          <div className="flex items-start justify-between gap-x-3">
            <dt>Reference</dt>
            <dd className="text-right">CARTON-{order.display_id}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}

export const config = defineWidgetConfig({ zone: "order.details.side.before" });
