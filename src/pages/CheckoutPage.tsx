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
    <div className="space-y-8">
      <div>
        <p className="mono text-xs uppercase tracking-wider text-sh-muted">Subscription checkout</p>
        <h1 className="display-h1 mt-2 text-4xl">Checkout</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="rounded-lg border border-sh-line bg-sh-surface p-6 sm:p-8">
          <form className="space-y-5" onSubmit={onSubmit} noValidate>
            <div>
              <label className="block text-sm font-medium text-sh-ink" htmlFor="checkout-email">
                Email
              </label>
              <p className="mt-1 text-xs text-sh-muted">
                Used to issue and activate your Silohaus desktop license.
              </p>
              <input
                id="checkout-email"
                className="mt-2 min-h-11 w-full rounded-md border border-sh-line-strong bg-sh-canvas px-3.5 text-sh-ink placeholder:text-sh-muted focus:border-sh-ink"
                name="email"
                type="email"
                placeholder="email@example.com"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            {emailError ? (
              <p role="alert" className="rounded-md border border-[#5e2220] bg-[#2e1110] px-3.5 py-2.5 text-sm text-[#ff8a80]">
                Error: {emailError}
              </p>
            ) : null}

            <button
              type="submit"
              className="sh-btn-primary w-full sm:w-auto"
              disabled={pending}
              aria-disabled={pending}
            >
              {pending ? "Connecting to checkout..." : action}
            </button>
          </form>

          {message ? (
            <div role="alert" className="mt-5 rounded-md border border-sh-line-strong bg-sh-surface-2 p-4 text-sm text-sh-ink">
              <p className="font-medium">Notice</p>
              <p className="mt-1 text-sh-secondary">
                {message === CHECKOUT_UNAVAILABLE ? CHECKOUT_UNAVAILABLE : message}
              </p>
            </div>
          ) : null}

          <p className="mt-6 text-sm text-sh-muted">
            Need a different tier or payment method?{" "}
            <Link to="/pricing" className="text-sh-link hover:underline">
              Change plan
            </Link>
          </p>
        </div>

        <aside className="rounded-lg border border-sh-line bg-sh-surface p-6 sm:p-8 lg:self-start">
          <p className="mono text-xs uppercase tracking-wider text-sh-muted">Order summary</p>
          <p className="mt-3 text-lg font-medium text-sh-ink">
            {plan === "pro" ? "Pro" : "Business"}, {interval},{" "}
            {method === "card" ? "card via Square" : "Bitcoin / Lightning"}.
          </p>
          <p className="mono mt-4 text-3xl font-medium text-sh-ink">{price.label}</p>
          <ul className="mt-6 space-y-2 border-t border-sh-line pt-5 text-sm text-sh-secondary">
            <li>{plan === "pro" ? "1 computer activation" : "Up to 5 computer activations"}</li>
            <li>Unlimited local profiles &amp; proxies</li>
            <li>macOS &amp; Windows desktop installers included</li>
            <li>
              Protected by our{" "}
              <Link to="/refunds" className="text-sh-link hover:underline">
                7-day refund policy
              </Link>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
