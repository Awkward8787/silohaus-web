import { useState } from "react";
import { Link } from "react-router-dom";
import type { Interval, PayMethod, PlanId } from "../lib/pricing";
import { quote } from "../lib/pricing";
import { usePageTitle } from "./usePageTitle";

const PLANS: {
  id: PlanId;
  name: string;
  tagline: string;
  badge?: string;
  highlighted?: boolean;
  points: string[];
}[] = [
  {
    id: "pro",
    name: "Pro",
    tagline: "For individual operators running unlimited profiles on one desktop.",
    points: [
      "Unlimited local Chromium 148 profiles and proxies",
      "Fail-closed IP, DNS, and WebRTC launch gate",
      "Local REST API on 127.0.0.1:58888 & Cookie Robot",
      "macOS and Windows desktop apps + updates while active",
      "1 computer · Email support",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For agencies and multi-workstation teams managing client accounts.",
    badge: "Up to 5 computers",
    highlighted: true,
    points: [
      "Everything in Pro",
      "Activate on up to 5 computers",
      "Commercial license for client and agency work",
      "Priority email support",
      "Ed25519 offline-capable license verification",
    ],
  },
];

export function PricingPage() {
  usePageTitle("Pricing");
  const [interval, setInterval] = useState<Interval>("monthly");
  const [method, setMethod] = useState<PayMethod>("card");

  return (
    <div className="space-y-12">
      <div className="max-w-2xl">
        <p className="mono text-xs uppercase tracking-wider text-sh-muted">Paid subscriptions only</p>
        <h1 className="display-h1 mt-2 text-4xl sm:text-5xl">Pricing</h1>
        <p className="mt-4 text-base text-sh-secondary">
          Pro and Business are the only plans. Card prices are charged by Square. Bitcoin and Lightning are charged by
          OpenNode at 10% below the card price. Annual card prices are $115 for Pro and $278 for Business.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div role="group" aria-label="Billing period" className="sh-segment-group">
          <button
            type="button"
            aria-pressed={interval === "monthly"}
            onClick={() => setInterval("monthly")}
            className="sh-segment-btn"
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={interval === "annual"}
            onClick={() => setInterval("annual")}
            className="sh-segment-btn"
          >
            Annual
          </button>
        </div>

        <div role="group" aria-label="Payment method" className="sh-segment-group">
          <button
            type="button"
            aria-pressed={method === "card"}
            onClick={() => setMethod("card")}
            className="sh-segment-btn"
          >
            Card via Square
          </button>
          <button
            type="button"
            aria-pressed={method === "btc"}
            onClick={() => setMethod("btc")}
            className="sh-segment-btn"
          >
            Bitcoin / Lightning
          </button>
        </div>

        <span className="mono text-xs text-sh-muted">
          {interval === "annual" ? "Annual saves ~20% vs monthly" : "Switch to Annual to save ~20%"}
          {method === "btc" ? " · 10% Bitcoin discount applied" : ""}
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PLANS.map((plan) => {
          const price = quote(plan.id, interval, method);
          return (
            <article
              key={plan.id}
              className={`flex flex-col rounded-lg border bg-sh-surface p-6 sm:p-8 ${
                plan.highlighted ? "border-sh-line-strong" : "border-sh-line"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-medium text-sh-ink">{plan.name}</h2>
                {plan.badge ? (
                  <span className="mono rounded bg-sh-surface-2 px-2.5 py-1 text-xs text-sh-ink">
                    {plan.badge}
                  </span>
                ) : (
                  <span className="mono text-xs text-sh-muted">1 computer</span>
                )}
              </div>

              <p className="mt-2 text-sm text-sh-secondary">{plan.tagline}</p>

              <div className="mt-6 border-y border-sh-line py-5">
                <p className="mono text-4xl font-medium tracking-tight text-sh-ink">{price.label}</p>
                <p className="mt-1 text-xs text-sh-muted">
                  Billed {interval === "monthly" ? "every month" : "annually"} via{" "}
                  {method === "card" ? "Square (card)" : "OpenNode (Bitcoin / Lightning)"}
                </p>
              </div>

              <ul className="mt-6 flex-1 space-y-3 text-sm text-sh-secondary">
                {plan.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-sh-ink"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/checkout?plan=${plan.id}&interval=${interval}&method=${method}`}
                className={`mt-8 w-full ${plan.highlighted ? "sh-btn-primary" : "sh-btn-secondary"}`}
              >
                Subscribe to {plan.name}
              </Link>
            </article>
          );
        })}
      </div>

      <section className="grid gap-6 rounded-lg border border-sh-line bg-sh-surface p-6 sm:grid-cols-3">
        <div>
          <h3 className="text-sm font-medium text-sh-ink">7-day refund policy</h3>
          <p className="mt-1.5 text-sm text-sh-secondary">
            Card subscriptions qualify for a full refund within 7 days of initial purchase. See{" "}
            <Link to="/refunds" className="text-sh-link hover:underline">
              Refunds
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-sm font-medium text-sh-ink">Bring your own proxies</h3>
          <p className="mt-1.5 text-sm text-sh-secondary">
            Silohaus does not resell proxy bandwidth or lock you into a proxy marketplace. Use any HTTP or SOCKS5
            provider.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-medium text-sh-ink">Email-only activation</h3>
          <p className="mt-1.5 text-sm text-sh-secondary">
            Sign in inside the desktop app with your subscription email. Licenses are signed with Ed25519 keys.
          </p>
        </div>
      </section>
    </div>
  );
}
