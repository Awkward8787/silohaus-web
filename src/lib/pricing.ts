export type PlanId = "pro" | "business";
export type Interval = "monthly" | "annual";
export type PayMethod = "card" | "btc";

export const CARD_PRICES: Record<PlanId, Record<Interval, number>> = {
  pro: { monthly: 12, annual: 115 },
  business: { monthly: 29, annual: 278 },
};

export function btcPrice(cardAmount: number): number {
  return Math.round(cardAmount * 0.9 * 100) / 100;
}

export function formatUsd(amount: number): string {
  const cents = Math.round(amount * 100);
  const hasCents = cents % 100 !== 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export interface Quote {
  plan: PlanId;
  interval: Interval;
  method: PayMethod;
  amount: number;
  label: string;
}

export function quote(plan: PlanId, interval: Interval, method: PayMethod): Quote {
  const card = CARD_PRICES[plan][interval];
  const amount = method === "btc" ? btcPrice(card) : card;
  const period = interval === "monthly" ? "mo" : "yr";
  return { plan, interval, method, amount, label: `${formatUsd(amount)}/${period}` };
}
