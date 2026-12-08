// Site-wide copy and links. Edit here, not in the pages.

export const site = {
  name: "Arsy Opraza Akma",
  shortName: "arsy",
  url: "https://arsyopraza.com",
  description:
    "Arsy Opraza Akma: software engineer, speaker and educator teaching developers cloud, AI and full-stack web.",
  headline:
    "I build software and teach thousands of developers cloud, AI and full-stack web.",
  // One line under the headline: current role only.
  status: "Lead Curriculum Developer at Dicoding",
  badges: "AWS Community Builder · AWS User Group Leader",
  email: "work@arsyopraza.dev",
  social: {
    linkedin: "https://www.linkedin.com/in/arasopraza/",
    github: "https://github.com/arasopraza",
    youtube: "https://www.youtube.com/@arasopraza",
    medium: "https://medium.com/@arasopraza",
    twitter: "https://twitter.com/arsyopraza",
    tiktok: "https://www.tiktok.com/@arasopraza",
  },
};

// Role cards at the top of /community. Fill in `since` and `detail`
// when ready; empty values are simply not shown.
export const communityRoles: {
  title: string;
  since?: number;
  detail?: string;
}[] = [
  {
    title: "AWS Community Builder",
    since: 2025,
    detail:
      "Part of AWS's global program for technical builders who share knowledge and connect with AWS product teams, AWS Heroes and the community.",
  },
  {
    title: "AWS User Group Leader",
    detail: "Lead of AWS User Group Bandung · 670+ members on Meetup",
  },
];

export const nav = [
  { label: "Talks", href: "/talks" },
  { label: "Community", href: "/community" },
  { label: "Teaching", href: "/teaching", needs: "teaching" as const },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];
