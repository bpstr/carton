import { store } from "../store.config";

export function money(amount: number, currency: string) {
  return new Intl.NumberFormat(store.locale, { style: "currency", currency }).format(amount);
}

export function imageUrl(url?: string | null) {
  if (!url) return undefined;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    const parsed = new URL(url);
    return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : undefined;
  } catch {
    return undefined;
  }
}
