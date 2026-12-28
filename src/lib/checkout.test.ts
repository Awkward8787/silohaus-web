import { describe, expect, it, vi } from "vitest";
import { CHECKOUT_UNAVAILABLE, requestCheckout } from "./checkout";

const input = {
  plan: "business" as const,
  interval: "annual" as const,
  method: "btc" as const,
  email: "reader@example.com",
};

describe("checkout client", () => {
  it("posts Bitcoin checkout to the OpenNode endpoint", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ url: "https://checkout.opennode.com/pay" }),
    });
    const result = await requestCheckout(input, fetchImpl);
    expect(result).toEqual({ ok: true, url: "https://checkout.opennode.com/pay" });
    expect(fetchImpl).toHaveBeenCalledWith(
      "https://api.silohaus.online/v1/checkout/btc",
      expect.objectContaining({ method: "POST" }),
    );
    const body = JSON.parse(String(fetchImpl.mock.calls[0][1].body));
    expect(body).toEqual({
      plan_id: "business_annual",
      email: "reader@example.com",
    });
  });

  it("posts card checkout to the Square endpoint and accepts checkoutUrl", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ checkoutUrl: "https://checkout.square.site/pay" }),
    });
    const result = await requestCheckout({ ...input, method: "card" }, fetchImpl);
    expect(result).toEqual({ ok: true, url: "https://checkout.square.site/pay" });
    expect(fetchImpl.mock.calls[0][0]).toBe("https://api.silohaus.online/v1/checkout/square");
  });

  it("sends the license server plan_id and follows its payment_url", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        invoice_id: "inv_1",
        payment_url: "https://checkout.square.site/pay",
        amount_usd_cents: 1200,
        provider: "square",
      }),
    });
    const result = await requestCheckout(
      { plan: "pro", interval: "monthly", method: "card", email: "buyer@example.com" },
      fetchImpl,
    );
    expect(result).toEqual({ ok: true, url: "https://checkout.square.site/pay" });
    expect(JSON.parse(String(fetchImpl.mock.calls[0][1].body))).toEqual({
      plan_id: "pro_monthly",
      email: "buyer@example.com",
    });
  });

  it("uses the neutral unavailable message when the API is down, rejects, or returns no URL", async () => {
    const down = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));
    const rejected = await requestCheckout(input, down);
    expect(rejected).toEqual({ ok: false, message: CHECKOUT_UNAVAILABLE });
    expect(rejected.ok === false && rejected.message).not.toMatch(/fetch|TypeError|500|ECONN/i);

    const http = vi.fn().mockResolvedValue({ ok: false, status: 503, json: async () => ({}) });
    expect(await requestCheckout(input, http)).toEqual({ ok: false, message: CHECKOUT_UNAVAILABLE });

    const empty = vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) });
    expect(await requestCheckout({ ...input, method: "card" }, empty)).toEqual({
      ok: false,
      message: CHECKOUT_UNAVAILABLE,
    });
  });
});
