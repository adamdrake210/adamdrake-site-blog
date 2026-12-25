# adamdrake-site-blog

Adam Drake's personal site: a blog + portfolio/about presence built on Next.js.
Public pages include a homepage, a blog (posts + reading list), an about page,
projects, books, contact, a recruiters page, and a "hire me" style CV/overview page.
There's also a small internal `/admin` area for authoring content.

## Tech stack

- **Framework:** Next.js 16 (Pages Router, not App Router), Turbopack in dev
- **Language:** TypeScript (strict mode), React 18
- **UI library:** Mantine v8 (`@mantine/core`, `@mantine/hooks`) — this is the
  primary styling/component system. `@emotion/react` + `@emotion/styled` back
  Mantine's styling engine.
- **Animation:** `framer-motion` (see `AnimateFadeIn` — most page content is
  wrapped in it for a consistent fade-in on load)
- **Data fetching/state:** `@tanstack/react-query`
- **Forms:** `react-hook-form`
- **Icons:** `@tabler/icons-react` for UI icons; hand-written SVG components
  in `src/assets/icons/` for brand logos (GitHub, LinkedIn, Twitter, Medium)
- **Analytics:** PostHog (see the PostHog section below)
- **Content/data backends:**
  - **Sanity CMS** (`@sanity/client`, `next-sanity`) — source of blog post
    content (`src/services/sanityio/getAllPosts.ts`)
  - **Supabase** — post metadata/engagement (likes, details) via
    `src/services/supabase/*`
  - **Cloudinary** — image hosting/upload (`src/pages/api/cloudinary/`)
  - **OpenAI API** — used from the admin blog-post-creation tooling to draft
    posts (`src/pages/api/openai/`)
  - `src/posts/articles/*.mdx` — local MDX articles (older/alternate content
    source alongside Sanity)
  - **Strava API** — personal running stats shown on the homepage
    (`src/pages/api/strava/`, `src/components/strava/`)
- **Linting/formatting:** ESLint (`next/core-web-vitals`), Prettier (single
  quotes, semicolons, trailing commas, 80 print width, `arrowParens: avoid`)
- **No test framework is configured** — there are no unit/e2e tests in this
  repo currently. Verify changes with `pnpm run typecheck`, `pnpm run lint`
  and the dev server.

## Scripts

Always use `pnpm`.

- `pnpm run dev` — start dev server (Turbopack), default port 3000
- `pnpm run build` — production build (runs `check:seo` first)
- `pnpm start` — run production build
- `pnpm run lint` — ESLint
- `pnpm run typecheck` — `tsc --noEmit`
- `pnpm run check:seo` — page-metadata check (see SEO below)

## Git

The repo is on GitHub (`adamdrake210/adamdrake-site-blog`); use `gh` for PRs,
not `glab`. In this repo you may push feature branches without asking first,
which overrides the global "don't push automatically" rule. Still work on a
feature branch, never push directly to `main`, and never force-push without
asking.

## Project structure

```
src/
  pages/            Next.js Pages Router — one file per route
    api/            API routes (cloudinary, openai, strava, hello)
    admin/          Internal content-authoring pages (not linked in public nav)
    blog/           Blog index + [slug] post pages
    llms.txt.ts, sitemap.xml.ts, robots.txt.ts   Generated agent/SEO files
  components/       React components, organized by feature/page
    <feature>/      e.g. about/, blog/, homepage/, hireMe/, recruiters/,
                     contact/, navigation/, footer/
    common/         Shared building blocks (animations, images, social icons,
                     buttons, fields, seo/PageMeta, SparklesBackground, etc.)
  layouts/          Page-level layout wrappers (PageContainer)
  constants/        Site-wide constants (constants.ts), route paths
                     (routeConstants.ts), page metadata (pageMeta.ts)
  hooks/            Shared React hooks (e.g. useOpen)
  services/         External API clients (sanityio/, supabase/, api/)
  posts/articles/   Local MDX blog content
  styles/           Mantine theme.ts + global index.css
  types/            Shared TypeScript types
  utils/            Utilities, incl. analytics.ts, llmsTxt.ts, structuredData.ts
scripts/            check-page-meta.mjs (SEO build check)
cv/                 resume.html + build.sh (generates the CV PDF)
```

