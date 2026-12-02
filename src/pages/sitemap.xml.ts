// /sitemap.xml: every language version of the homepage and the legal pages,
// each listing the others (hreflang).
import type { APIRoute } from "astro";
import { DEFAULT_LANG, LANGS, SITE, type Lang } from "../data/site";

// [English path, Chinese path] for each page that exists in both languages.
const PAGES: Array<Record<Lang, string>> = [
  { en: LANGS.en.path, zh: LANGS.zh.path },
  { en: "/privacy/", zh: "/zh/privacy/" },
  { en: "/terms/", zh: "/zh/terms/" },
];

export const GET: APIRoute = () => {
  const abs = (p: string) => new URL(p, SITE.url).href;
  const langs = Object.keys(LANGS) as Lang[];
  const urls = PAGES.map((page) => {
    const links = [
      ...langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${LANGS[l].hreflang}" href="${abs(page[l])}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(page[DEFAULT_LANG])}"/>`,
    ].join("\n");
    return langs.map((l) => `  <url>
    <loc>${abs(page[l])}</loc>
    <lastmod>${SITE.updated}</lastmod>
${links}
  </url>`).join("\n");
  }).join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
