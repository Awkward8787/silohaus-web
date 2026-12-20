import { Heading } from "@astryxdesign/core/Heading";
import { CHECKSUM_PENDING, downloadFiles } from "../lib/downloads";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/contact";
import { usePageTitle } from "./usePageTitle";

export function DownloadPage() {
  usePageTitle("Download");
  const files = downloadFiles();
  return (
    <div className="space-y-12">
      <div>
        <Heading level={1}>Download</Heading>
        <p className="mt-4 max-w-2xl text-sh-secondary">
          Packaged builds are for an active subscription. macOS is a DMG and a ZIP. Windows is a 64-bit Setup EXE.
          If a file does not download, the release server is not serving it yet. Email{" "}
          <a className="text-sh-link" href={CONTACT_MAILTO}>
            {CONTACT_EMAIL}
          </a>{" "}
          or use the desktop source releases when a release is published.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {files.map((file) => (
          <article key={file.id} className="flex flex-col border border-sh-line bg-sh-surface p-5">
            <h2 className="text-lg font-medium">{file.name}</h2>
            <p className="mt-2 flex-1 text-sh-secondary">{file.note}</p>
            <a
              className="mt-5 inline-flex min-h-11 items-center justify-center bg-sh-cobalt px-3 font-medium text-[#0A0C10]"
              href={file.href}
            >
              {file.label}
            </a>
            <p className="mt-4 text-sm text-sh-muted">
              {file.sha256 ? (
                <>
                  SHA-256 <span className="mono break-all">{file.sha256}</span>
                </>
              ) : (
                CHECKSUM_PENDING
              )}
            </p>
          </article>
        ))}
      </div>
      <section className="border border-sh-line p-5">
        <h2 className="text-lg font-medium">iOS companion</h2>
        <p className="mt-2 font-medium">Coming soon</p>
        <p className="mt-1 text-sh-secondary">There is no iOS download, TestFlight, or App Store listing.</p>
      </section>
      <section>
        <Heading level={2}>System requirements</Heading>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sh-secondary">
          <li>macOS: Apple silicon and Intel are both profile targets inside the app. Download the build that matches the Mac you are installing on. The release file name carries the architecture.</li>
          <li>Windows: 64-bit. The installer lets you choose the folder. It is not a one-click silent install.</li>
          <li>Linux is not a packaged download.</li>
          <li>Profile windows use Silohaus’s own Chromium, not the Chrome or Edge installed on the computer.</li>
          <li>Disk use grows with the profiles you keep. We do not publish a fixed gigabyte requirement because the profile folders are ordinary Chromium user data.</li>
          <li>A profile that is set to require a proxy will not launch until the IP, DNS, and WebRTC checks pass.</li>
        </ul>
      </section>
      <section>
        <Heading level={2}>Install notes</Heading>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sh-secondary">
          <li>The installers are unsigned. On macOS, open the DMG, drag Silohaus to Applications, then right-click the app and choose Open the first time. Gatekeeper will ask.</li>
          <li>On Windows, run the Setup EXE. SmartScreen will warn. Use More info, then Run anyway, only after the SHA-256 matches the published digest.</li>
          <li>Activate with the license from the subscription email.</li>
          <li>
            Source and release attachments, when a release exists, are at{" "}
            <a className="text-sh-link" href="https://github.com/Awkward8787/Silohaus/releases">
              github.com/Awkward8787/Silohaus/releases
            </a>
            .
          </li>
        </ul>
      </section>
    </div>
  );
}
