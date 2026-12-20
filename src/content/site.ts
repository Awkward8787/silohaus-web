export interface Feature {
  title: string;
  body: string;
}

export const FEATURES: Feature[] = [
  {
    title: "Isolated Chromium engine per profile",
    body: "Each profile is its own Chromium process, with its own cookies, proxy, and fingerprint seed. Silohaus launches a patched Chromium build. It does not drive the Chrome or Edge already installed on the computer.",
  },
  {
    title: "HTTP, HTTPS, SOCKS4, SOCKS5, and rotating exits",
    body: "Save as many proxies as you need and paste the usual host:port:user:pass form. Silohaus does not sell proxy traffic. When a provider rotates the exit IP, the next check shows the new address. The default recheck interval is 5 minutes.",
  },
  {
    title: "Pre-launch IP, DNS, and WebRTC gate",
    body: "The default guard is fail-closed. A profile window stays shut when no proxy is assigned, the exit IP matches this computer, DNS leaks or cannot be checked, or the check does not finish. Warn mode can ask before launching. Block mode cannot be clicked past.",
  },
  {
    title: "Keychain-encrypted proxy credentials",
    body: "Proxy passwords and saved cookies are encrypted with the operating system keychain when Electron safeStorage is available, and with a local AES-256-GCM key file when it is not. A profile password locks cookie export. It does not encrypt the Chromium profile folder.",
  },
  {
    title: "Cookie JSON and Netscape import and export",
    body: "Move cookies in JSON or Netscape format. Export stays locked while a profile password is set.",
  },
  {
    title: "Local automation API on 127.0.0.1:58888",
    body: "The desktop app listens on 127.0.0.1, port 58888 by default. Calls need the bearer token from Settings. A successful start returns a ws_endpoint for Playwright. The port is not opened to the network.",
  },
  {
    title: "Automatic updates for Mac and Windows",
    body: "An active subscription includes Mac and Windows application updates. Current installers are files you download. They are unsigned, so Gatekeeper and SmartScreen ask you to confirm the first open. The desktop app does not yet install updates silently in the background.",
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: "Is there a free plan?",
    answer:
      "No. silohaus.online sells Pro and Business only. The public desktop source is available under the GNU Affero General Public License v3.0. A subscription is the paid license for the packaged Mac and Windows apps, updates, and support.",
  },
  {
    question: "Where are profiles, cookies, and proxies stored?",
    answer:
      "On the computer running Silohaus, in the app user-data folder: a silohaus.sqlite database and one directory per Chromium profile. Profile contents are not uploaded to Silohaus.",
  },
  {
    question: "What does the license server store?",
    answer:
      "The license server stores the subscription email, subscription status, the billing provider reference from Square or OpenNode, and a device activation ID for that install. It does not store profile cookies, proxy passwords, or browsing history.",
  },
  {
    question: "What happens when a proxy, DNS, or WebRTC check fails?",
    answer:
      "With the default block guard, the profile does not launch, and a running forwarder stops sending traffic from this computer. A failed check is not treated as a pass. You can switch a profile to warn mode if you want a prompt instead. Block mode stays closed.",
  },
  {
    question: "Which proxy protocols work, and do you sell proxy traffic?",
    answer:
      "HTTP, HTTPS, SOCKS4, and SOCKS5. You bring the proxies. Silohaus does not operate a proxy shop and does not include proxy bandwidth in the subscription.",
  },
  {
    question: "What happens when a provider rotates the exit IP?",
    answer:
      "The next proxy check records the new exit IP, place, ISP, ASN, timezone, and latency. If that check fails, times out, or the exit matches your direct connection, the guard treats it as a failure.",
  },
  {
    question: "How many computers does a subscription cover?",
    answer:
      "Pro activates 1 computer. Business activates up to 5 computers and includes a commercial license for client and agency work. Business is not a shared team inbox inside the app. Profiles stay on each computer.",
  },
  {
    question: "How do card and Bitcoin renewals differ?",
    answer:
      "Card subscriptions are billed by Square and renew until you cancel. Bitcoin and Lightning payments are push payments through OpenNode. We do not store a card for those, and we do not pull the next payment. You pay the next invoice if you want the license to continue. Bitcoin prices are 10% below the card price.",
  },
  {
    question: "How do I cancel or ask for a refund?",
    answer:
      "Email info@silohaus.online from the subscription address. Ask to cancel a Square renewal before the next charge date. Ask for a refund within 7 days of the charge, and include the plan, amount, and date. The refund policy at /refunds is the full rule.",
  },
  {
    question: "Is there an iOS app?",
    answer:
      "Not yet. The iOS companion is coming soon. There is no TestFlight link and no App Store listing. Mac and Windows are the packaged downloads.",
  },
  {
    question: "How do I call the local automation API?",
    answer:
      "While the desktop app is running, call http://127.0.0.1:58888 with Authorization: Bearer and the token from Settings, or the X-Silohaus-Token header. Start returns ws_endpoint. The same launch gate applies: a profile that fails its check is not started.",
  },
  {
    question: "Are the Mac and Windows installers code-signed?",
    answer:
      "No. Current installers are unsigned. macOS Gatekeeper asks you to open the app from the Finder context menu the first time. Windows SmartScreen shows a warning. Signing needs paid certificates and is not part of the current desktop release.",
  },
];

