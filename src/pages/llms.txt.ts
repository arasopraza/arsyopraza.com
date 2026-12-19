import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { communityRoles, site } from "@/config/site";
import {
  cityCountry,
  getCommunity,
  getTalks,
  getTeaching,
  getWriting,
  isUpcoming,
  monthYear,
  talkHeading,
} from "@/lib/content";

// Plain-text summary for AI assistants and crawlers (https://llmstxt.org).
// Built from the same content as the site, so it stays in sync.
export const GET: APIRoute = async () => {
  const [talks, community, { classes }, writing, certs] = await Promise.all([
    getTalks(),
    getCommunity(),
    getTeaching(),
    getWriting(),
    getCollection("certifications"),
  ]);
  const authored = classes.filter((c) => c.data.role.startsWith("Author")).length;
  const abs = (path: string) => new URL(path, site.url).toString();

  const lines = [
    `# ${site.name}`,
    "",
    // site.description already names the current role (site.status).
    `> ${site.description} ${communityRoles.map((r) => r.title).join(" and ")}.`,
    "",
    `Contact: ${site.email}. LinkedIn: ${site.social.linkedin}`,
    "",
    "## Pages",
    "",
    `- [Talks and speaker kit](${abs("/talks")}): ${talks.filter((t) => !isUpcoming(t.data.date)).length} conference and meetup talks given, speaker bio and topics`,
    `- [Community](${abs("/community")}): AWS User Group Bandung meetups and events organized`,
    `- [Teaching](${abs("/teaching")}): Dicoding classes (${authored} authored, ${classes.length - authored} contributed to), trainings, mentoring and guest lectures`,
    `- [About](${abs("/about")}): experience, recommendations, projects and certifications`,
    `- [Blog](${abs("/blog")}): writing on software engineering, cloud and AI (English and Indonesian)`,
    "",
    "## Talks",
    "",
    ...talks.map(
      (t) => `- [${talkHeading(t)}](${abs(`/talks/${t.id}`)}): ${t.data.event_name}, ${t.data.location ? `${cityCountry(t.data.location)}, ` : ""}${monthYear(t.data.date)}${isUpcoming(t.data.date) ? " (upcoming)" : ""}`,
    ),
    "",
    "## Dicoding classes",
    "",
    ...classes.map(
      (c) =>
        `- [${c.data.title}](${c.data.url ?? abs("/teaching")}): ${c.data.role}, ${(c.data.learners ?? 0).toLocaleString("en-US")} learners`,
    ),
    "",
    "## Community events organized",
    "",
    ...community.map(
      (e) => `- [${e.data.title}](${e.data.link ?? abs("/community")}): ${e.data.city}, ${monthYear(e.data.date)}`,
    ),
    "",
    "## Writing",
    "",
    ...writing.map((w) => `- [${w.title}](${w.external ? w.href : abs(w.href)}): ${monthYear(w.date)}, ${w.lang}`),
    "",
    "## Certifications",
    "",
    ...certs.map((c) => `- ${c.data.title}${c.data.organization ? ` (${c.data.organization})` : ""}`),
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
