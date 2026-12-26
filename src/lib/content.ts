import { getCollection } from "astro:content";

const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) =>
  b.data.date.getTime() - a.data.date.getTime();

export async function getTalks() {
  return (await getCollection("talks")).sort(byDateDesc);
}

export async function getPosts() {
  return (await getCollection("posts", (p) => !p.data.draft)).sort(byDateDesc);
}

// Build time is "now": a static site re-labels events on the next deploy.
// Dates are UTC midnight; an event stays upcoming until the day ends in WIB (UTC+7),
// i.e. 17:00 UTC on its date.
export const isUpcoming = (d: Date) => d.getTime() + 17 * 3_600_000 > Date.now();

export async function getCommunity() {
  return (await getCollection("community")).sort(byDateDesc);
}

export async function getTeaching() {
  const all = await getCollection("teaching");
  return {
    all,
    // Classes: most learners first. Trainings: newest first.
    classes: all
      .filter((t) => t.data.kind === "class")
      .sort((a, b) => (b.data.learners ?? 0) - (a.data.learners ?? 0)),
    trainings: all
      .filter((t) => t.data.kind === "training")
      .sort(
        (a, b) =>
          (b.data.date?.getTime() ?? Date.UTC(b.data.year ?? 0, 0)) -
          (a.data.date?.getTime() ?? Date.UTC(a.data.year ?? 0, 0)),
      ),
  };
}

export async function getStats() {
  const [talks, community, teaching, certs] = await Promise.all([
    getCollection("talks"),
    getCollection("community"),
    getCollection("teaching"),
    getCollection("certifications"),
  ]);
  const learners = teaching
    .filter((t) => t.data.kind === "class")
    .reduce((sum, t) => sum + (t.data.learners ?? 0), 0);
  const meetups = community.filter((c) => c.data.type === "meetup").length;
  // Stats with a zero value are hidden until their data exists.
  return [
    // Upcoming talks are listed on /talks but not counted until they happen.
    { value: talks.filter((t) => !isUpcoming(t.data.date)).length, label: "Talks given" },
    { value: meetups, label: "Meetups organized" },
    { value: learners, label: "Learners in my Dicoding classes", rounded: true },
    { value: certs.length, label: "Certifications" },
  ].filter((s) => s.value > 0);
}

export function formatStat(value: number, rounded = false) {
  if (!rounded || value < 1000) return value.toLocaleString("en-US");
  return `${Math.floor(value / 1000).toLocaleString("en-US")}k+`;
}

export const monthYear = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export const fullDate = (d: Date) =>
  d.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export const talkHeading = (t: { data: { talk_title?: string; title: string } }) =>
  t.data.talk_title ?? t.data.title;

export const roleLabel: Record<string, string> = {
  "lead-organizer": "Lead organizer",
  organizer: "Organizer",
  "co-organizer": "Co-organizer",
  MC: "MC",
};

export const communityTypeLabel: Record<string, string> = {
  meetup: "Meetup",
  "community-day": "Community Day",
  other: "Event",
};

export type WritingItem = {
  title: string;
  date: Date;
  lang: "en" | "id";
  href: string;
  description?: string;
  external: boolean;
  // Site name for external posts, e.g. "Medium".
  source?: string;
  featured: boolean;
};

const sources: Record<string, string> = {
  "medium.com": "Medium",
  // Medium publication on its own domain.
  "levelup.gitconnected.com": "Medium",
  "builder.aws.com": "AWS Builder",
  "dev.to": "DEV",
};
// Match the host or any subdomain (arasopraza.medium.com -> Medium).
export const sourceLabel = (url: string) => {
  const host = new URL(url).hostname;
  const key = Object.keys(sources).find((k) => host === k || host.endsWith(`.${k}`));
  return key ? sources[key] : host.replace(/^www\./, "");
};

// Local posts and Medium posts in one list, newest first. A Medium post
// with the same title as a local post is skipped (the local copy wins).
export async function getWriting(): Promise<WritingItem[]> {
  const [posts, medium] = await Promise.all([getPosts(), getCollection("medium")]);
  const local: WritingItem[] = posts.map((p) => ({
    title: p.data.title,
    date: p.data.date,
    lang: p.data.lang,
    href: `/blog/${p.id}`,
    description: p.data.description,
    external: false,
    featured: p.data.featured,
  }));
  const titles = new Set(local.map((p) => p.title.toLowerCase()));
  const external: WritingItem[] = medium
    .filter((m) => !titles.has(m.data.title.toLowerCase()))
    .map((m) => ({
      title: m.data.title,
      date: m.data.date,
      lang: m.data.lang,
      href: m.data.url,
      description: m.data.description,
      external: true,
      source: sourceLabel(m.data.url),
      featured: m.data.featured,
    }));
  return [...local, ...external].sort((a, b) => b.date.getTime() - a.date.getTime());
}

const ymLabel = (ym: string, withYear = true) =>
  new Date(`${ym}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });

// "Nov–Dec 2025", "Dec 2025–Jan 2026", "Apr 2026" or just "2026".
export function periodLabel(start: string, end?: string) {
  if (/^\d{4}$/.test(start)) return start;
  if (!end || end === start) return ymLabel(start);
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  return `${ymLabel(start, !sameYear)}–${ymLabel(end)}`;
}

export async function getMentoring() {
  return (await getCollection("mentoring")).sort((a, b) =>
    b.data.start.localeCompare(a.data.start),
  );
}

// Featured first, then newest first; undated projects go last within each group.
// Featured first, then newest. A project without a date is ongoing work
// (e.g. the grading system still maintained at Dicoding), so it sorts first.
export async function getProjects() {
  return (await getCollection("projects")).sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      (b.data.date ?? "9999").localeCompare(a.data.date ?? "9999"),
  );
}

// "2024-05" -> "May 2024"; "2024" -> "2024".
export const yearMonthLabel = (ym: string) =>
  ym.length === 4 ? ym : monthYear(new Date(`${ym}-01T00:00:00Z`));

// "Jakarta, Indonesia"; just "Singapore" when city and country match.
export const cityCountry = (loc: { city: string; country: string }) =>
  loc.city === loc.country ? loc.city : `${loc.city}, ${loc.country}`;