export interface ApiRoute {
  method: string;
  path: string;
  detail: string;
}

export const API_ROUTES: ApiRoute[] = [
  { method: "GET", path: "/api/version", detail: "Returns the running app version. Requires the API token." },
  { method: "GET", path: "/api/profiles/active", detail: "Lists profiles currently launched on this computer." },
  { method: "POST", path: "/api/profiles/start", detail: "Body { uuid }. On success, returns ws_endpoint for Playwright connectOverCDP." },
  { method: "POST", path: "/api/profiles/stop", detail: "Stops a running profile." },
  { method: "POST", path: "/api/profiles/one-time", detail: "Creates a profile, starts it, and moves it to trash when it stops." },
  { method: "POST", path: "/api/proxies/check", detail: "Body { uuid } or { proxy } such as socks5://user:pass@host:1080." },
  {
    method: "GET",
    path: "/fingerprint/<id>?k=<launch-key>",
    detail: "In-browser check page. It uses the per-launch key, not the API token.",
  },
];

export interface CompareRow {
  label: string;
  pro: string;
  business: string;
  octo: string;
}

export const COMPARE_ROWS: CompareRow[] = [
  {
    label: "Published monthly price",
    pro: "$12",
    business: "$29",
    octo: "Lite €10, Starter €29, Base €79, Team €169, Advanced €329",
  },
  {
    label: "Profiles included",
    pro: "Unlimited local profiles",
    business: "Unlimited local profiles",
    octo: "Lite 3, Starter 10 (max 30), Base 100 (max 200), Team 350 (max 600), Advanced 1,200 (max 100,000)",
  },
  {
    label: "Saved personal proxies",
    pro: "Unlimited on this computer",
    business: "Unlimited on this computer",
    octo: "Lite 10, Starter 50, Base 500, Team 1,500, Advanced 20,000",
  },
  {
    label: "Where profile data lives",
    pro: "On this computer",
    business: "On this computer",
    octo: "Octo account, including profile transfer on Base and above",
  },
  {
    label: "Computers or seats",
    pro: "1 computer",
    business: "Up to 5 computers",
    octo: "Lite, Starter, and Base have 0 extra team seats. Team includes 3. Advanced includes 8.",
  },
  {
    label: "Proxy traffic",
    pro: "Not sold. Bring your own.",
    business: "Not sold. Bring your own.",
    octo: "Not included. Proxy Shop traffic is purchased separately.",
  },
  {
    label: "Automation API",
    pro: "Included. 127.0.0.1:58888",
    business: "Included. 127.0.0.1:58888",
    octo: "Not on Lite or Starter. Included from Base upward, with published RPM and RPH caps.",
  },
  {
    label: "Launch check",
    pro: "Fail-closed IP, DNS, and WebRTC gate by default",
    business: "Fail-closed IP, DNS, and WebRTC gate by default",
    octo: "Octo publishes its own proxy and profile tools. This row is Silohaus behavior, not a claim about Octo’s checker.",
  },
];

export const OCTO_SOURCE =
  "Octo Browser figures are the published monthly caps on octobrowser.net/pricing and docs.octobrowser.net as of 20 December 2026. Octo prices are in euros. Silohaus prices are in US dollars. Octo can change those plans.";
