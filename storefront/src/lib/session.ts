import { createHmac, timingSafeEqual } from "node:crypto";
import type { AstroCookies } from "astro";
import { STOREFRONT_SESSION_SECRET } from "astro:env/server";
import { isPaymentMethod, type PaymentMethod } from "./config";

export const cartCookie = "carton_cart";
const receiptCookie = "carton_receipt";
const receiptKey = STOREFRONT_SESSION_SECRET || "carton-demo-session-key";

interface Receipt {
  number: number;
  total: number;
  currency: string;
  method: PaymentMethod;
}

function cookieOptions(url: URL, maxAge: number) {
  return { path: "/", httpOnly: true, secure: url.protocol === "https:", sameSite: "lax" as const, maxAge };
}

export function saveCart(cookies: AstroCookies, url: URL, cartId: string) {
  cookies.set(cartCookie, cartId, cookieOptions(url, 60 * 60 * 24 * 30));
}

function sign(value: string) {
  return createHmac("sha256", receiptKey).update(value).digest();
}

export function saveReceipt(cookies: AstroCookies, url: URL, receipt: Receipt) {
  const data = Buffer.from(JSON.stringify(receipt)).toString("base64url");
  cookies.set(receiptCookie, `${data}.${sign(data).toString("base64url")}`, cookieOptions(url, 3600));
  cookies.delete(cartCookie, { path: "/" });
}

export function getReceipt(cookies: AstroCookies): Receipt | null {
  const cookie = cookies.get(receiptCookie)?.value;
  if (!cookie || cookie.length > 512) return null;

  const [data, signature, extra] = cookie.split(".");
  if (!data || !signature || extra !== undefined) return null;
  const given = Buffer.from(signature, "base64url");
  const expected = sign(data);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;

  try {
    const value = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as Receipt;
    return Number.isInteger(value?.number) && value.number > 0
      && Number.isFinite(value.total) && value.total >= 0
      && /^[a-z]{3}$/i.test(value.currency) && isPaymentMethod(value.method) ? value : null;
  } catch {
    return null;
  }
}
