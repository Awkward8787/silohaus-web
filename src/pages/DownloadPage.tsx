import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/contact";
import { CHECKSUM_PENDING, downloadFiles } from "../lib/downloads";
import { usePageTitle } from "./usePageTitle";

export function DownloadPage() {
  usePageTitle("Download");
  const files = downloadFiles();

  return (
    <div className="space-y-14">
      <div className="max-w-2xl">
        <p className="mono text-xs uppercase tracking-wider text-sh-muted">Desktop releases · v0.1.0</p>
        <h1 className="display-h1 mt-2 text-4xl sm:text-5xl">Download</h1>
        <p className="mt-4 text-base text-sh-secondary">
          Packaged builds are for an active subscription. macOS ships as a DMG and a ZIP. Windows ships as a 64-bit
          Setup EXE. If a file does not download, the release server is not serving it yet. Email{" "}
          <a className="text-sh-link hover:underline" href={CONTACT_MAILTO}>
            {CONTACT_EMAIL}
          </a>{" "}
          or use the desktop source releases when a release is published.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {files.map((file, idx) => (
          <article key={file.id} className="flex flex-col rounded-lg border border-sh-line bg-sh-surface p-6">
            <span className="mono text-xs text-sh-muted">0{idx + 1}</span>
            <h2 className="mt-2 text-xl font-medium text-sh-ink">{file.name}</h2>
            <p className="mt-2 flex-1 text-sm text-sh-secondary">{file.note}</p>
            <a className="sh-btn-primary mt-6 w-full text-sm" href={file.href}>
              {file.label}
            </a>
            <div className="mt-5 rounded border border-sh-line bg-sh-canvas p-3 text-xs text-sh-muted">
              {file.sha256 ? (
                <>
                  <span className="mono block font-medium text-sh-ink">SHA-256</span>
                  <span className="mono mt-1 block break-all">{file.sha256}</span>
                </>
              ) : (
                <p>{CHECKSUM_PENDING}</p>
              )}
            </div>
          </article>
        ))}
      </div>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-sh-line bg-sh-surface p-6">
        <div>
          <h2 className="text-lg font-medium text-sh-ink">iOS companion</h2>
          <p className="mt-1 text-sm text-sh-secondary">
            There is no iOS download, TestFlight, or App Store listing.
          </p>
        </div>
        <span className="mono rounded border border-sh-line-strong bg-sh-surface-2 px-3 py-1 text-xs font-medium text-sh-ink">
          Coming soon
        </span>
      </section>

      <div className="grid gap-10 border-t border-sh-line pt-12 md:grid-cols-2">
        <section>
          <h2 className="section-h2 text-2xl">System requirements</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-sh-secondary">
            <li>
              macOS: Apple silicon and Intel are both profile targets inside the app. Download the build that matches
              the Mac you are installing on. The release file name carries the architecture.
            </li>
            <li>Windows: 64-bit. The installer lets you choose the folder. It is not a one-click silent install.</li>
            <li>Linux is not a packaged download.</li>
            <li>Profile windows use Silohaus’s own Chromium, not the Chrome or Edge installed on the computer.</li>
            <li>
              Disk use grows with the profiles you keep. We do not publish a fixed gigabyte requirement because the
              profile folders are ordinary Chromium user data.
            </li>
            <li>
              A profile that is set to require a proxy will not launch until the IP, DNS, and WebRTC checks pass.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="section-h2 text-2xl">Install notes</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-sh-secondary">
            <li>
              The installers are unsigned. On macOS, open the DMG, drag Silohaus to Applications, then right-click the
              app and choose Open the first time. Gatekeeper will ask.
            </li>
            <li>
              On Windows, run the Setup EXE. SmartScreen will warn. Use More info, then Run anyway, only after the
              SHA-256 matches the published digest.
            </li>
            <li>Activate with the license from the subscription email.</li>
            <li>
              Source and release attachments, when a release exists, are at{" "}
              <a
                className="text-sh-link hover:underline"
                href="https://github.com/Awkward8787/Silohaus/releases"
                rel="noreferrer"
              >
                github.com/Awkward8787/Silohaus/releases
              </a>
              .
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
