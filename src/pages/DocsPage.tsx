import { useState } from "react";
import { API_ROUTES, FAQS } from "../content/site";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/contact";
import { usePageTitle } from "./usePageTitle";

export function DocsPage() {
  usePageTitle("Docs");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-16">
      <div className="max-w-2xl">
        <p className="mono text-xs uppercase tracking-wider text-sh-muted">Manual &amp; Local API Reference</p>
        <h1 className="display-h1 mt-2 text-4xl sm:text-5xl">Docs</h1>
        <p className="mt-4 text-base text-sh-secondary">
          How to install Silohaus, verify proxy isolation, automate profiles over{" "}
          <code className="mono text-sm text-sh-ink">127.0.0.1:58888</code>, and get help at{" "}
          <a className="text-sh-link hover:underline" href={CONTACT_MAILTO}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
          <a href="#quick-start" className="sh-btn-secondary text-xs min-h-9 px-3">
            Quick start
          </a>
          <a href="#proxy-verification" className="sh-btn-secondary text-xs min-h-9 px-3">
            Proxy &amp; DNS gate
          </a>
          <a href="#automation-api" className="sh-btn-secondary text-xs min-h-9 px-3">
            Automation API
          </a>
          <a href="#faq" className="sh-btn-secondary text-xs min-h-9 px-3">
            FAQ (12)
          </a>
        </nav>
      </div>

      <section id="quick-start" className="border-t border-sh-line pt-10">
        <h2 className="section-h2 text-2xl sm:text-3xl">Quick start</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            "Subscribe to Pro or Business and sign in inside the desktop app with your subscription email.",
            "Install the macOS DMG/ZIP or Windows Setup EXE after comparing the SHA-256 checksum.",
            "Create a profile, choose a template and fingerprint settings, and attach your HTTP or SOCKS5 proxy.",
            "Launch the profile. Silohaus runs the IP, DNS, and WebRTC gate before opening the Chromium 148 window.",
          ].map((step, idx) => (
            <li key={step} className="rounded-lg border border-sh-line bg-sh-surface p-5">
              <span className="mono text-xs text-sh-muted">Step 0{idx + 1}</span>
              <p className="mt-2 text-sm leading-relaxed text-sh-secondary">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="proxy-verification" className="border-t border-sh-line pt-10">
        <h2 className="section-h2 text-2xl sm:text-3xl">Proxy and DNS verification</h2>
        <div className="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-sh-secondary sm:text-base">
          <p>
            Every profile with a proxy runs a pre-launch check before the browser window opens. Silohaus verifies that
            the exit IP matches the configured proxy, DNS resolves through the proxy path, and WebRTC does not leak
            local interfaces.
          </p>
          <p>
            With a proxy, hostnames are not resolved on this computer, and unproxied WebRTC UDP is blocked unless you
            turn that off. A running profile is rechecked on the interval in Settings. The default is 5 minutes. If
            that later check fails, the row goes red and the local forwarder fails closed.
          </p>
        </div>
      </section>

      <section id="automation-api" className="border-t border-sh-line pt-10">
        <h2 className="section-h2 text-2xl sm:text-3xl">Automation API</h2>
        <div className="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-sh-secondary sm:text-base">
          <p>
            The API listens on <code className="mono text-sh-ink">127.0.0.1</code>, port{" "}
            <code className="mono text-sh-ink">58888</code>, while the desktop app is running. Change the port in
            Settings if 58888 is taken. Send <code className="mono text-sh-ink">Authorization: Bearer</code> with the
            token from Settings, or the header <code className="mono text-sh-ink">X-Silohaus-Token</code>. There is no
            cloud token on this port. Do not tunnel it.
          </p>
          <p>
            A start that fails the same IP, DNS, and WebRTC gate used by the window does not return a browser endpoint.
          </p>
        </div>

        <ul className="mt-6 divide-y divide-sh-line rounded-lg border border-sh-line bg-sh-surface">
          {API_ROUTES.map((route) => (
            <li key={`${route.method} ${route.path}`} className="p-4 sm:p-5">
              <p className="mono text-sm font-medium text-sh-ink">
                {route.method} {route.path}
              </p>
              <p className="mt-1.5 text-sm text-sh-secondary">{route.detail}</p>
            </li>
          ))}
        </ul>

        <pre className="mono mt-5 overflow-x-auto rounded-lg border border-sh-line bg-sh-surface p-4 text-xs text-sh-ink sm:text-sm">
          <code>
            curl -s http://127.0.0.1:58888/api/version -H &quot;Authorization: Bearer &lt;token from Settings&gt;&quot;
          </code>
        </pre>
      </section>

      <section id="faq" className="border-t border-sh-line pt-10">
        <h2 className="section-h2 text-2xl sm:text-3xl">FAQ</h2>
        <div className="mt-6 divide-y divide-sh-line border-y border-sh-line">
          {FAQS.map((faq, idx) => {
            const expanded = openFaq === idx;
            return (
              <article key={faq.question}>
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
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
