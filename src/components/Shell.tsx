import { Button } from "@astryxdesign/core/Button";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/contact";
import { useColorMode } from "../theme-context";

const NAV = [
  { to: "/#features", label: "Features" },
  { to: "/security", label: "Security" },
  { to: "/pricing", label: "Pricing" },
  { to: "/download", label: "Download" },
  { to: "/docs", label: "Docs" },
];

const LEGAL = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Service" },
  { to: "/refunds", label: "Refunds" },
  { to: "/acceptable-use", label: "Acceptable Use" },
  { to: "/security", label: "Security" },
];

function LegalMenu() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={root}>
      <button
        type="button"
        className="inline-flex min-h-11 items-center px-2 text-sh-secondary"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        Legal
      </button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Legal"
          className="absolute right-0 z-30 mt-2 min-w-56 border border-sh-line bg-sh-surface p-1 shadow-none"
        >
          {LEGAL.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              role="menuitem"
              className="block min-h-11 px-3 py-2 text-sh-ink"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { mode, setMode } = useColorMode();
  return (
    <div className="min-h-screen overflow-x-clip bg-sh-canvas text-sh-ink">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="sticky top-0 z-20 border-b border-sh-line bg-sh-canvas">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
          <Link to="/" className="inline-flex min-h-11 items-center gap-3 pr-2">
            <img src="/silohaus-icon.svg" alt="" width={36} height={36} />
            <span className="text-lg font-medium tracking-tight">Silohaus</span>
          </Link>
          <nav aria-label="Primary" className="flex flex-1 flex-wrap items-center gap-x-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="inline-flex min-h-11 items-center px-2 text-sh-secondary"
              >
                {item.label}
              </NavLink>
            ))}
            <LegalMenu />
          </nav>
          <div className="flex items-center gap-2">
            <Button
              label={mode === "dark" ? "Light mode" : "Dark mode"}
              variant="secondary"
              size="lg"
              className="!min-h-11"
              onClick={() => setMode(mode === "dark" ? "light" : "dark")}
            />
            <Link
              to="/pricing"
              className="inline-flex min-h-11 items-center bg-sh-cobalt px-4 font-medium text-[#0A0C10]"
            >
              Subscribe
            </Link>
          </div>
        </div>
      </header>
      <main id="content" className="mx-auto min-w-0 max-w-6xl px-5 py-12">
        {children}
      </main>
      <footer className="border-t border-sh-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-medium">Silohaus</p>
            <p className="mt-2 max-w-sm text-sh-secondary">
              Local-first multi-profile browser for Mac and Windows. Profiles stay on the computer that runs the app.
            </p>
            <p className="mt-3">
              <a className="inline-flex min-h-11 items-center text-sh-link" href={CONTACT_MAILTO}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <div>
            <p className="text-sm text-sh-muted">Product</p>
            <ul className="mt-2 space-y-1">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link className="inline-flex min-h-11 items-center text-sh-secondary" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm text-sh-muted">Legal</p>
            <ul className="mt-2 space-y-1">
              {LEGAL.map((item) => (
                <li key={item.to}>
                  <Link className="inline-flex min-h-11 items-center text-sh-secondary" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-5 pb-8 text-sm text-sh-muted">
          <p>© 2026 Silohaus contributors</p>
          <a className="inline-flex min-h-11 items-center text-sh-link" href="https://github.com/Awkward8787/Silohaus">
            Desktop source, AGPL-3.0
          </a>
          <a
            className="inline-flex min-h-11 items-center text-sh-link"
            href="https://github.com/Awkward8787/silohaus-web/blob/main/LICENSE"
          >
            Website license, AGPL-3.0
          </a>
        </div>
      </footer>
    </div>
  );
}
