// JSON-LD (schema.org) builders. One Person node, referenced by @id everywhere,
// so search engines and AI assistants can tie all profiles to the same person.
import { getCollection } from "astro:content";
import { site } from "@/config/site";

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

export async function personSchema() {
  const certs = await getCollection("certifications");
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: site.url,
    image: `${site.url}/images/badan-ekraf-2025.jpg`,
    jobTitle: "Lead Curriculum Developer",
    worksFor: { "@type": "Organization", name: "Dicoding", url: "https://www.dicoding.com" },
    description: site.description,
    knowsAbout: [
      "Cloud computing",
      "Amazon Web Services",
      "Back-end development",
      "Artificial intelligence",
      "Go",
      "Node.js",
      "Developer education",
    ],
    memberOf: [
      { "@type": "Organization", name: "AWS Community Builders" },
      {
        "@type": "Organization",
        name: "AWS User Group Bandung",
        url: "https://www.meetup.com/aws-user-group-bandung/",
      },
    ],
    hasCredential: certs.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.data.title,
      credentialCategory: "certification",
      ...(c.data.organization && {
        recognizedBy: { "@type": "Organization", name: c.data.organization },
      }),
    })),
    sameAs: Object.values(site.social).filter(Boolean),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.name,
    inLanguage: "en",
    author: { "@id": personId },
  };
}

export function blogPostingSchema(post: {
  title: string;
  description?: string;
  date: Date;
  lang: string;
  url: string;
  image?: string;
}) {
  return {
    "@type": "BlogPosting",
    headline: post.title,
    ...(post.description && { description: post.description }),
    datePublished: post.date.toISOString(),
    inLanguage: post.lang,
    url: post.url,
    mainEntityOfPage: post.url,
    ...(post.image && { image: new URL(post.image, site.url).toString() }),
    author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
    publisher: { "@id": personId },
    isPartOf: { "@id": websiteId },
  };
}

// Wrap nodes in a single @graph document.
export const graph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});
