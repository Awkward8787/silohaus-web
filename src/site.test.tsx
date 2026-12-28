import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { AppRoutes, ThemeProvider } from "./App";
import { CONTACT_EMAIL } from "./lib/contact";
import { CHECKOUT_UNAVAILABLE } from "./lib/checkout";
import { FAQS } from "./content/site";

function renderAt(path: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

const routes = [
  ["/", "Silohaus"],
  ["/pricing", "Pricing"],
  ["/checkout", "Checkout"],
  ["/download", "Download"],
  ["/docs", "Docs"],
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms of Service"],
  ["/refunds", "Refund"],
  ["/acceptable-use", "Acceptable Use"],
  ["/security", "Security"],
] as const;

describe("site routes", () => {
  it.each(routes)("renders %s", (path, heading) => {
    renderAt(path);
    expect(screen.getByRole("heading", { level: 1, name: new RegExp(heading, "i") })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: CONTACT_EMAIL }).length).toBeGreaterThan(0);
  });

  it("keeps the home page specific and free of invented social proof", () => {
    renderAt("/");
    const text = document.body.textContent ?? "";
    expect(text).toMatch(/unlimited local profiles/i);
    expect(text).toMatch(/fail-closed/i);
    expect(text).toMatch(/Isolated Chromium engine per profile/);
    expect(text).toMatch(/127\.0\.0\.1:58888/);
    expect(text).toMatch(/Proxy Live/);
    expect(text).toMatch(/Checking/);
    expect(text).toMatch(/Halted/);
    expect(text).toMatch(/Illustration of the Silohaus profile table/);
    expect(text).not.toMatch(/lorem ipsum/i);
    expect(text).not.toMatch(/trusted by/i);
    expect(text).not.toMatch(/testimonial/i);
    expect(text).not.toMatch(/\b\d[\d,]*\+?\s+(users|customers|teams)\b/i);
    expect(screen.getByRole("link", { name: "View Plans" })).toHaveAttribute("href", "/pricing");
    expect(screen.getByRole("link", { name: "Download for Mac & Windows" })).toHaveAttribute("href", "/download");
  });

  it("opens the legal menu to every policy", async () => {
    const user = userEvent.setup();
    renderAt("/");
    await user.click(screen.getAllByRole("button", { name: "Legal" })[0]);
    const menu = screen.getByRole("menu", { name: "Legal" });
    for (const name of ["Privacy Policy", "Terms of Service", "Refunds", "Acceptable Use", "Security"]) {
      expect(within(menu).getByRole("menuitem", { name })).toBeInTheDocument();
    }
  });

  it("explains an unknown path", () => {
    renderAt("/not-a-page");
    expect(screen.getByRole("heading", { level: 1, name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to the homepage" })).toHaveAttribute("href", "/");
  });

  it("switches the color theme", async () => {
    const user = userEvent.setup();
    renderAt("/");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    await user.click(screen.getByRole("button", { name: "Light mode" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(localStorage.getItem("silohaus-theme")).toBe("light");
  });
});

describe("pricing and checkout", () => {
  it("toggles annual billing and Bitcoin and links into checkout", async () => {
    const user = userEvent.setup();
    renderAt("/pricing");
    expect(screen.getByText("$12/mo")).toBeInTheDocument();
    expect(screen.getByText("$29/mo")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Annual" }));
    expect(screen.getByText("$115/yr")).toBeInTheDocument();
    expect(screen.getByText("$278/yr")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Bitcoin / Lightning" }));
    expect(screen.getByText("$103.50/yr")).toBeInTheDocument();
    expect(screen.getByText("$250.20/yr")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Subscribe to Pro" })).toHaveAttribute(
      "href",
      "/checkout?plan=pro&interval=annual&method=btc",
    );
    expect(screen.queryByText(/free tier/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /^free$/i })).not.toBeInTheDocument();
  });

  it("shows the neutral message when Square or Bitcoin checkout cannot start", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    renderAt("/checkout?plan=pro&interval=monthly&method=card");
    expect(screen.getByText("$12/mo")).toBeInTheDocument();
    await user.type(screen.getByLabelText("Email"), "buyer@example.com");
    await user.click(screen.getByRole("button", { name: "Continue to card checkout" }));
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(CHECKOUT_UNAVAILABLE);
    expect(alert.textContent).not.toMatch(/fetch|TypeError|undefined|null/i);

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ url: "https://checkout.square.site/session" }),
      }),
    );
    const assign = vi.fn();
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { ...window.location, assign },
    });
    await user.click(screen.getByRole("button", { name: "Continue to card checkout" }));
    expect(assign).toHaveBeenCalledWith("https://checkout.square.site/session");
    vi.unstubAllGlobals();
  });
});

describe("download, docs, and policies", () => {
  it("lists Mac and Windows downloads, checksum slots, and iOS as not available yet", () => {
    renderAt("/download");
    expect(screen.getByRole("link", { name: "Download macOS DMG" })).toHaveAttribute(
      "href",
      "https://api.silohaus.online/v1/downloads/mac",
    );
    expect(screen.getByRole("link", { name: "Download macOS ZIP" })).toHaveAttribute(
      "href",
      "https://api.silohaus.online/v1/downloads/mac.zip",
    );
    expect(screen.getByRole("link", { name: "Download Windows Setup" })).toHaveAttribute(
      "href",
      "https://api.silohaus.online/v1/downloads/windows",
    );
    expect(screen.getAllByText(/SHA-256/).length).toBeGreaterThanOrEqual(3);
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /ios/i })).not.toBeInTheDocument();
  });

  it("documents the quick start, the local API, and 12 FAQs", () => {
    renderAt("/docs");
    expect(FAQS).toHaveLength(12);
    expect(screen.getByRole("heading", { name: "Quick start" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Proxy and DNS verification" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Automation API" })).toBeInTheDocument();
    expect(screen.getByText("GET /api/version")).toBeInTheDocument();
    expect(screen.getByText("POST /api/profiles/start")).toBeInTheDocument();
    expect(screen.getAllByText(CONTACT_EMAIL).length).toBeGreaterThan(0);
    for (const faq of FAQS) {
      expect(screen.getByText(faq.question)).toBeInTheDocument();
    }
  });

  it("states the license-server data, Georgia law, the 7-day refund, and disclosure contact", () => {
    renderAt("/privacy");
    expect(screen.getAllByText(/device activation ID/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Square/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/OpenNode/).length).toBeGreaterThan(0);
    cleanup();

    renderAt("/terms");
    expect(screen.getAllByText(/Georgia, USA/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Ed25519/).length).toBeGreaterThan(0);
    cleanup();

    renderAt("/refunds");
    expect(screen.getAllByText(/7 days/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Square/).length).toBeGreaterThan(0);
    cleanup();

    renderAt("/acceptable-use");
    expect(screen.getAllByText(/unauthorized access/i).length).toBeGreaterThan(0);
    cleanup();

    renderAt("/security");
    expect(screen.getAllByText(/keychain/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/fail-closed/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Ed25519/).length).toBeGreaterThan(0);
  });
});
