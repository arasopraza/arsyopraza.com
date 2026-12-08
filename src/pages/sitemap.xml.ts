import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site } from "@/config/site";
import { getPosts } from "@/lib/content";

// Generated from the content collections, so new talks and posts are included
// automatically. URLs match how Cloudflare Pages serves them (no .html).
export const GET: APIRoute = async () => {
  const [talks, posts, teaching] = await Promise.all([
    getCollection("talks"),
    getPosts(),
    getCollection("teaching"),
  ]);

  const entries: { path: string; lastmod?: Date }[] = [
    { path: "/" },
    { path: "/talks" },
    { path: "/community" },
    ...(teaching.length > 0 ? [{ path: "/teaching" }] : []),
    { path: "/blog" },
    { path: "/about" },
    ...talks.map((t) => ({ path: `/talks/${t.id}`, lastmod: t.data.date })),
    ...posts.map((p) => ({ path: `/blog/${p.id}`, lastmod: p.data.date })),
  ];

  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = new URL(path, site.url).toString();
      const mod = lastmod ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : "";
      return `  <url><loc>${loc}</loc>${mod}</url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
