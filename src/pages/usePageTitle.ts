import { useEffect } from "react";

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === "Silohaus" ? "Silohaus" : `${title} · Silohaus`;
  }, [title]);
}
