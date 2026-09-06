import { useEffect } from "react";

export const DEFAULT_TITLE = "Sanjay Aanand — AI + Software Engineering";
export const DEFAULT_DESCRIPTION =
  "Sanjay Aanand builds and evaluates AI systems across research engineering, privacy-aware machine learning, applied AI infrastructure, and full-stack software.";

/** Sets the document title and meta description for the current page, then restores them on unmount. */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const prevDescription = meta?.getAttribute("content") ?? null;

    if (title) document.title = title;
    if (description && meta) meta.setAttribute("content", description);

    return () => {
      document.title = prevTitle;
      if (meta) {
        if (prevDescription === null) meta.removeAttribute("content");
        else meta.setAttribute("content", prevDescription);
      }
    };
  }, [title, description]);
}