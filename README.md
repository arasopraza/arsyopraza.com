# arsyopraza.com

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
| `medium`         | Posts on Medium: `title`, `date`, `url`, `lang`. Listed with local posts on /blog and the homepage, linking out. A Medium post with the same title as a local post is skipped. |
| `talks`          | `image` = event poster, optional `photo` = stage photo (preferred on cards), optional `talk_title`.     |
| `community`      | Meetups and events: `type`, `role`, `city`, optional `attendees`, `link`.                      |
| `teaching`       | Classes and trainings built at Dicoding: `learners` + `learners_as_of`; `client` only if public.        |
| `mentoring`      | Mentoring/training joined through a Dicoding open call, plus guest lectures elsewhere: `title`, `role` (mentor \| trainer \| lecturer), optional `org`, `start` (YYYY-MM or YYYY), optional `end`, `teams`, `sessions`, `rating`, `link`. Shown on /teaching. |
| `experiences`, `projects`, `certifications` | Shown on `/about`. Certifications need `issued: YYYY-MM` (sorted newest first); `icon` is optional. |

Site copy (headline, status line, email, social links, community role cards) is in `src/config/site.ts`.

Sections with no data yet stay hidden: the Teaching nav item and homepage section appear once `src/content/teaching/` has entries, and stats with a value of 0 are not shown.
