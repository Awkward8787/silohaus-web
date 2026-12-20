import { describe, expect, it } from "vitest";
import { CARD_PRICES, btcPrice, formatUsd, quote } from "./pricing";

describe("published subscription prices", () => {
  it("keeps the card prices exactly as published", () => {
    expect(CARD_PRICES.pro).toEqual({ monthly: 12, annual: 115 });
    expect(CARD_PRICES.business).toEqual({ monthly: 29, annual: 278 });
  });

  it("applies the extra 10% Bitcoin discount to the published card price", () => {
    expect(btcPrice(12)).toBe(10.8);
    expect(btcPrice(115)).toBe(103.5);
    expect(btcPrice(29)).toBe(26.1);
    expect(btcPrice(278)).toBe(250.2);
  });

  it("formats whole dollars without cents and Bitcoin prices with cents", () => {
    expect(formatUsd(12)).toBe("$12");
    expect(formatUsd(115)).toBe("$115");
    expect(formatUsd(10.8)).toBe("$10.80");
    expect(formatUsd(103.5)).toBe("$103.50");
    expect(formatUsd(26.1)).toBe("$26.10");
    expect(formatUsd(250.2)).toBe("$250.20");
  });

  it("quotes every paid combination and has no free plan", () => {
    expect(quote("pro", "monthly", "card").label).toBe("$12/mo");
    expect(quote("pro", "annual", "card").label).toBe("$115/yr");
    expect(quote("pro", "monthly", "btc").label).toBe("$10.80/mo");
    expect(quote("pro", "annual", "btc").label).toBe("$103.50/yr");
    expect(quote("business", "monthly", "card").label).toBe("$29/mo");
    expect(quote("business", "annual", "card").label).toBe("$278/yr");
    expect(quote("business", "monthly", "btc").label).toBe("$26.10/mo");
    expect(quote("business", "annual", "btc").label).toBe("$250.20/yr");
    expect(Object.keys(CARD_PRICES)).toEqual(["pro", "business"]);
  });
});
