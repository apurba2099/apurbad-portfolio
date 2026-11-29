import { useEffect } from "react";

const SITE = "Apurba Dutta | Software Engineer";

/**
 * Sets document.title on mount and resets to the default on unmount.
 * @param {string} pageTitle - e.g. "Contact" | null for home
 */
export function usePageTitle(pageTitle = null) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · Apurba Dutta` : SITE;
    return () => {
      document.title = SITE;
    };
  }, [pageTitle]);
}