### Path aliases

`tsconfig.json` sets `baseUrl: "./src"`, so imports are absolute from `src`
with **no alias prefix** — e.g. `import PageContainer from 'layouts/PageContainer'`
or `import { SITE_NAME } from 'constants/constants'`, not `@/layouts/...` or
relative `../../` chains.

## Page conventions

A typical page (`src/pages/<name>.tsx`) is a thin wrapper:

```tsx
<>
  <PageMeta {...PAGE_META.about} />
  <PageContainer maxWidth="1000px">
    <About />
  </PageContainer>
</>
```

`PageContainer` (`src/layouts/PageContainer.tsx`) supplies the sticky
`Navigation`, `Footer`, and the `SparklesBackground` decorative effect, and
centers content at a given `maxWidth`. The actual page content component
lives under `src/components/<feature>/` and is usually wrapped in
`AnimateFadeIn` for the fade-in transition used across the site.

To add a page to the main nav, add an entry to the `navLinks` array in
`src/components/navigation/Navigation.tsx` and a route constant in
`src/constants/routeConstants.ts`. Not every page needs a nav entry — e.g. the
hire-me/CV page is meant to be shared directly via its URL rather than linked
from the header.

## SEO and agent readability

Search engines and AI agents read the site through `/llms.txt`,
`/sitemap.xml`, `/robots.txt` and JSON-LD. All four are **generated** from the
site's data, so every change lands in them when you edit the source of truth
listed below. Finish any change to pages or to facts about Adam by updating the
matching entry:

- **Add, rename or redescribe a public page:** `PAGE_META` in
  `src/constants/pageMeta.ts`, rendered by the page as
  `<PageMeta {...PAGE_META.x} />`. This feeds the page's meta tags, canonical
  URL, sitemap entry and `llms.txt` link. Set `isProfilePage` on pages about
  Adam.
- **Add a page that must stay hidden:** `PRIVATE_PAGES` in
  `scripts/check-page-meta.mjs`, a `noindex` robots tag on the page, and no
  `PAGE_META` entry.
- **Projects:** content lives in Sanity. `SHOW_PROJECTS_PAGE=true` publishes
  `/projects`, the project pages, the nav link and their sitemap and
  `llms.txt` entries. It is read at build time, so changing it needs a
  redeploy. Unset, the pages 404 in production and the nav link is hidden
  there; dev always shows both.
- **Title, roles, skills, contact links, profiles:**
  `src/constants/constants.ts`.
- **Experience, toolkit, AI workflow, languages:**
  `src/components/hireMe/data/`.
- **Key facts (availability, right to work, location):** `keyFacts` in
  `src/components/recruiters/data/recruitersData.ts`.
- **Location, citizenship or employer:** also `personSchema` in
  `src/utils/structuredData.ts`, which states them directly.
- **A new kind of content for agents:** a new section in
  `src/utils/llmsTxt.ts`.
- **Anything a recruiter compares:** also `cv/resume.html`, then
  `./cv/build.sh` (see the CV note below).

`pnpm run check:seo` runs as part of `pnpm run build`, and the build fails on a
public page without `PAGE_META` or a private page without `noindex`. To verify
the generated output, fetch `/llms.txt`, `/sitemap.xml` and a page's
`application/ld+json` scripts from the dev server.

`SITE_DOMAIN` is the canonical `https://www.adamdrake.dev`; the apex redirects
to www.

## Analytics events

