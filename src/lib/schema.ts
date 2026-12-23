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
      "Google Cloud",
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
    sameAs: [...Object.values(site.social), site.credly].filter(Boolean),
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

// Short reference to the Person node, for use inside other nodes.
export const personRef = { "@type": "Person", "@id": personId, name: site.name, url: site.url };

type TalkLocation = { venue?: string; city: string; country: string };

// A talk is modelled as its own Event (the session), part of the conference
// (superEvent), with Arsy as performer.
export function talkEventSchema(talk: {
  heading: string;
  eventTitle: string;
  date: Date;
  url: string;
  image: string;
  description: string;
  location?: TalkLocation;
}) {
  const place = talk.location && {
    "@type": "Place",
    name: talk.location.venue ?? talk.location.city,
    address: {
      "@type": "PostalAddress",
      addressLocality: talk.location.city,
      addressCountry: talk.location.country,
    },
  };
  return {
    "@type": "Event",
    "@id": `${talk.url}#event`,
    name: talk.heading,
    description: talk.description,
    startDate: talk.date.toISOString().slice(0, 10),
    // The session itself is a single day, even when the conference runs longer.
    endDate: talk.date.toISOString().slice(0, 10),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: talk.url,
    image: new URL(talk.image, site.url).toString(),
    ...(place && { location: place }),
    performer: personRef,
    superEvent: {
      "@type": "Event",
      name: talk.eventTitle,
      startDate: talk.date.toISOString().slice(0, 10),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      image: new URL(talk.image, site.url).toString(),
      ...(place && { location: place }),
    },
  };
}

// A list page: CollectionPage whose main entity is an ItemList of `items`.
export function collectionPageSchema(page: { url: string; name: string; description: string }, items: object[]) {
  return {
    "@type": "CollectionPage",
    url: page.url,
    name: page.name,
    description: page.description,
    isPartOf: { "@id": websiteId },
    about: personRef,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
    },
  };
}
