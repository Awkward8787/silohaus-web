import { Heading } from "@astryxdesign/core/Heading";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Interval, PayMethod, PlanId } from "../lib/pricing";
import { quote } from "../lib/pricing";
import { usePageTitle } from "./usePageTitle";

const PLANS: { id: PlanId; name: string; points: string[] }[] = [
  {
    id: "pro",
    name: "Pro",
    points: [
      "Unlimited local profiles and proxies",
      "Mac and Windows apps",
      "Updates while the subscription is active",
      "Email support",
      "1 computer",
    ],
  },
  {
    id: "business",
    name: "Business",
    points: [
      "Everything in Pro",
      "Up to 5 computers",
      "Priority support",
      "Commercial license for client and agency work",
    ],
  },
];

export function PricingPage() {
  usePageTitle("Pricing");
  const [interval, setInterval] = useState<Interval>("monthly");
  const [method, setMethod] = useState<PayMethod>("card");

  return (
    <div>
      <Heading level={1}>Pricing</Heading>
      <p className="mt-4 max-w-2xl text-sh-secondary">
        Subscriptions are paid. Pro and Business are the only plans. Card prices are charged by Square. Bitcoin and
        Lightning are charged by OpenNode at 10% below the card price. Annual card prices are $115 for Pro and $278
        for Business.
      </p>
      <div className="mt-8 flex flex-wrap gap-6">
        <div role="group" aria-label="Billing period" className="flex border border-sh-line">
          <Toggle pressed={interval === "monthly"} onClick={() => setInterval("monthly")}>
            Monthly
          </Toggle>
          <Toggle pressed={interval === "annual"} onClick={() => setInterval("annual")}>
            Annual
          </Toggle>
        </div>
        <div role="group" aria-label="Payment method" className="flex border border-sh-line">
          <Toggle pressed={method === "card"} onClick={() => setMethod("card")}>
            Card via Square
          </Toggle>
          <Toggle pressed={method === "btc"} onClick={() => setMethod("btc")}>
            Bitcoin / Lightning
          </Toggle>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {PLANS.map((plan) => {
          const price = quote(plan.id, interval, method);
          return (
            <article key={plan.id} className="flex flex-col border border-sh-line bg-sh-surface p-6">
              <h2 className="text-xl font-medium">{plan.name}</h2>
              <p className="mono mt-4 text-3xl">{price.label}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sh-secondary">
                {plan.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link
                to={`/checkout?plan=${plan.id}&interval=${interval}&method=${method}`}
                className="mt-6 inline-flex min-h-11 items-center justify-center bg-sh-cobalt px-4 font-medium text-[#0A0C10]"
              >
                Subscribe to {plan.name}
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Toggle({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-11 px-4 ${pressed ? "bg-sh-elevated text-sh-ink" : "text-sh-secondary"}`}
    >
      {children}
    </button>
  );
}