Client events go through `track()` / `trackLinkClick()` in
`src/utils/analytics.ts`, which holds the typed `AnalyticsEvents` map. Add a
new event to that map and call `track`, rather than calling `posthog.capture`
from a component. `trackLinkClick` classifies a link as CV download, contact
email, outbound or internal from its `href`. Server-side capture and logging
live in `src/utils/posthogServer.ts` and `src/utils/posthogLogger.ts`.

## Code comments

**Write self-explanatory code with no comments.** Let clear naming and
structure carry the meaning. Assume the reader knows TypeScript, React, and
Mantine.

The only exception is genuine business logic or a non-obvious external
constraint that a reader could not recover from the code: a workaround for a
third-party quirk, a rule that comes from the Sanity content model or a
publishing pipeline, or a value that looks arbitrary but is not. Even then,
prefer encoding the reasoning in the code itself — a named constant, a derived
expression, or a well-named helper beats a comment.

Never leave commented-out code, TODOs, or JSDoc that only repeats the type
signature.

## Styling / design system

Theme is defined in `src/styles/theme.ts` (Mantine `createTheme`):

- **Color palette `myColor`** — warm earth tones, 10 shades from `#fbf4ee`
  (lightest, used for backgrounds) to `#6c573e` (darkest, used for
  accents/buttons). A `secondary` blue palette also exists but is used more
  sparingly.
- **Fonts** — body text uses `'Lora', serif`; headings use
  `'Red Hat Display', serif` at a light weight (200) by default. Hero-style
  headings may override `fw` for more visual weight.
- **Global CSS** (`src/styles/index.css`) sets base link/list colors using
  Mantine CSS variables (`--mantine-color-gray-*`).
- Layout is done with Mantine's `Box`/`Flex`/`Grid` components and responsive
  props (e.g. `useMediaQuery('(max-width: 768px)')`) rather than a separate
  CSS framework — there is no Tailwind/Bootstrap in this project.

## Personal/site info agents may need

- Site name/domain: "Adam Drake" / `adamdrake.dev` (see `src/constants/constants.ts`)
- Social links (GitHub, LinkedIn, Twitter, Medium) are centralized in
  `src/components/common/socialMedia/SocialLinks.tsx`; contact email and CV
  download path are in `src/constants/constants.ts`
  (`CONTACT_EMAIL`, `CV_DOWNLOAD_URL`)
- The CV PDF lives at `public/adam_drake_resume.pdf` and is linked directly
  (not proxied through an API route). It is generated: edit `cv/resume.html`,
  then run `./cv/build.sh` (headless Chrome print-to-PDF) and commit both
  files. Never hand-edit the PDF. Keep the CV's title, Chemify role and
  toolkit in sync with `JOB_TITLE` in `constants.ts` and
  `src/components/hireMe/data/` — the site and CV are compared by recruiters.

<!-- posthog:setup:start -->
## PostHog

This folder sends data to PostHog project 405058 on https://eu.posthog.com, set in `posthog.json`. Start PostHog tasks with these commands:

- Adding tracking for a new feature: `hog skills read instrument-product-analytics`
- Feature flags and experiments: `hog skills read instrument-feature-flags`, `hog skills read instrument-experiments`
- Debugging errors (error tracking): `hog skills read instrument-error-tracking`
- Logs, metrics, and tracing (APM): `hog skills read instrument-logs`, `hog skills read instrument-metrics`, `hog skills read instrument-tracing`
- Querying data from other tools (data warehouse): `hog skills read instrument-data-warehouse`
- Tracking how agents use an MCP server (MCP analytics): `hog skills read instrument-mcp-analytics`
- Checking metrics or answering product questions: pass the HogQL on stdin, as in `hog query run - < query.sql` (see `hog skills search query data` for how to write HogQL)
- Sending PostHog's browser requests through the app's own domain (reverse proxy): `hog skills read instrument-reverse-proxy`
- Anything else: `hog skills search <keywords>`
<!-- posthog:setup:end -->
