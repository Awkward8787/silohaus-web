import type { Interval, PayMethod, PlanId } from "./pricing";

export const CHECKOUT_UNAVAILABLE =
  "Checkout is temporarily unavailable — please try again shortly";

export interface CheckoutInput {
  plan: PlanId;
  interval: Interval;
  method: PayMethod;
  email: string;
}

export type CheckoutResult = { ok: true; url: string } | { ok: false; message: string };

export function apiBase(): string {
  const configured = import.meta.env.VITE_API_URL?.trim();
  const base = configured && configured.length > 0 ? configured : "https://api.silohaus.online";
  return base.replace(/\/$/, "");
}

function checkoutUrl(data: Record<string, unknown>): string | null {
  // silohaus-license returns the hosted checkout link as payment_url.
  for (const key of ["payment_url", "url", "checkoutUrl", "checkout_url"] as const) {
    const value = data[key];
    if (typeof value === "string" && value.length > 0) return value;
  }
  return null;
}

export async function requestCheckout(
  input: CheckoutInput,
  fetchImpl: typeof fetch = fetch,
): Promise<CheckoutResult> {
  const path = input.method === "card" ? "/v1/checkout/square" : "/v1/checkout/btc";
  try {
    const response = await fetchImpl(`${apiBase()}${path}`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      // silohaus-license expects { email, plan_id } with plan_id like "pro_monthly".
      body: JSON.stringify({
        plan_id: `${input.plan}_${input.interval}`,
        email: input.email,
      }),
    });
    if (!response.ok) return { ok: false, message: CHECKOUT_UNAVAILABLE };
    const data = (await response.json()) as Record<string, unknown>;
    const url = checkoutUrl(data);
    if (!url) return { ok: false, message: CHECKOUT_UNAVAILABLE };
    return { ok: true, url };
  } catch {
    return { ok: false, message: CHECKOUT_UNAVAILABLE };
  }
}
