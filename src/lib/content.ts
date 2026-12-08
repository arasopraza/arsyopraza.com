import { getCollection } from "astro:content";

const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) =>
  b.data.date.getTime() - a.data.date.getTime();

export async function getTalks() {
  return (await getCollection("talks")).sort(byDateDesc);
}

export async function getPosts() {
  return (await getCollection("posts", (p) => !p.data.draft)).sort(byDateDesc);
}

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
      .sort((a, b) => b.data.learners - a.data.learners),
    trainings: all
      .filter((t) => t.data.kind === "training")
      .sort((a, b) => (b.data.year ?? 0) - (a.data.year ?? 0)),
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
    .reduce((sum, t) => sum + t.data.learners, 0);
  const meetups = community.filter((c) => c.data.type === "meetup").length;
  // Stats with a zero value are hidden until their data exists.
  return [
    { value: talks.length, label: "Talks given" },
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
  organizer: "Organizer",
  "co-organizer": "Co-organizer",
  MC: "MC",
};

export const communityTypeLabel: Record<string, string> = {
  meetup: "Meetup",
  "community-day": "Community Day",
  other: "Event",
};
