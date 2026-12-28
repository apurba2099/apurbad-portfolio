import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { dirname } from "node:path";
import { pages, SITE_URL, getPageSeo } from "../src/routeSeo.js";

const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");
const assets = await readdir(new URL("assets/", dist));
const hero = assets.find((name) => /^cover-photo-.*\.webp$/.test(name));
const escape = (str) => str.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function meta(html, attr, key, value) {
  const pattern = new RegExp('<meta\\s+' + attr + '="' + key + '"\\s+content="[^"]*"\\s*/?>');
  if (!pattern.test(html)) throw new Error("Missing meta tag: " + key);
  return html.replace(pattern, '<meta ' + attr + '="' + key + '" content="' + escape(value) + '" />');
}
for (const path of Object.keys(pages)) {
  const page = getPageSeo(path);
  let html = template.replace(/<title>[^<]*<\/title>/, "<title>" + escape(page.title) + "</title>");
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, '<link rel="canonical" href="' + page.url + '" />');
  for (const [attr, key, value] of [
    ["name", "description", page.description], ["name", "robots", page.robots],
    ["property", "og:title", page.title], ["property", "og:description", page.description],
    ["property", "og:url", page.url], ["name", "twitter:title", page.title],
    ["name", "twitter:description", page.description],
  ]) html = meta(html, attr, key, value);
  if (path !== "/") {
    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, '<noscript><h1>' + escape(page.title) + '</h1><p>' + escape(page.description) + '</p><p><a href="/">Home</a> · <a href="/project">Projects</a> · <a href="/contact">Contact</a> · <a href="/archive">Archives</a></p><p>Enable JavaScript for the interactive experience.</p></noscript>');
  }
  if (path === "/" && hero) html = html.replace("</head>", '<link rel="preload" as="image" href="/assets/' + hero + '" fetchpriority="high" />\n</head>');
  const file = new URL(path === "/" ? "index.html" : path.slice(1) + ".html", dist);
  await mkdir(dirname(file.pathname), { recursive: true });
  await writeFile(file, html);
}
await writeFile(new URL("robots.txt", dist), "User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: " + SITE_URL + "/sitemap.xml\n");
await writeFile(new URL("sitemap.xml", dist), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + Object.keys(pages).map(path => "  <url><loc>" + SITE_URL + path + "</loc></url>").join("\n") + "\n</urlset>\n");
await writeFile(new URL("404.html", dist), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>Page not found | Apurba Dutta</title></head><body><main><h1>Page not found</h1><p><a href="/">Return to Apurba Dutta’s portfolio</a></p></main></body></html>');
console.log("Generated SEO metadata for " + Object.keys(pages).length + " routes, sitemap, robots.txt and 404 page.");
