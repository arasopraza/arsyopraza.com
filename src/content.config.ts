import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    image: z.string().optional(),
    // What the cover image shows (alt text); the post title is used if empty.
    image_alt: z.string().max(160).optional(),
    lang: z.enum(["en", "id"]),
    draft: z.boolean().default(false),
    // Shown in the homepage Blog section (picked posts, not just the latest).
    featured: z.boolean().default(false),
  }),
});

// Posts published elsewhere (Medium, AWS Builder Center); listed alongside local
// posts and linked out. The label comes from the URL host (see sourceLabel).
const medium = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/medium" }),
  schema: z.object({
    title: z.string(),
    // One line on what the post covers, shown on /blog.
    description: z.string().max(200).optional(),
    date: z.coerce.date(),
    url: z.url(),
    lang: z.enum(["en", "id"]),
    // Shown in the homepage Blog section (picked posts, not just the latest).
    featured: z.boolean().default(false),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/talks" }),
  // Images live in src/assets/talks and are resized at build time (astro:assets).
  // Reference them relative to the entry: "../../assets/talks/<file>".
  schema: ({ image }) =>
    z.object({
      title: z.string().max(100),
      event_name: z.string().max(100),
      talk_title: z.string().max(160).optional(),
      description: z.string().max(1000),
      date: z.coerce.date(),
      // Event poster / speaker card. Optional when there is a stage photo.
      image: image().optional(),
      // Real stage photo; shown instead of the poster on cards when present.
      photo: image().optional(),
      // Describe what the photo shows (alt text); a generic one is used if empty.
      photo_alt: z.string().max(160).optional(),
      // Extra photos, shown in a gallery on the talk page.
      gallery: z.array(z.object({ src: image(), alt: z.string().max(160) })).optional(),
      // Where the talk took place; used on the page and in Event structured data.
      location: z
        .object({
          venue: z.string().max(120).optional(),
          city: z.string().max(60),
          country: z.string().max(60),
        })
        .optional(),
      slides_url: z.url().optional(),
      video_url: z.url().optional(),
    }).refine((d) => d.image || d.photo, { message: "Talks need an `image` (poster) or a `photo`." }),
});

const community = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/community" }),
  schema: z.object({
    title: z.string().max(120),
    date: z.coerce.date(),
    type: z.enum(["meetup", "community-day", "other"]),
    role: z.enum(["lead-organizer", "organizer", "co-organizer", "MC"]),
    // Also gave a talk at the event (shown as an extra "Speaker" badge).
    spoke: z.boolean().default(false),
    city: z.string().max(60),
    attendees: z.number().int().positive().optional(),
    speakers: z.number().int().positive().optional(),
    volunteers: z.number().int().positive().optional(),
    // Funders, sponsors and supporters named on the recap card.
    partners: z.array(z.string().max(60)).optional(),
    link: z.url().optional(),
    // Flagship event: shown as a recap card at the top of /community.
    highlight: z.boolean().default(false),
    // Stage or crowd photo for the recap card (path under /public).
    photo: z.string().optional(),
    // One or two sentences on what happened, for the recap card.
    recap: z.string().max(300).optional(),
  }),
});

const teaching = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/teaching" }),
  schema: z.object({
    title: z.string().max(120),
    kind: z.enum(["class", "training"]),
    role: z.string().max(80),
    org: z.literal("Dicoding"),
    url: z.url().optional(),
    // Enrolled learners (classes, required) or participants (trainings, optional).
    learners: z.number().int().nonnegative().optional(),
    learners_as_of: z.coerce.date().optional(),
    // Exact date for one-off trainings.
    date: z.coerce.date().optional(),
    description: z.string().max(200).optional(),
    // Trainings only, and only when the client has been publicly announced.
    client: z.string().max(80).optional(),
    format: z.string().max(60).optional(),
    year: z.number().int().optional(),
    // Class level as labelled on Dicoding (Dasar, Pemula, Menengah, Mahir, Profesional), in English.
    level: z.enum(["Basic", "Beginner", "Intermediate", "Advanced", "Professional"]).optional(),
    // Month the class was released on Dicoding.
    released: z.coerce.date().optional(),
    // Class rating out of 5, as shown on the Dicoding class page.
    rating: z.number().min(0).max(5).optional(),
    logo: z.string().optional(),
  })
    .refine((d) => d.kind !== "class" || (d.learners !== undefined && d.learners_as_of !== undefined), {
      message: "Classes need `learners` and `learners_as_of`.",
    }),
});

// Mentoring and training joined through an open call at Dicoding (not part
// of the Dicoding job role), plus guest lectures elsewhere (role: lecturer).
const mentoring = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/mentoring" }),
  schema: z.object({
    title: z.string().max(120),
    role: z.enum(["mentor", "trainer", "lecturer"]).default("mentor"),
    // Host organisation when it is not Dicoding (e.g. a university for guest lectures).
    org: z.string().max(100).optional(),
    // YYYY-MM, or just YYYY when the month is unknown.
    start: z.string().regex(/^\d{4}(-\d{2})?$/),
    end: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    teams: z.number().int().positive().optional(),
    sessions: z.number().int().positive().optional(),
    // Mentor rating out of 5.
    rating: z.number().min(0).max(5).optional(),
    link: z.url().optional(),
  }),
});

const experiences = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experiences" }),
  schema: z.object({
    title: z.string().max(100),
    company: z.string().max(100),
    duration: z.string().max(50),
    icon: z.string().optional(),
    // Full CV-style description; kept as the source for the CV.
    description: z.string().max(1000).optional(),
    // About page: short label after the title ("Leading the team") and a first-person story.
    tagline: z.string().max(40).optional(),
    story: z.string().max(400).optional(),
    // About page "Earlier" line for past jobs, e.g. "Back-end engineer at HappyHomes (…)".
    earlier: z.string().max(200).optional(),
    order: z.number().int().min(1),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string().max(100),
    description: z.string().max(500),
    // Optional: internal work (e.g. built at Dicoding) has no public link.
    link: z.url().optional(),
    // Where it was built, when not a personal project.
    context: z.string().max(80).optional(),
    // YYYY-MM or YYYY; projects are sorted newest first.
    date: z.string().regex(/^\d{4}(-\d{2})?$/).optional(),
    technologies: z.array(z.string().max(50)).max(20).optional(),
    // Featured projects are shown on the home page.
    featured: z.boolean().default(false),
  }),
});

const certifications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/certifications" }),
  schema: z.object({
    title: z.string().max(100),
    icon: z.string().optional(),
    organization: z.string().max(100).optional(),
    // Issue month as YYYY-MM; certifications are sorted newest first.
    issued: z.string().regex(/^\d{4}-\d{2}$/),
    credential_url: z.url().optional(),
  }),
});

// Recommendations from people Arsy worked with, copied by hand from LinkedIn.
// `quote` is an excerpt, word for word; the card links to the full recommendations.
const recommendations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/recommendations" }),
  schema: z.object({
    name: z.string().max(80),
    // Their title as shown on the recommendation, e.g. "Senior Software Engineer at bitbybit Studio".
    title: z.string().max(120),
    // How they know Arsy, e.g. "Worked on the same team", "Managed Arsy directly".
    relationship: z.string().max(60),
    date: z.coerce.date(),
    quote: z.string().max(500),
    source: z.enum(["LinkedIn"]).default("LinkedIn"),
  }),
});

export const collections = {
  recommendations,
  posts,
  medium,
  talks,
  community,
  teaching,
  mentoring,
  experiences,
  projects,
  certifications,
};
