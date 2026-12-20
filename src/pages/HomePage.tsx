import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "react-router-dom";
import { ProfileShowcase } from "../components/ProfileShowcase";
import { COMPARE_ROWS, FEATURES, OCTO_SOURCE } from "../content/site";
import { usePageTitle } from "./usePageTitle";

export function HomePage() {
  usePageTitle("Silohaus");
  return (
    <div className="space-y-20">
      <section className="grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="min-w-0">
          <p className="mono text-sm text-sh-link">Mac and Windows</p>
          <Heading level={1} className="mt-3 max-w-xl text-4xl leading-tight md:text-5xl">
            Silohaus keeps each profile on this computer.
          </Heading>
          <Text className="mt-5 max-w-xl text-sh-secondary">
            Silohaus is a local-first isolated multi-profile browser for Mac and Windows. You get unlimited local
            profiles and proxies, a fail-closed IP, DNS, and WebRTC check before every launch, and local encrypted
            storage for proxy credentials and saved cookies. Subscription updates cover the Mac and Windows apps.
          </Text>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/pricing" className="inline-flex min-h-11 items-center bg-sh-cobalt px-4 font-medium text-[#0A0C10]">
              View Plans
            </Link>
            <Link
              to="/download"
              className="inline-flex min-h-11 items-center border border-sh-line-strong px-4 text-sh-ink"
            >
              Download for Mac & Windows
            </Link>
          </div>
        </div>
        <ProfileShowcase />
      </section>

      <section id="features">
        <Heading level={2}>What the app actually does</Heading>
        <div className="mt-6 grid gap-px border border-sh-line bg-sh-line md:grid-cols-2">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.title}
              className={`bg-sh-surface p-5 ${index === FEATURES.length - 1 ? "md:col-span-2" : ""}`}
            >
              <p className="mono text-sm text-sh-link">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-medium">{feature.title}</h3>
              <p className="mt-2 text-sh-secondary">{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <Heading level={2}>Silohaus and Octo Browser</Heading>
        <p className="mt-3 max-w-3xl text-sh-secondary">
          Both products run many browser profiles. Silohaus Pro and Business do not cap local profiles or local
          proxies. Octo Browser sells capped tiers. The numbers below are Octo’s published monthly caps, not a
          benchmark we ran.
        </p>
        <div className="mt-6 max-w-full overflow-x-auto border border-sh-line">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <caption className="sr-only">Silohaus plans compared with published Octo Browser tiers</caption>
            <thead className="bg-sh-surface text-sh-muted">
              <tr>
                <th className="sticky left-0 bg-sh-surface px-4 py-3 font-medium"> </th>
                <th className="px-4 py-3 font-medium">Silohaus Pro</th>
                <th className="px-4 py-3 font-medium">Silohaus Business</th>
                <th className="px-4 py-3 font-medium">Octo Browser</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.label} className="border-t border-sh-line align-top">
                  <th className="sticky left-0 bg-sh-canvas px-4 py-3 font-medium">{row.label}</th>
                  <td className="px-4 py-3 text-sh-secondary">{row.pro}</td>
                  <td className="px-4 py-3 text-sh-secondary">{row.business}</td>
                  <td className="px-4 py-3 text-sh-secondary">{row.octo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-sh-muted">{OCTO_SOURCE}</p>
      </section>

      <section className="border border-sh-line bg-sh-surface p-6">
        <Heading level={2}>Paid subscriptions only</Heading>
        <p className="mt-3 max-w-2xl text-sh-secondary">
          Pro is $12 a month. Business is $29 a month. There is no free plan on this site. Annual billing and Bitcoin
          pricing are on the pricing page.
        </p>
        <Link to="/pricing" className="mt-5 inline-flex min-h-11 items-center text-sh-link">
          View plans
        </Link>
      </section>
    </div>
  );
}
