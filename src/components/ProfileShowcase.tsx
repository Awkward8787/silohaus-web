import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { prefersReducedMotion, useGlide } from "./motion";

type Badge = "live" | "check" | "halt";
type TabId = "profiles" | "fingerprint" | "api";

interface ShowcaseRow {
  id: string;
  name: string;
  proxy: string;
  exitIp: string;
  badge: Badge;
  badgeLabel: string;
  detail: string;
  engine: string;
  timezone: string;
  locale: string;
  webgl: string;
  canvas: string;
  audio: string;
  passwordLocked: boolean;
  extensions: string[];
}

const ROWS: ShowcaseRow[] = [
  {
    id: "prof-us-01",
    name: "Client Store US-East",
    proxy: "socks5 · us-east-01",
    exitIp: "198.51.100.14",
    badge: "live",
    badgeLabel: "Proxy Live",
    detail: "IP, DNS, and WebRTC checks passed through the configured SOCKS5 proxy. Chromium 148 window ready.",
    engine: "fingerprint-chromium 148",
    timezone: "America/New_York",
    locale: "en-US",
    webgl: "ANGLE (Apple, Apple M2, OpenGL 4.1)",
    canvas: "Deterministic noise (per-profile seed)",
    audio: "Normalized AudioContext",
    passwordLocked: true,
    extensions: ["uBlock Origin Lite", "React DevTools"],
  },
  {
    id: "prof-de-02",
    name: "Ad Account DE-01",
    proxy: "http · fra-res-04",
    exitIp: "203.0.113.42",
    badge: "check",
    badgeLabel: "Checking",
    detail: "Running pre-launch IP, DNS, and WebRTC leak gate before opening the isolated browser window.",
    engine: "fingerprint-chromium 148",
    timezone: "Europe/Berlin",
    locale: "de-DE",
    webgl: "ANGLE (Intel, Intel Iris Xe, Direct3D11)",
    canvas: "Deterministic noise (per-profile seed)",
    audio: "Normalized AudioContext",
    passwordLocked: true,
    extensions: ["Meta Pixel Helper"],
  },
  {
    id: "prof-uk-03",
    name: "QA Staging UK",
    proxy: "socks5 · lon-isp-02",
    exitIp: "Blocked",
    badge: "halt",
    badgeLabel: "Halted",
    detail: "Proxy unreachable or DNS mismatch detected. Launch failed closed so the real machine IP never leaks.",
    engine: "fingerprint-chromium 148",
    timezone: "Europe/London",
    locale: "en-GB",
    webgl: "ANGLE (Apple, Apple M2, OpenGL 4.1)",
    canvas: "Deterministic noise (per-profile seed)",
    audio: "Normalized AudioContext",
    passwordLocked: false,
    extensions: ["Cookie Inspector"],
  },
];

const API_EXAMPLES = [
  {
    id: "start",
    method: "POST",
    path: "/api/profiles/start",
    curl: `curl -s http://127.0.0.1:58888/api/profiles/start \\
  -H "Authorization: Bearer <token>" \\
  -H "Content-Type: application/json" \\
  -d '{"uuid":"prof-us-01"}'`,
    response: `{
  "uuid": "prof-us-01",
  "status": "running",
  "gate": { "ip": "pass", "dns": "pass", "webrtc": "blocked_udp" },
  "ws_endpoint": "ws://127.0.0.1:54312/devtools/browser/9a4f..."
}`,
  },
  {
    id: "check",
    method: "POST",
    path: "/api/proxies/check",
    curl: `curl -s http://127.0.0.1:58888/api/proxies/check \\
  -H "X-Silohaus-Token: <token>" \\
  -H "Content-Type: application/json" \\
  -d '{"uuid":"prof-uk-03"}'`,
    response: `{
  "uuid": "prof-uk-03",
  "ok": false,
  "action": "halted_fail_closed",
  "reason": "upstream_socks5_timeout"
}`,
  },
  {
    id: "version",
    method: "GET",
    path: "/api/version",
    curl: `curl -s http://127.0.0.1:58888/api/version \\
  -H "Authorization: Bearer <token>"`,
    response: `{
  "app": "Silohaus",
  "version": "0.1.0",
  "chromium": "148",
  "bind": "127.0.0.1:58888"
}`,
  },
];

