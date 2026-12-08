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
  const sorted = all.sort((a, b) => b.data.year - a.data.year);
  return {
    all: sorted,
    classes: sorted.filter((t) => t.data.kind === "class"),
    trainings: sorted.filter((t) => t.data.kind === "training"),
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
    { value: meetups, label: "Meetups organised" },
    { value: learners, label: "Learners in classes I built", rounded: true },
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
  organiser: "Organiser",
  "co-organiser": "Co-organiser",
  MC: "MC",
};

export const communityTypeLabel: Record<string, string> = {
  meetup: "Meetup",
  "community-day": "Community Day",
  other: "Event",
};
