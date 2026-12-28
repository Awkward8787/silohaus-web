import { LEGAL_DOCS } from "../content/legal";
import { NotFoundPage } from "./NotFoundPage";
import { usePageTitle } from "./usePageTitle";

export function LegalPage({ path }: { path: string }) {
  const doc = LEGAL_DOCS.find((item) => item.path === path);
  usePageTitle(doc ? doc.title : "Page not found");

  if (!doc) return <NotFoundPage />;

  return (
    <article className="max-w-3xl space-y-8">
      <header className="border-b border-sh-line pb-6">
        <p className="mono text-xs uppercase tracking-wider text-sh-muted">Policy &amp; Legal</p>
        <h1 className="display-h1 mt-2 text-3xl sm:text-4xl">{doc.title}</h1>
        <p className="mono mt-3 text-xs text-sh-muted">{doc.kicker}</p>
      </header>

      <div className="space-y-8">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-medium tracking-tight text-sh-ink">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-sh-secondary sm:text-base">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
