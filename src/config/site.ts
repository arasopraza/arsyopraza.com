// Site-wide copy and links. Edit here, not in the pages.

export const site = {
  name: "Arsy Opraza Akma",
  shortName: "arsy",
  url: "https://arsyopraza.dev",
  description:
    "Arsy Opraza Akma is a back-end and cloud engineer and Lead Curriculum Developer at Dicoding who writes developer classes, trains teams and speaks on cloud and AI.",
  // Written for employers (engineer first) and training/speaking clients (teaches).
  headline: "Back-end and cloud engineer who can teach it, too.",
  // One line under the headline: current role only.
  status: "Lead Curriculum Developer at Dicoding",
  badges: "AWS Community Builder · AWS User Group Leader",
  email: "workwith@arsyopraza.dev",
  social: {
    linkedin: "https://www.linkedin.com/in/arasopraza/",
    github: "https://github.com/arasopraza",
    youtube: "https://www.youtube.com/@arasopraza",
    medium: "https://medium.com/@arasopraza",
    twitter: "https://twitter.com/arsyopraza",
    tiktok: "https://www.tiktok.com/@arasopraza",
  },
  // All certification badges in one place, so visitors can verify them with one link.
  credly: "https://www.credly.com/users/arsy-opraza",
  awsugBandung: "https://www.meetup.com/aws-user-group-bandung/",
  // CV for recruiters. /cv redirects (public/_redirects) to a PDF export of the Google Doc,
  // so it is always current. The CV buttons only show when this is set.
  cv: "/cv" as string | undefined,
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
      "Wrote on AWS Builder Center and the AWS Community Builders blog on DEV, from RAG with Amazon Bedrock to serverless with AWS Lambda. Spoke at AWS Summit Singapore and AWS Community Days in Indonesia and Malaysia.",
  },
  {
    title: "AWS User Group Leader",
    // Started October 2025; shown as a year to match the Community Builder card.
    since: 2025,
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

// "Spoken at" strip on the home page, most recognisable first. Each entry
// matches talks by event_name; the talk count comes from the talks collection
// and entries with no matching talk are hidden.
export const spokenAt: { name: string; match: RegExp }[] = [
  { name: "AWS Summit Singapore", match: /AWS Summit/i },
  { name: "PyCon APAC", match: /PyCon/i },
  { name: "Google DevFest", match: /DevFest/i },
  { name: "AWS Community Day", match: /AWS Community Day/i },
  { name: "Dicoding Developer Conference", match: /Dicoding Developer Conference/i },
  { name: "Badan Ekraf Developer Day", match: /Badan Ekraf/i },
];

// "Trained with" logo strip in the home page Teaching section: organisations
// behind trainings and programs already listed on /teaching. Logos live in
// public/logos/ (from Wikimedia, resized to 112px tall). `label` is text shown
// beside the logo; `emblem` marks square crests, drawn taller than wordmarks.
export const trainedWith: { name: string; logo: string; label?: string; emblem?: boolean }[] = [
  { name: "Kemenko Perekonomian RI", logo: "/logos/garuda-pancasila.png", label: "Kemenko Perekonomian", emblem: true },
  { name: "Direktorat SMK, Kemendikdasmen", logo: "/logos/kemendikdasmen.png", label: "Direktorat SMK", emblem: true },
  { name: "Universitas Gadjah Mada", logo: "/logos/ugm.png", label: "UGM", emblem: true },
  { name: "Google for Education", logo: "/logos/google-for-education.png" },
  { name: "Accenture", logo: "/logos/accenture.png" },
  { name: "DBS Foundation", logo: "/logos/dbs.png", label: "Foundation" },
];
