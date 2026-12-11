import {
  BANK_ACCOUNT_HOLDER, BANK_BIC, BANK_IBAN, MEDUSA_PUBLISHABLE_KEY,
  STOREFRONT_SESSION_SECRET, STORE_MODE,
} from "astro:env/server";
import { store } from "../store.config";

export const demoMode = STORE_MODE === "demo";

export const bank = {
  holder: BANK_ACCOUNT_HOLDER,
  iban: BANK_IBAN,
  bic: BANK_BIC,
};

export const checkoutReady = demoMode || (
  store.legalReviewed
  && Boolean(store.merchant.legalName && store.merchant.registeredAddress)
  && !store.supportEmail.endsWith(".example")
  && Boolean(MEDUSA_PUBLISHABLE_KEY)
  && (STOREFRONT_SESSION_SECRET?.length ?? 0) >= 32
  && Boolean(bank.holder && /^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(bank.iban?.replaceAll(" ", "") ?? ""))
);

export const paymentLabels = {
  cod: "Cash on delivery",
  bank_transfer: "Bank transfer",
};

export type PaymentMethod = keyof typeof paymentLabels;

export function isPaymentMethod(value: unknown): value is PaymentMethod {
  return value === "cod" || value === "bank_transfer";
}
