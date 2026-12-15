# arsyopraza.dev

Personal site of Arsy Opraza Akma. Built with [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/), deployed on Cloudflare Pages.

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + build to dist/
```

Node 22.12+ is required (`.node-version` pins 24 for Cloudflare Pages).

## Content

Everything lives in `src/content/` as markdown; schemas are in `src/content.config.ts`.

| Collection       | Notes                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| `posts`          | Blog posts. `lang: en \| id` shows as a badge.                                                           |
| `medium`         | Posts published elsewhere (Medium, AWS Builder Center, DEV): `title`, optional `description` (one line, shown on /blog), `date`, `url`, `lang`. Listed with local posts on /blog and the homepage, linking out with the site name taken from the URL (`sourceLabel` in `src/lib/content.ts`). An external post with the same title as a local post is skipped. |
| `talks`          | `image` = event poster (framed whole on cards), `photo` = stage photo (preferred on cards; at least one of the two is required), optional `photo_alt` = what the photo shows, optional `gallery` = list of `{ src, alt }` extra photos, optional `location` = `{ venue?, city, country }` (shown on the talk page and used in Event structured data), optional `talk_title`. Put image files in `src/assets/talks/` (any size, originals are fine) and reference them as `../../assets/talks/<file>`; they are resized to WebP at build time. |
| `community`      | Meetups and events: `type`, `role`, `city`, optional `attendees`, `link`.                      |
| `teaching`       | Classes and trainings built at Dicoding: `learners` + `learners_as_of`; `client` only if public.        |
| `mentoring`      | Mentoring/training joined through a Dicoding open call, plus guest lectures elsewhere: `title`, `role` (mentor \| trainer \| lecturer), optional `org`, `start` (YYYY-MM or YYYY), optional `end`, `teams`, `sessions`, `rating`, `link`. Shown on /teaching. |
| `experiences`, `projects`, `certifications` | Shown on `/about`. Certifications need `issued: YYYY-MM` (sorted newest first); `icon` is optional. |

Site copy (headline, status line, email, social links, community role cards) is in `src/config/site.ts`.

Sections with no data yet stay hidden: the Teaching nav item and homepage section appear once `src/content/teaching/` has entries, and stats with a value of 0 are not shown.

## SEO and AI discoverability

Generated at build time from the content collections, so nothing needs manual updates:

- `/sitemap.xml` (`src/pages/sitemap.xml.ts`), referenced from `public/robots.txt`
- `/llms.txt` (`src/pages/llms.txt.ts`): plain-text site summary for AI assistants
- JSON-LD in `src/lib/schema.ts`: `Person` + `WebSite` on the homepage, `ProfilePage` on `/about`, `BlogPosting` on posts

Canonical URLs drop `.html` to match how Cloudflare Pages serves pages. Check that Cloudflare's "Block AI bots" / AI Crawl Control setting isn't blocking AI search crawlers.
