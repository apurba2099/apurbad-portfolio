export const SITE_URL = "https://www.apurbadutta.me";
export const SITE_NAME = "Apurba Dutta";
export const pages = {
  "/": { title: "Apurba Dutta | Software Engineer | Portfolio", description: "Apurba Dutta is a Software Engineer passionate about building modern web applications, intelligent automation, and meaningful digital experiences." },
  "/project": { title: "Projects | Apurba Dutta", description: "Explore Apurba Dutta’s software engineering projects, full-stack web apps, client websites, and live demos." },
  "/contact": { title: "Contact | Apurba Dutta", description: "Get in touch with Apurba Dutta about software engineering, full-stack development, automation, and collaboration." },
  "/archive": { title: "Archives | Apurba Dutta", description: "Browse Apurba Dutta’s personal archive, gallery and music." },
  "/archive/gallery": { title: "Gallery | Apurba Dutta", description: "Explore photos and milestones from Apurba Dutta’s software development journey." },
  "/archive/music": { title: "Music | Apurba Dutta", description: "Explore Apurba Dutta’s personal music collection." },
  "/guestbook": { title: "Guestbook | Apurba Dutta", description: "Visit Apurba Dutta’s portfolio guestbook and leave a note." },
};
export function getPageSeo(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = Object.hasOwn(pages, path) ? pages[path] : null;
  return page
    ? { ...page, url: SITE_URL + path, robots: "index, follow" }
    : { title: "Page not found | Apurba Dutta", description: "This page could not be found.", url: null, robots: "noindex, follow" };
}
