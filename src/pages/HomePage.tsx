import { useState } from "react";
import { Link } from "react-router-dom";
import { ProfileShowcase } from "../components/ProfileShowcase";
import { COMPARE_ROWS, FAQS, FEATURES, OCTO_SOURCE } from "../content/site";
import type { Interval, PayMethod } from "../lib/pricing";
import { quote } from "../lib/pricing";
import { usePageTitle } from "./usePageTitle";

const HOME_FAQS = FAQS.slice(0, 5);

export function HomePage() {
  usePageTitle("Silohaus");
  const [interval, setInterval] = useState<Interval>("monthly");
  const [method, setMethod] = useState<PayMethod>("card");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const proQuote = quote("pro", interval, method);
  const businessQuote = quote("business", interval, method);

  return (
    <div className="space-y-24 sm:space-y-28">
      {/* Subtle speckled graphite SVG filter definition for hero depth */}
      <svg className="fixed h-0 w-0" aria-hidden="true">
        <filter id="sh-graphite" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.045 0"
          />
        </filter>
      </svg>

      {/* 1. Hero Section */}
      <section className="sh-hero-wrap pt-2 sm:pt-6">
        <div className="sh-hero-bg" aria-hidden="true">
          <div
            className="h-full w-full opacity-70"
            style={{ filter: "url(#sh-graphite)" }}
          />
        </div>

        <div className="grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
          <div className="min-w-0">
            <h1 className="display-h1 max-w-xl text-4xl sm:text-5xl lg:text-[3.35rem]">
              Silohaus keeps every profile on your machine.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-sh-secondary sm:text-lg">
              A local-first isolated multi-profile browser for Mac and Windows. Run unlimited local profiles and
              proxies on Chromium 148, enforced by a fail-closed IP, DNS, and WebRTC launch gate and local encrypted
              storage.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/pricing" className="sh-btn-primary">
                <span>View Plans</span>
                <span className="mi-arrow-slot" aria-hidden="true">
                  <svg className="mi-arrow-lead" width="15" height="15" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg className="mi-arrow-trail" width="15" height="15" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>

              <Link to="/download" className="sh-btn-secondary">
                Download for Mac &amp; Windows
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-sh-line pt-6 sm:grid-cols-3">
              <div>
                <dt className="mono text-[11px] uppercase tracking-wider text-sh-muted">Engine</dt>
                <dd className="mono mt-1 text-sm text-sh-ink">Chromium 148</dd>
              </div>
              <div>
                <dt className="mono text-[11px] uppercase tracking-wider text-sh-muted">Platforms</dt>
                <dd className="mono mt-1 text-sm text-sh-ink">macOS &amp; Win64</dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="mono text-[11px] uppercase tracking-wider text-sh-muted">Local API</dt>
                <dd className="mono mt-1 text-sm text-sh-ink">127.0.0.1:58888</dd>
              </div>
            </dl>
          </div>

          <ProfileShowcase />
        </div>
      </section>

      {/* 2. Asymmetric Architecture Split — What the app actually does */}
      <section id="features" className="grid min-w-0 gap-10 border-t border-sh-line pt-14 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-14">
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <p className="mono text-xs uppercase tracking-wider text-sh-muted">Architecture</p>
          <h2 className="section-h2 mt-2 text-3xl sm:text-4xl">What the app actually does</h2>
          <p className="mt-4 text-sh-secondary">
            Profiles, cookies, extensions, and proxy credentials stay in encrypted local storage on your machine. No
            cloud profile sync, no per-profile seat tax, and no silent fallback to your real IP if a proxy drops.
          </p>
          <div className="mt-6 rounded-lg border border-sh-line bg-sh-surface p-4 text-sm text-sh-secondary">
            <p className="mono text-xs uppercase tracking-wider text-sh-muted">Verified v0.1.0 capabilities</p>
            <p className="mt-2">
              Canvas, WebGL, AudioContext, and Client Hints controls, profile templates, profile passwords, Chrome Web
              Store extensions, Cookie Robot, and Ed25519 license verification.
            </p>
          </div>
        </div>

        <ol className="min-w-0 divide-y divide-sh-line border-y border-sh-line">
          {FEATURES.map((feature, index) => (
            <li key={feature.title} className="grid gap-3 py-6 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-6">
              <span className="mono text-sm text-sh-muted">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h3 className="text-lg font-medium tracking-tight text-sh-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sh-secondary sm:text-base">{feature.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Comparison Matrix — Silohaus vs. Octo Browser */}
      <section className="border-t border-sh-line pt-14">
        <div className="max-w-3xl">
          <p className="mono text-xs uppercase tracking-wider text-sh-muted">Published limits</p>
          <h2 className="section-h2 mt-2 text-3xl sm:text-4xl">Silohaus and Octo Browser</h2>
          <p className="mt-3 text-sh-secondary">
            Both products run many browser profiles. Silohaus Pro and Business do not cap local profiles or local
            proxies. Octo Browser sells capped tiers. The numbers below are Octo’s published monthly caps, not a
            benchmark we ran.
          </p>
        </div>

        <div className="mt-8 max-w-full overflow-x-auto rounded-lg border border-sh-line bg-sh-surface">
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
            <caption className="sr-only">Silohaus plans compared with published Octo Browser tiers</caption>
            <thead className="border-b border-sh-line bg-sh-surface-2 text-xs uppercase tracking-wider text-sh-muted">
              <tr>
                <th className="sticky left-0 z-10 bg-sh-surface-2 px-4 py-3.5 font-medium">Dimension</th>
                <th className="px-4 py-3.5 font-medium text-sh-ink">Silohaus Pro</th>
                <th className="px-4 py-3.5 font-medium text-sh-ink">Silohaus Business</th>
                <th className="px-4 py-3.5 font-medium">Octo Browser</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sh-line">
              {COMPARE_ROWS.map((row) => (
                <tr key={row.label} className="align-top transition-colors hover:bg-sh-surface-2/60">
                  <th className="sticky left-0 z-10 bg-sh-surface px-4 py-3.5 font-medium text-sh-ink">
                    {row.label}
                  </th>
                  <td className="px-4 py-3.5 text-sh-ink">{row.pro}</td>
                  <td className="px-4 py-3.5 text-sh-ink">{row.business}</td>
                  <td className="px-4 py-3.5 text-sh-secondary">{row.octo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-sh-muted">{OCTO_SOURCE}</p>
      </section>

      {/* 4. Inline Transparent Pricing Preview */}
      <section className="border-t border-sh-line pt-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="mono text-xs uppercase tracking-wider text-sh-muted">Paid subscriptions only</p>
            <h2 className="section-h2 mt-2 text-3xl sm:text-4xl">Two plans. Unlimited local profiles.</h2>
            <p className="mt-3 text-sh-secondary">
              No per-profile caps and no cloud storage upsells. Annual billing saves 20%, and Bitcoin / Lightning via
              OpenNode takes 10% off the card price.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div role="group" aria-label="Homepage billing period" className="sh-segment-group">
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
            <div role="group" aria-label="Homepage payment method" className="sh-segment-group">
              <button
                type="button"
                aria-pressed={method === "card"}
                onClick={() => setMethod("card")}
                className="sh-segment-btn"
              >
                Card
              </button>
              <button
                type="button"
                aria-pressed={method === "btc"}
                onClick={() => setMethod("btc")}
                className="sh-segment-btn"
              >
                Bitcoin (-10%)
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="flex flex-col rounded-lg border border-sh-line bg-sh-surface p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-medium text-sh-ink">Pro</h3>
              <span className="mono text-xs text-sh-muted">1 computer</span>
            </div>
            <p className="mono mt-4 text-3xl font-medium text-sh-ink">{proQuote.label}</p>
            <p className="mt-2 text-sm text-sh-secondary">
              Unlimited local profiles and proxies, Mac and Windows apps, Local REST API, and updates while active.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 pt-2">
              <Link
                to={`/checkout?plan=pro&interval=${interval}&method=${method}`}
                className="sh-btn-secondary flex-1"
              >
                Subscribe to Pro
              </Link>
            </div>
          </article>

          <article className="flex flex-col rounded-lg border border-sh-line-strong bg-sh-surface p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-medium text-sh-ink">Business</h3>
              <span className="mono rounded bg-sh-surface-2 px-2 py-0.5 text-xs text-sh-ink">
                Up to 5 computers
              </span>
            </div>
            <p className="mono mt-4 text-3xl font-medium text-sh-ink">{businessQuote.label}</p>
            <p className="mt-2 text-sm text-sh-secondary">
              Everything in Pro across up to 5 machines, priority email support, and commercial license for client and
              agency work.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 pt-2">
              <Link
                to={`/checkout?plan=business&interval=${interval}&method=${method}`}
                className="sh-btn-primary flex-1"
              >
                Subscribe to Business
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 5. Compact FAQ Accordion */}
      <section className="grid min-w-0 gap-10 border-t border-sh-line pt-14 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <div>
          <p className="mono text-xs uppercase tracking-wider text-sh-muted">Common questions</p>
          <h2 className="section-h2 mt-2 text-3xl">Straight answers</h2>
          <p className="mt-3 text-sm text-sh-secondary">
            Everything about local storage, installer signing, refunds, and the local API.
          </p>
          <Link to="/docs" className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-sh-link hover:underline">
            Read all 12 FAQs &amp; API docs
          </Link>
        </div>

        <div className="divide-y divide-sh-line border-y border-sh-line">
          {HOME_FAQS.map((faq, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent py-4 text-left text-base font-medium text-sh-ink"
                >
                  <span>{faq.question}</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                    className="mi-plus-icon shrink-0 text-sh-muted"
                  >
                    <path
                      d="M9 3.5V14.5M3.5 9H14.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
                {expanded ? (
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-sh-secondary">{faq.answer}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
