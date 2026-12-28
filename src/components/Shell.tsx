import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/contact";
import { useColorMode } from "../theme-context";

const NAV_LINKS = [
  { to: "/pricing", label: "Pricing" },
  { to: "/download", label: "Download" },
  { to: "/docs", label: "Docs" },
];

const LEGAL_LINKS = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Service" },
  { to: "/refunds", label: "Refunds" },
  { to: "/acceptable-use", label: "Acceptable Use" },
  { to: "/security", label: "Security" },
];

export function Shell({ children }: { children: ReactNode }) {
  const { mode: theme, setMode } = useColorMode();
  const toggleTheme = () => setMode(theme === "dark" ? "light" : "dark");
  const location = useLocation();
  const [legalOpen, setLegalOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const legalRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 8);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (typeof window.scrollTo === "function") window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    setLegalOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!legalOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLegalOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (legalRef.current && !legalRef.current.contains(event.target as Node)) {
        setLegalOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [legalOpen]);

  const themeLabel = theme === "dark" ? "Light mode" : "Dark mode";

  return (
    <div className="flex min-h-[100svh] flex-col bg-sh-canvas text-sh-ink">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="sh-header sticky top-0 z-40 border-b" data-scrolled={scrolled}>
        <div className="sh-header-inner mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center gap-2.5 text-base font-semibold tracking-tight text-sh-ink no-underline"
              aria-current={location.pathname === "/" ? "page" : undefined}
            >
              <SilohausMark />
              <span>Silohaus</span>
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-5 md:flex">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="sh-nav-link"
                  aria-current={location.pathname === item.to ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}

              <div className="relative" ref={legalRef}>
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={legalOpen}
                  onClick={() => setLegalOpen((open) => !open)}
                  className="sh-nav-link gap-1 border-0 bg-transparent cursor-pointer"
                >
                  <span>Legal</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                    className={`transition-transform duration-150 ${legalOpen ? "rotate-180" : ""}`}
                  >
                    <path
                      d="M3 4.5L6 7.5L9 4.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                {legalOpen ? (
                  <div
                    role="menu"
                    aria-label="Legal"
                    className="sh-menu-popover absolute right-0 top-full mt-2 w-52 rounded-md border border-sh-line-strong bg-sh-surface p-1.5"
                  >
                    {LEGAL_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        className="flex min-h-10 items-center rounded px-3 text-sm text-sh-secondary no-underline transition-colors hover:bg-sh-surface-2 hover:text-sh-ink"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="sh-btn-ghost text-sm"
              aria-label={themeLabel}
            >
              {theme === "dark" ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.4" />
                  <path
                    d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M13.2 9.9A5.4 5.4 0 0 1 6.1 2.8a5.5 5.5 0 1 0 7.1 7.1Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              <span className="hidden sm:inline">{themeLabel}</span>
            </button>

            <Link to="/pricing" className="sh-btn-primary hidden text-sm sm:inline-flex">
              Get Silohaus
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="sh-btn-secondary px-2.5 md:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                {mobileOpen ? (
                  <path
                    d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3 5.25H15M3 9H15M3 12.75H15"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div className="mobile-drawer md:hidden" data-open={mobileOpen} inert={!mobileOpen}>
          <div className="mobile-drawer-inner">
          <div className="border-t border-sh-line bg-sh-surface px-4 py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex min-h-11 items-center rounded px-3 text-base font-medium text-sh-ink no-underline hover:bg-sh-surface-2"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-sh-line pt-2">
                <p className="mono px-3 py-1 text-xs uppercase tracking-wider text-sh-muted">Legal</p>
                {LEGAL_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="flex min-h-10 items-center rounded px-3 text-sm text-sh-secondary no-underline hover:bg-sh-surface-2 hover:text-sh-ink"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link to="/pricing" className="sh-btn-primary mt-3 w-full">
                Get Silohaus
              </Link>
            </nav>
          </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div key={location.pathname} className="route-enter">
          {children}
        </div>
      </main>

      <footer className="mt-16 border-t border-sh-line bg-sh-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-sh-ink no-underline"
            >
              <SilohausMark />
              <span>Silohaus</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-sh-secondary">
              Local-first isolated multi-profile browser for Mac and Windows. Unlimited local profiles, fail-closed
              IP/DNS/WebRTC checks, and a local automation API on 127.0.0.1.
            </p>
            <p className="mt-4 text-sm text-sh-muted">
              Support &amp; security:{" "}
              <a href={CONTACT_MAILTO} className="text-sh-link underline-offset-4 hover:underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="min-w-0">
            <p className="mono text-xs uppercase tracking-wider text-sh-muted">Product</p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sh-secondary no-underline hover:text-sh-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://github.com/Awkward8787/Silohaus/releases"
                  className="text-sh-secondary no-underline hover:text-sh-ink"
                  rel="noreferrer"
                >
                  GitHub Releases
                </a>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <p className="mono text-xs uppercase tracking-wider text-sh-muted">Policies</p>
            <ul className="mt-3 space-y-2 text-sm">
              {LEGAL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sh-secondary no-underline hover:text-sh-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-sh-line">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-sh-muted sm:px-6">
            <span>Silohaus — Desktop software for macOS &amp; Windows</span>
            <span className="mono">Ed25519 license verification · Local-first storage</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SilohausMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.75" />
      <rect x="6" y="6" width="5" height="12" rx="1" fill="currentColor" />
      <rect x="13" y="6" width="5" height="5" rx="1" fill="var(--sh-accent)" />
      <rect x="13" y="13" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
