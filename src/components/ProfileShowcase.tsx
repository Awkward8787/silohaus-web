import { useState } from "react";

interface SampleRow {
  name: string;
  proxy: string;
  exitIp: string;
  badge: "live" | "check" | "halt";
  badgeLabel: string;
  detail: string;
}

const ROWS: SampleRow[] = [
  {
    name: "qa-storefront",
    proxy: "socks5://203.0.113.10:1080",
    exitIp: "203.0.113.10",
    badge: "live",
    badgeLabel: "Proxy Live",
    detail: "Exit IP 203.0.113.10. DNS passed. Unproxied WebRTC UDP is blocked. These addresses are documentation ranges from RFC 5737, not a customer network.",
  },
  {
    name: "research-dns",
    proxy: "https://198.51.100.24:443",
    exitIp: "—",
    badge: "check",
    badgeLabel: "Checking",
    detail: "The proxy check is still running. The profile window has not opened.",
  },
  {
    name: "client-review",
    proxy: "socks5://192.0.2.55:1080",
    exitIp: "halted",
    badge: "halt",
    badgeLabel: "Halted",
    detail: "DNS leaked to this computer. Launch stayed closed, and traffic was not sent from the direct IP.",
  },
];

const BADGE_CLASS = {
  live: "badge-live",
  check: "badge-check",
  halt: "badge-halt",
} as const;

export function ProfileShowcase() {
  const [selected, setSelected] = useState(0);
  const row = ROWS[selected];
  return (
    <figure className="min-w-0 max-w-full overflow-hidden border border-[#1E2636] bg-[#0A0C10] text-[#F2F5FA]">
      <figcaption className="border-b border-[#1E2636] px-4 py-3 text-sm text-[#B8C4D9]">
        Illustration of the Silohaus profile table. Select a row to read the check. Status colors match the app: emerald for a live proxy, amber while a check runs, crimson when launch is halted.
      </figcaption>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="text-[#8B98AE]">
            <tr>
              <th className="px-4 py-2 font-medium">Profile</th>
              <th className="px-4 py-2 font-medium">Proxy</th>
              <th className="px-4 py-2 font-medium">Exit IP</th>
              <th className="px-4 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((item, index) => (
              <tr key={item.name} className={index === selected ? "bg-[#121722]" : undefined}>
                <td className="px-4 py-2">
                  <button
                    type="button"
                    className="min-h-11 text-left"
                    aria-pressed={index === selected}
                    onClick={() => setSelected(index)}
                  >
                    {item.name}
                  </button>
                </td>
                <td className="mono px-4 py-2 text-[#B8C4D9]">{item.proxy}</td>
                <td className="mono px-4 py-2">{item.exitIp}</td>
                <td className="px-4 py-2">
                  <span className={BADGE_CLASS[item.badge]}>{item.badgeLabel}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-[#1E2636] px-4 py-3 text-sm text-[#B8C4D9]">{row.detail}</p>
    </figure>
  );
}
