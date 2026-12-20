import { Heading } from "@astryxdesign/core/Heading";
import { API_ROUTES, FAQS } from "../content/site";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/contact";
import { usePageTitle } from "./usePageTitle";

export function DocsPage() {
  usePageTitle("Docs");
  return (
    <div className="max-w-3xl space-y-12">
      <div>
        <Heading level={1}>Docs</Heading>
        <p className="mt-4 text-sh-secondary">
          Install the app, activate the license, add a proxy, read the check, then launch. Questions go to{" "}
          <a className="text-sh-link" href={CONTACT_MAILTO}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
      <section>
        <Heading level={2}>Quick start</Heading>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sh-secondary">
          <li>Subscribe on the pricing page. Keep the license email.</li>
          <li>Download the macOS DMG or ZIP, or the Windows Setup EXE.</li>
          <li>Install it. The build is unsigned, so confirm Gatekeeper or SmartScreen on the first open. Compare the SHA-256 before you do.</li>
          <li>Open Silohaus and activate the license from the subscription email.</li>
          <li>Add a proxy: HTTP, HTTPS, SOCKS4, or SOCKS5. Paste host:port:user:pass if that is the form you have.</li>
          <li>Run the check. Read the exit IP, the DNS verdict, and the WebRTC result.</li>
          <li>Launch. With the default block guard, the window stays closed until the check passes.</li>
        </ol>
      </section>
      <section>
        <Heading level={2}>Proxy and DNS verification</Heading>
        <div className="mt-3 space-y-3 text-sh-secondary">
          <p>
            The checker runs on this computer, through the profile proxy. It queries https://edns.ip-api.com/json and can fall back to bash.ws. The result stores the exit IP, place, ISP, ASN, timezone, and latency.
          </p>
          <p>
            A direct-IP match, a DNS leak, a DNS warning, an unreachable endpoint, a timeout, an authentication failure, or a connection refusal is not a pass. The default guard then keeps the launch closed. Warn mode asks first. Block mode does not.
          </p>
          <p>
            With a proxy, hostnames are not resolved on this computer, and unproxied WebRTC UDP is blocked unless you turn that off. A running profile is rechecked on the interval in Settings. The default is 5 minutes. If that later check fails, the row goes red and the local forwarder fails closed.
          </p>
        </div>
      </section>
      <section>
        <Heading level={2}>Automation API</Heading>
        <div className="mt-3 space-y-3 text-sh-secondary">
          <p>
            The API listens on 127.0.0.1, port 58888, while the desktop app is running. Change the port in Settings if 58888 is taken. Send Authorization: Bearer with the token from Settings, or the header X-Silohaus-Token. There is no cloud token on this port. Do not tunnel it.
          </p>
          <p>A start that fails the same IP, DNS, and WebRTC gate used by the window does not return a browser endpoint.</p>
        </div>
        <ul className="mt-4 space-y-3">
          {API_ROUTES.map((route) => (
            <li key={`${route.method} ${route.path}`} className="border border-sh-line p-4">
              <p className="mono text-sm">
                {route.method} {route.path}
              </p>
              <p className="mt-2 text-sh-secondary">{route.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mono mt-4 text-sm text-sh-muted">
          curl -s http://127.0.0.1:58888/api/version -H &quot;Authorization: Bearer &lt;token from Settings&gt;&quot;
        </p>
      </section>
      <section>
        <Heading level={2}>FAQ</Heading>
        <div className="mt-4 space-y-6">
          {FAQS.map((faq) => (
            <article key={faq.question}>
              <h3 className="text-lg font-medium">{faq.question}</h3>
              <p className="mt-2 text-sh-secondary">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
