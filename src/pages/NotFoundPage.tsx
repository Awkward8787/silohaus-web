import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "react-router-dom";
import { usePageTitle } from "./usePageTitle";

export function NotFoundPage() {
  usePageTitle("Page not found");
  return (
    <div className="max-w-xl">
      <Heading level={1}>Page not found</Heading>
      <p className="mt-4 text-sh-secondary">That address is not a page on silohaus.online.</p>
      <Link to="/" className="mt-6 inline-flex min-h-11 items-center text-sh-link">
        Go to the homepage
      </Link>
    </div>
  );
}
