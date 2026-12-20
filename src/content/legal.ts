import { CONTACT_EMAIL } from "../lib/contact";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDoc {
  path: string;
  title: string;
  kicker: string;
  sections: LegalSection[];
}

const updated = "20 December 2026";

export const LEGAL_DOCS: LegalDoc[] = [
  {
    path: "/privacy",
    title: "Privacy Policy",
    kicker: `Effective ${updated}`,
    sections: [
      {
        heading: "Who this policy covers",
        paragraphs: [
          "This policy describes silohaus.online and the Silohaus license server. Silohaus is the name on the product. The contact for privacy requests is info@silohaus.online. We do not publish a street address because we do not collect one from you.",
          "The desktop app and this website do different jobs. The website sells subscriptions and explains the product. The desktop app stores profiles on the computer where you install it.",
        ],
      },
      {
        heading: "What this website collects",
        paragraphs: [
          "The pages themselves do not require an account. Checkout asks for the email address that should receive the license. We store the theme choice in localStorage on your browser under the key silohaus-theme. That value stays on your device. We do not set a tracking cookie, and this site does not load a third-party analytics script.",
          "Server logs at the host may record IP address, user agent, and the URL requested, as ordinary web hosting logs do. We use those logs to operate and secure the site, not to build an advertising profile.",
        ],
      },
      {
        heading: "What the desktop app stores on your computer",
        paragraphs: [
          "Profiles, cookies, proxies, fingerprints, tags, folders, templates, extensions, and settings live in the app user-data folder. That includes silohaus.sqlite and one directory per Chromium profile. Trash keeps deleted profiles for 72 hours by default, and you can change that interval.",
          "Proxy passwords and saved cookies are encrypted with the operating system keychain when Electron safeStorage is available, and with a local AES-256-GCM key file (mode 0600) when it is not. Ciphertext is prefixed so either format can be read. A profile password locks cookie export. It does not encrypt the Chromium profile folder. We cannot read that folder from our servers, and we cannot delete it remotely.",
        ],
      },
      {
        heading: "What the license server stores",
        paragraphs: [
          "The license server stores the subscription email, the subscription status, the billing provider reference, and a device activation ID generated for that install. The device activation ID counts computers against the plan. It is not a copy of your profile list.",
          "We do not ask the license server to store cookies, proxy passwords, browsing history, or the contents of a Chromium profile.",
        ],
      },
      {
        heading: "Payments",
        paragraphs: [
          "Card payments are processed by Square. Bitcoin and Lightning payments are processed by OpenNode. You enter payment details on the processor’s checkout, not on a Silohaus card form. We receive a provider reference and the payment status. We do not store a full card number or a Bitcoin private key.",
          "Square’s and OpenNode’s own privacy notices cover what those companies do with payment data.",
        ],
      },
      {
        heading: "IP, DNS, and WebRTC checks",
        paragraphs: [
          "Those checks run from the desktop app on your computer, through the proxy assigned to the profile. The checker queries https://edns.ip-api.com/json and can fall back to bash.ws. A resolver that matches this computer’s direct IP is treated as a leak. If the endpoint cannot be reached, the result is unreachable, not a pass.",
          "The website does not send your profile traffic to those endpoints. The check is how the app decides whether a launch is allowed.",
        ],
      },
      {
        heading: "How long we keep license records",
        paragraphs: [
          "We keep the subscription email, status, billing reference, and device activation ID while the subscription is active, and afterward for as long as tax, accounting, and payment disputes require. Email info@silohaus.online if you want to know what is still stored for your address.",
        ],
      },
      {
        heading: "Your requests",
        paragraphs: [
          `Email ${CONTACT_EMAIL} to ask for a copy of the license-server record, a correction, or deletion of that record. We will honor requests that applicable law requires, including requests from the EEA and the UK where those laws apply to us. Deleting the license record does not delete profiles on your computer. You delete those in the app.`,
          "We do not sell personal information. We do not share the license record with advertisers.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "The subscription is for adults using a multi-profile desktop browser. We do not knowingly collect information from children. If you believe a child’s email was used to subscribe, email info@silohaus.online and we will delete that license record.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "If we change this policy, we will update the effective date on this page. Continued use of the website after that date is how you see the new text. Material changes to what the license server stores will be described on this page before they start.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `Privacy questions and requests go to ${CONTACT_EMAIL}. That is the same address used for support, billing, legal, refunds, and security reports.`,
        ],
      },
    ],
  },
  {
    path: "/terms",
    title: "Terms of Service",
    kicker: `Effective ${updated}`,
    sections: [
      {
        heading: "Agreement",
        paragraphs: [
          "These terms are the agreement for silohaus.online and for a Silohaus subscription. By paying for Pro or Business, you agree to these terms, the refund policy, and the acceptable use policy. If you do not agree, do not subscribe.",
        ],
      },
      {
        heading: "Subscriptions",
        paragraphs: [
          "Subscriptions are paid. Pro and Business are the only plans sold on this site. Pro is $12 per month or $115 per year by card. Business is $29 per month or $278 per year by card. Annual prices are the published yearly amounts, about 20% below twelve monthly card payments. Bitcoin and Lightning are an extra 10% off the card price for the same plan and interval: Pro $10.80 per month or $103.50 per year, Business $26.10 per month or $250.20 per year.",
          "Prices are in US dollars. A price change applies to new purchases and to renewals that start after we publish the new price on the pricing page. The period you have already paid for keeps the price you paid.",
        ],
      },
      {
        heading: "License",
        paragraphs: [
          "A Pro subscription licenses the packaged Mac and Windows apps for 1 computer, with email support, while the subscription is active. A Business subscription licenses those apps for up to 5 computers, with priority support, and adds a commercial license for client and agency work. Priority support means we read Business mail before Pro mail. We do not publish a response-time promise.",
          "The license is for the person or organization that paid. It is not a transfer of the copyright in Silohaus. You may not rent the subscription, share one Pro activation across a staff, or strip the license check out of a build and redistribute that build as a paid product of your own.",
        ],
      },
      {
        heading: "Source code",
        paragraphs: [
          "The public desktop source and this website are licensed under the GNU Affero General Public License version 3.0. A subscription is a separate paid license for the packaged apps, updates, and support. The Business commercial license is an additional permission for client and agency work on up to 5 computers. It does not remove AGPL obligations that apply if you modify the public source and run that modified source as a network service.",
        ],
      },
      {
        heading: "Activation, expiry, and suspension",
        paragraphs: [
          "The license server issues an Ed25519-signed token. The desktop app can verify that signature offline. Each token expires. A person at Silohaus can suspend a subscription or refuse a renewal for nonpayment, for a breach of the acceptable use policy, or to stop abuse. That is a manual control on the license server.",
          "Suspension stops the next token. A token already on an offline computer can still be checked until it expires. We do not remotely delete profiles, cookies, or proxies from your disk.",
        ],
      },
      {
        heading: "Renewals",
        paragraphs: [
          "Card subscriptions renew through Square until you cancel. Email info@silohaus.online from the subscription address to cancel the next renewal. Cancel before the renewal date if you do not want the next charge.",
          "Bitcoin and Lightning payments are push payments through OpenNode. We do not keep a card on file for them, and we do not pull the next payment. Before the paid period ends we email an invoice to the subscription address. If you do not pay it, the license is not renewed. Access continues through the time you have already paid for.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: [
          "Use of the app and the subscription is subject to the acceptable use policy at /acceptable-use. Fraud, unauthorized access, and illegal activity are grounds for suspension.",
        ],
      },
      {
        heading: "Updates and installers",
        paragraphs: [
          "An active subscription includes Mac and Windows application updates. Current installers are unsigned files you download. macOS Gatekeeper and Windows SmartScreen will warn on first open. We do not promise a particular Chromium version on a particular day. The desktop repository pins the engine it ships.",
        ],
      },
      {
        heading: "Warranty and liability",
        paragraphs: [
          "The website, the license server, and the desktop builds are provided as available. A proxy can fail, a check endpoint can be unreachable, and an unsigned installer can be blocked by the operating system. We do not warrant that a profile will pass a third party’s detection, that a proxy provider will rotate, or that the service will be uninterrupted.",
          "To the extent the law allows, Silohaus is not liable for lost profits, lost data on your computer, or indirect damages. Our total liability for a claim about a subscription is limited to the amount you paid us for that subscription in the three months before the claim. Some jurisdictions do not allow these limits. In those places, the limit applies only as far as the law allows. We do not exclude liability that cannot legally be excluded.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of the State of Georgia, USA, without regard to conflict-of-law rules. Courts located in Georgia are the venue for disputes, except where applicable law gives you a non-waivable right to a different venue.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `Questions about these terms go to ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
  {
    path: "/refunds",
    title: "Refund and cancellation policy",
    kicker: `Effective ${updated}`,
    sections: [
      {
        heading: "The 7-day window",
        paragraphs: [
          "You can ask for a refund within 7 days of the charge. Email info@silohaus.online from the subscription address and include the plan, the amount, the date, and whether the charge was a card or Bitcoin payment. We refund the amount we received for that charge.",
          "Card refunds go back through Square to the card that paid. Bitcoin refunds are sent to a wallet address you give us. A fee that the Bitcoin or Lightning network charges to move that refund is a network fee, not an extra Silohaus fee. We do not add a handling fee of our own.",
        ],
      },
      {
        heading: "Card renewals through Square",
        paragraphs: [
          "A card subscription renews through Square until you cancel. Email info@silohaus.online from the subscription address and ask to cancel card renewal. We will turn off the next Square renewal. Cancellation stops future charges. It does not by itself refund a charge that has already been made. A refund of a charge already made follows the 7-day window above.",
        ],
      },
      {
        heading: "Bitcoin and Lightning through OpenNode",
        paragraphs: [
          "Bitcoin and Lightning payments are push payments. There is no card to cancel and no automatic pull of the next invoice. You renew by paying the next invoice if you want the license to continue. If you do nothing, the paid period ends and the license is not renewed. A Bitcoin payment already received can be refunded inside the 7-day window as described above.",
        ],
      },
      {
        heading: "After 7 days",
        paragraphs: [
          "After 7 days we do not owe a refund of that charge, except where the law requires one. You can still cancel future card renewals at any time. Time you have already paid for is not shortened by a cancellation.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `Refund and cancellation mail goes to ${CONTACT_EMAIL}. Use the subscription email so we can match the Square or OpenNode payment.`,
        ],
      },
    ],
  },
  {
    path: "/acceptable-use",
    title: "Acceptable Use Policy",
    kicker: `Effective ${updated}`,
    sections: [
      {
        heading: "Allowed uses",
        paragraphs: [
          "Silohaus is a local multi-profile browser. You may use it for lawful multi-account management, quality-assurance testing of sites and apps you are allowed to test, and privacy or security research on systems you own or have written permission to test.",
          "You bring your own proxies. You are responsible for the proxy provider’s terms and for the traffic you send.",
        ],
      },
      {
        heading: "Prohibited uses",
        paragraphs: [
          "You may not use Silohaus, the subscription, or the local API for fraud, unauthorized access, or illegal activity. That includes breaking into accounts or computers you do not have permission to use, phishing, stealing credentials, distributing malware, denial-of-service attacks, and bypassing a technical control in order to commit those acts.",
          "You may not use the product to harass a person, to publish someone else’s private data without a lawful basis, or to interfere with the license server.",
        ],
      },
      {
        heading: "Research and testing",
        paragraphs: [
          "Security research is allowed against systems you own or where the owner has given you permission in writing. A research motive does not make unauthorized access acceptable. If you do not have permission, do not point a profile at that system.",
        ],
      },
      {
        heading: "Enforcement",
        paragraphs: [
          "We can suspend a subscription, refuse a renewal, or decline a refund when this policy is broken. Suspension is a license-server control. It does not delete local profiles. If the law requires us to preserve or produce a license record, we will do that and no more than the request requires.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `Report abuse of a Silohaus subscription to ${CONTACT_EMAIL}. Include the subscription email if you have it, and what happened.`,
        ],
      },
    ],
  },
  {
    path: "/security",
    title: "Security and architecture",
    kicker: `Effective ${updated}`,
    sections: [
      {
        heading: "Local profile storage",
        paragraphs: [
          "Profiles stay on the computer that runs the desktop app. The manager is Electron. Each profile window is a separate Chromium process from a patched Chromium build, not a window of the Chrome or Edge installed on the machine, and not an Electron window. The TLS stack is Chromium’s.",
          "With a proxy, Chromium is started so hostnames are not resolved on this computer. Authenticated proxies are reached through a local forwarder. The profile process is pointed at that local address.",
        ],
      },
      {
        heading: "Keychain encryption",
        paragraphs: [
          "Proxy passwords and saved cookies are encrypted with the operating system keychain when Electron safeStorage is available. When it is not, they are encrypted with AES-256-GCM and a key file stored in the user-data folder with mode 0600. A profile password locks cookie export in Silohaus. It does not encrypt the Chromium profile folder. Treat the user-data folder as sensitive and back it up only where you trust the disk.",
        ],
      },
      {
        heading: "Fail-closed launch",
        paragraphs: [
          "The default guard is fail-closed. The window does not open when the proxy is missing, the check fails, DNS leaks, DNS warns, DNS is unreachable, or the check throws. While a profile is open, a later failure turns the row red and the local forwarder keeps failing closed. WebRTC unproxied UDP is blocked unless you turn that off. You can switch the guard to warn mode, which asks before launching. Block mode has no launch-anyway path.",
        ],
      },
      {
        heading: "Local API",
        paragraphs: [
          "The automation API binds to 127.0.0.1 only. The default port is 58888 and can be changed in Settings. Routes that start or stop profiles require Authorization: Bearer or the X-Silohaus-Token header, using the token shown in Settings. The in-browser check page is a separate route protected by a per-launch key. Do not expose the port with a tunnel. Anyone who can call it on that computer can use the token you stored there.",
        ],
      },
      {
        heading: "License tokens",
        paragraphs: [
          "Subscription licenses are Ed25519-signed tokens so the app can verify them offline. Verification of a signature is not a revocation check. Revocation takes effect when the token expires or when the app can refresh it. Keep the machine that holds a token as carefully as you keep the profiles.",
        ],
      },
      {
        heading: "Installers",
        paragraphs: [
          "Current Mac and Windows installers are unsigned. Gatekeeper and SmartScreen warnings are expected. Compare the SHA-256 published with the release to the file you downloaded before you open it. We will say on the download page when a signed build exists. Until then, do not trust a download that claims to be a signed Silohaus installer from a site other than silohaus.online or the official GitHub release.",
        ],
      },
      {
        heading: "Responsible disclosure",
        paragraphs: [
          `Report a vulnerability to ${CONTACT_EMAIL}. Include a way to reproduce it, the affected build, and the impact. Give us a reasonable time to fix it before you publish the details. We do not currently run a paid bounty. Please do not exploit the issue against anyone else’s data, and do not demand payment in exchange for silence.`,
          "Out of scope: Gatekeeper and SmartScreen warnings on the unsigned build we already document, and issues that require physical access to an unlocked, logged-in computer.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `Security reports go to ${CONTACT_EMAIL}. That mailbox is also support, billing, legal, privacy, and refunds, so put “security” in the subject.`,
        ],
      },
    ],
  },
];

export function legalDoc(path: string): LegalDoc {
  const doc = LEGAL_DOCS.find((item) => item.path === path);
  if (!doc) throw new Error(`Missing legal doc for ${path}`);
  return doc;
}