const BADGE_CLASS: Record<Badge, string> = {
  live: "badge-live",
  check: "badge-check",
  halt: "badge-halt",
};

export function ProfileShowcase() {
  const [tab, setTab] = useState<TabId>("profiles");
  const [selected, setSelected] = useState(0);
  const [apiIdx, setApiIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [recheckStatus, setRecheckStatus] = useState("");
  const [canvasMode, setCanvasMode] = useState<"noise" | "strict">("noise");
  const [gate, setGate] = useState<"idle" | "checking" | "done">("idle");
  const [typed, setTyped] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tableWrapRef = useRef<HTMLDivElement>(null);
  const gateTimer = useRef<number | undefined>(undefined);
  const tabGlide = useGlide(tabsRef, '[aria-selected="true"]', [tab]);
  const [rowBox, setRowBox] = useState({ y: 0, h: 0, ready: false });

  useLayoutEffect(() => {
    const wrap = tableWrapRef.current;
    if (!wrap || tab !== "profiles") return;
    const measure = () => {
      const rows = wrap.querySelectorAll<HTMLTableRowElement>("tbody tr");
      const target = rows[selected];
      if (!target) return;
      setRowBox({ y: target.offsetTop, h: target.offsetHeight, ready: true });
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(wrap);
    return () => ro?.disconnect();
  }, [selected, tab]);

  useEffect(() => () => window.clearTimeout(gateTimer.current), []);

  const responseText = API_EXAMPLES[apiIdx].response;
  useEffect(() => {
    if (tab !== "api") return;
    if (prefersReducedMotion()) {
      setTyped(responseText.length);
      return;
    }
    setTyped(0);
    const step = Math.max(2, Math.ceil(responseText.length / 45));
    const id = window.setInterval(() => {
      setTyped((n) => {
        if (n + step >= responseText.length) {
          window.clearInterval(id);
          return responseText.length;
        }
        return n + step;
      });
    }, 18);
    return () => window.clearInterval(id);
  }, [tab, apiIdx, responseText]);

  const row = ROWS[selected];
  const apiSample = API_EXAMPLES[apiIdx];

  function handleRecheck() {
    if (gate === "checking") return;
    window.clearTimeout(gateTimer.current);
    setRecheckStatus("");
    if (prefersReducedMotion()) {
      setGate("done");
      setRecheckStatus(`Verified gate for ${row.name}: ${row.badgeLabel}.`);
      return;
    }
    setGate("checking");
    gateTimer.current = window.setTimeout(() => {
      setGate("done");
      setRecheckStatus(`Verified gate for ${row.name}: ${row.badgeLabel}.`);
    }, 900);
  }

  async function handleCopyCurl() {
    try {
      await navigator.clipboard?.writeText(apiSample.curl);
    } catch {
      // Clipboard may be unavailable in non-secure contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <figure className="sh-app-frame min-w-0">
      <figcaption className="sr-only">
        Illustration of the Silohaus profile table showing isolated profiles, fingerprint controls, and local REST API
      </figcaption>

      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] bg-[#161616] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="mono text-xs font-medium text-[#e5e5e5]">Silohaus Desktop</span>
          <span className="mono rounded bg-[#242424] px-1.5 py-0.5 text-[11px] text-[#a3a3a3]">v0.1.0</span>
        </div>

        <div role="tablist" aria-label="Workspace preview views" ref={tabsRef} className="app-tabs flex items-center gap-1 rounded bg-[#0b0b0b] p-0.5">
          <span
            className="app-tab-pill"
            aria-hidden="true"
            data-ready={tabGlide.ready}
            style={{ width: tabGlide.w, transform: `translate3d(${tabGlide.x}px, 0, 0)` }}
          />
          {(
            [
              { id: "profiles", label: "Profiles" },
              { id: "fingerprint", label: "Fingerprint" },
              { id: "api", label: "Local API" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`app-tab min-h-8 cursor-pointer rounded border-0 px-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                tab === item.id ? "text-white" : "bg-transparent text-[#8f8f8f] hover:text-[#d4d4d4]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Profiles table */}
      {tab === "profiles" ? (
        <div role="tabpanel" aria-label="Profiles" className="panel-enter">
          <div className="row-glide-wrap overflow-x-auto" ref={tableWrapRef}>
            <span
              className="row-glide"
              aria-hidden="true"
              data-ready={rowBox.ready}
              style={{ height: rowBox.h, transform: `translate3d(0, ${rowBox.y}px, 0)` }}
            />
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-[#262626] bg-[#141414] text-xs text-[#8f8f8f]">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Profile</th>
                  <th className="hidden px-3 py-2.5 font-medium sm:table-cell">Proxy Route</th>
                  <th className="px-3 py-2.5 font-medium">Exit IP</th>
                  <th className="px-4 py-2.5 font-medium">Launch Gate</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((item, index) => {
                  const active = index === selected;
                  return (
                    <tr
                      key={item.id}
                      className={`border-b border-[#1f1f1f] transition-colors ${active ? "" : "hover:bg-[#151515]"}`}
                    >
                      <td className="px-3 py-2.5 sm:px-4">
                        <button
                          type="button"
                          className="min-h-10 cursor-pointer border-0 bg-transparent p-0 text-left font-medium text-white"
                          aria-pressed={active}
                          onClick={() => {
                            setSelected(index);
                            setRecheckStatus("");
                            setGate("idle");
                            window.clearTimeout(gateTimer.current);
                          }}
                        >
                          <span className="block whitespace-nowrap">{item.name}</span>
                          <span className="mono block text-[11px] font-normal text-[#8f8f8f]">
                            {item.passwordLocked ? "Password locked" : "Template: Default"}
                          </span>
                        </button>
                      </td>
                      <td className="mono hidden whitespace-nowrap px-3 py-2.5 text-xs text-[#c4c4c4] sm:table-cell">{item.proxy}</td>
                      <td className="mono whitespace-nowrap px-2.5 py-2.5 text-xs text-[#e5e5e5] sm:px-3">{item.exitIp}</td>
                      <td className="px-3 py-2.5 sm:px-4">
                        <span
                          key={active && gate === "done" ? "done" : "rest"}
                          className={`${BADGE_CLASS[active && gate === "checking" ? "check" : item.badge]} ${
                            active && gate === "done" ? "badge-settle" : ""
                          }`}
                        >
                          <span className="badge-dot" aria-hidden="true" />
                          {active && gate === "checking" ? "Checking" : item.badgeLabel}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-3 bg-[#141414] px-4 py-3">
            <span className="gate-progress" data-state={gate} aria-hidden="true" />
            <p className="gate-detail min-w-0 flex-1 text-xs leading-relaxed text-[#c4c4c4]" data-checking={gate === "checking"}>
              {gate === "checking" ? "Checking IP, DNS, and WebRTC through the profile proxy…" : row.detail}
            </p>
            <button
              type="button"
              onClick={handleRecheck}
              aria-disabled={gate === "checking"}
              className="mono min-h-9 shrink-0 cursor-pointer rounded border border-[#3a3a3a] bg-[#1c1c1c] px-3 text-xs text-white transition-colors hover:border-white hover:bg-[#262626]"
            >
              Re-check gate
            </button>
          </div>
          <div role="status" aria-live="polite" className="sr-only">
            {recheckStatus}
          </div>
        </div>
      ) : null}

      {/* Tab 2: Fingerprint inspector */}
      {tab === "fingerprint" ? (
        <div role="tabpanel" aria-label="Fingerprint" className="panel-enter space-y-4 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] pb-3">
            <div>
              <p className="text-sm font-medium text-white">{row.name}</p>
              <p className="mono text-xs text-[#8f8f8f]">{row.engine} · Isolated user-data-dir</p>
            </div>
            <div className="flex items-center gap-1 rounded bg-[#0b0b0b] p-0.5">
              <button
                type="button"
                aria-pressed={canvasMode === "noise"}
                onClick={() => setCanvasMode("noise")}
                className={`min-h-8 cursor-pointer rounded px-2.5 text-xs ${
                  canvasMode === "noise" ? "bg-[#262626] text-white" : "text-[#8f8f8f]"
                }`}
              >
                Seeded Noise
              </button>
              <button
                type="button"
                aria-pressed={canvasMode === "strict"}
                onClick={() => setCanvasMode("strict")}
                className={`min-h-8 cursor-pointer rounded px-2.5 text-xs ${
                  canvasMode === "strict" ? "bg-[#262626] text-white" : "text-[#8f8f8f]"
                }`}
              >
                Strict Client Hints
              </button>
            </div>
          </div>

          <dl className="grid gap-2.5 text-xs sm:grid-cols-2">
            <div className="rounded border border-[#262626] bg-[#161616] p-3">
              <dt className="mono text-[11px] uppercase text-[#8f8f8f]">Canvas &amp; Audio</dt>
              <dd className="mt-1 text-[#e5e5e5]">
                {canvasMode === "noise" ? row.canvas : "Strict Sec-CH-UA + Canvas isolation"}
              </dd>
            </div>
            <div className="rounded border border-[#262626] bg-[#161616] p-3">
              <dt className="mono text-[11px] uppercase text-[#8f8f8f]">Timezone &amp; Locale</dt>
              <dd className="mono mt-1 text-[#e5e5e5]">
                {row.timezone} ({row.locale})
              </dd>
            </div>
            <div className="rounded border border-[#262626] bg-[#161616] p-3 sm:col-span-2">
              <dt className="mono text-[11px] uppercase text-[#8f8f8f]">WebGL &amp; Extensions</dt>
              <dd className="mono mt-1 text-[#c4c4c4]">{row.webgl}</dd>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {row.extensions.map((ext) => (
                  <span key={ext} className="rounded bg-[#242424] px-2 py-0.5 text-[11px] text-[#e5e5e5]">
                    {ext}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      ) : null}

      {/* Tab 3: Local REST API */}
      {tab === "api" ? (
        <div role="tabpanel" aria-label="Local API" className="panel-enter space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {API_EXAMPLES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={apiIdx === idx}
                  onClick={() => setApiIdx(idx)}
                  className={`mono min-h-8 cursor-pointer rounded border px-2.5 text-xs transition-colors ${
                    apiIdx === idx
                      ? "border-[#55beff] bg-[#18222e] text-white"
                      : "border-[#262626] bg-[#161616] text-[#a3a3a3] hover:text-white"
                  }`}
                >
                  {item.method} {item.path}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleCopyCurl}
              className="mono inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded border border-[#3a3a3a] bg-[#1c1c1c] px-2.5 text-xs text-white hover:border-white"
            >
              <span className="mi-glyphs" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" data-current={!copied}>
                  <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M11 3H4.5A1.5 1.5 0 0 0 3 4.5V11" stroke="currentColor" strokeWidth="1.4" />
                </svg>
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" data-current={copied}>
                  <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="#4ade80" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>{copied ? "Copied" : "Copy curl"}</span>
            </button>
          </div>

          <pre className="mono overflow-x-auto rounded border border-[#262626] bg-[#0b0b0b] p-3 text-xs leading-relaxed text-[#e5e5e5]">
            <code>{apiSample.curl}</code>
          </pre>
          <pre className="mono relative overflow-x-auto rounded border border-[#262626] bg-[#141414] p-3 text-xs leading-relaxed text-[#9ad9ff]">
            <code aria-hidden={typed < responseText.length ? "true" : undefined}>
              {responseText.slice(0, typed)}
              {typed < responseText.length ? <span className="type-caret" /> : null}
            </code>
            {typed < responseText.length ? <code className="sr-only">{responseText}</code> : null}
          </pre>
          <div role="status" aria-live="polite" className="sr-only">
            {copied ? "Curl command copied to clipboard." : ""}
          </div>
        </div>
      ) : null}

      {/* Status footer strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262626] bg-[#0e0e0e] px-4 py-2 text-[11px] text-[#8f8f8f]">
        <span className="mono">Local API: 127.0.0.1:58888</span>
        <span className="mono">Storage: Local encrypted keychain</span>
      </div>
    </figure>
  );
}
