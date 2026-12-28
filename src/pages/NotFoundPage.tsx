import { Link } from "react-router-dom";
import { usePageTitle } from "./usePageTitle";

export function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <div className="max-w-xl space-y-5 py-10">
      <p className="mono text-xs uppercase tracking-wider text-sh-muted">Error 404</p>
      <h1 className="display-h1 text-4xl">Page not found</h1>
      <p className="text-sh-secondary">
        That path does not exist on silohaus.online. Use the navigation above or return to the homepage.
      </p>
      <Link to="/" className="sh-btn-primary">
        Go to the homepage
      </Link>
    </div>
  );
}
