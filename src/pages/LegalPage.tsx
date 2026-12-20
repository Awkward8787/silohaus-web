import { Heading } from "@astryxdesign/core/Heading";
import { legalDoc } from "../content/legal";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/contact";
import { usePageTitle } from "./usePageTitle";

export function LegalPage({ path }: { path: string }) {
  const doc = legalDoc(path);
  usePageTitle(doc.title);
  return (
    <article className="max-w-3xl">
      <p className="text-sm text-sh-muted">{doc.kicker}</p>
      <Heading level={1} className="mt-2">
        {doc.title}
      </Heading>
      <div className="mt-8 space-y-8">
        {doc.sections.map((section) => (
          <section key={section.heading}>
            <Heading level={2}>{section.heading}</Heading>
            <div className="mt-3 space-y-3 text-sh-secondary">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-10">
        <a className="text-sh-link" href={CONTACT_MAILTO}>
          {CONTACT_EMAIL}
        </a>
      </p>
    </article>
  );
}
