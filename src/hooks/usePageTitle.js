import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageSeo } from "../routeSeo.js";

export function usePageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = getPageSeo(pathname);
    document.title = page.title;
    for (const [selector, value] of [
      ['meta[name="description"]', page.description],
      ['meta[name="robots"]', page.robots],
      ['meta[property="og:title"]', page.title],
      ['meta[property="og:description"]', page.description],
      ['meta[property="og:url"]', page.url || ""],
      ['meta[name="twitter:title"]', page.title],
      ['meta[name="twitter:description"]', page.description],
    ]) {
      document.querySelector(selector)?.setAttribute("content", value);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (page.url) {
      if (canonical) canonical.href = page.url;
      else {
        const link = document.createElement("link");
        link.rel = "canonical";
        link.href = page.url;
        document.head.append(link);
      }
    } else canonical?.remove();
  }, [pathname]);
}
