import { Heading } from "@astryxdesign/core/Heading";
import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CHECKOUT_UNAVAILABLE, requestCheckout } from "../lib/checkout";
import type { Interval, PayMethod, PlanId } from "../lib/pricing";
import { quote } from "../lib/pricing";
import { usePageTitle } from "./usePageTitle";

function planFrom(value: string | null): PlanId {
  return value === "business" ? "business" : "pro";
}

function intervalFrom(value: string | null): Interval {
  return value === "annual" ? "annual" : "monthly";
}

function methodFrom(value: string | null): PayMethod {
  return value === "btc" ? "btc" : "card";
}

const EMAIL_ERROR = "Enter the email address for this subscription.";

export function CheckoutPage() {
  usePageTitle("Checkout");
  const [params] = useSearchParams();
  const plan = planFrom(params.get("plan"));
  const interval = intervalFrom(params.get("interval"));
  const method = methodFrom(params.get("method"));
  const price = quote(plan, interval, method);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError(EMAIL_ERROR);
      return;
    }
    setEmailError("");
    setPending(true);
    const result = await requestCheckout({
      plan,
      interval,
      method,
      email: email.trim(),
    });
    setPending(false);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    window.location.assign(result.url);
  }

  const action = method === "card" ? "Continue to card checkout" : "Continue to Bitcoin checkout";

  return (
    <div className="max-w-xl">
      <Heading level={1}>Checkout</Heading>
      <p className="mt-4 text-sh-secondary">
        {plan === "pro" ? "Pro" : "Business"}, {interval}, {method === "card" ? "card via Square" : "Bitcoin / Lightning"}.
      </p>
      <p className="mono mt-3 text-3xl">{price.label}</p>
      <form className="mt-8 space-y-4" onSubmit={onSubmit} noValidate>
        <div>
          <label className="block text-sm" htmlFor="checkout-email">
            Email
          </label>
          <input
            id="checkout-email"
            className="mt-1 min-h-11 w-full border border-sh-line bg-sh-surface px-3 text-sh-ink"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        {emailError ? <p className="text-sm text-sh-secondary">{emailError}</p> : null}
        <button
          type="submit"
          className="inline-flex min-h-11 items-center bg-sh-cobalt px-4 font-medium text-[#0A0C10] disabled:opacity-60"
          disabled={pending}
        >
          {action}
        </button>
      </form>
      {message ? (
        <p role="alert" className="mt-4 border border-sh-line bg-sh-surface p-4">
          {message === CHECKOUT_UNAVAILABLE ? CHECKOUT_UNAVAILABLE : message}
        </p>
      ) : null}
      <p className="mt-6 text-sm text-sh-muted">
        <Link to="/pricing" className="text-sh-link">
          Change plan
        </Link>
      </p>
    </div>
  );
}
