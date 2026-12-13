# Muhammad Umair - AI/ML Portfolio

An evidence-first portfolio for AI/ML developer Muhammad Umair. The site is built as a small engineering lab report: each case study documents the problem, the method, the verified result and the remaining limitation.

## Stack

- Next.js 16 with the App Router and Turbopack
- React 19 and TypeScript
- Tailwind CSS 4 loaded through `app/globals.css`
- MDX case studies with `next-mdx-remote`
- Playwright, axe and Lighthouse for local QA

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

On Windows PowerShell, use `npm.cmd` if `npm.ps1` is blocked by the execution policy.

## Production check

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
npm.cmd run start
```

## Content

Case studies live in `content/projects/*.mdx`. Each file has typed frontmatter for the title, problem, stack, metrics, links and screenshots. The parser and schema are in `lib/projects.ts`.

Editing notes:

- Do not add Markdown tables. Use the `ResultsTable` MDX component.
- MDX JavaScript expressions are intentionally enabled in `components/mdx-content.tsx` because all project content is local and trusted. `blockDangerousJS` remains enabled.
- Keep every metric traceable to a notebook, README or verified rerun.
- Do not invent live links, client work, testimonials or production claims.
- The generated resume and OG images are checked into `public/` so the site deploys without a build-time asset step.

## Assets

Regenerate the social cards and resume PDF:

```powershell
npm.cmd run og
npm.cmd run resume
```

Or run both:

```powershell
npm.cmd run assets
```

The resume script uses Playwright Chromium to print `public/Muhammad_Umair_Resume.pdf`. The OG script uses `sharp` to render the cards in `public/og/`.

## QA

Start the production server first, then run:

```powershell
npm.cmd run shots
npm.cmd run a11y
npm.cmd run check:links
npm.cmd run audit
```

Screenshots are written to `docs/screenshots/` and ignored by Git. Lighthouse reports are written to `docs/lighthouse/`.

For Lighthouse, point `CHROME_PATH` at a local Chromium or Chrome executable if `chrome-launcher` cannot find one:

```powershell
$env:CHROME_PATH = "C:\path\to\chrome.exe"
npm.cmd run lighthouse
```

## Environment variables

Copy `.env.example` to `.env.local` when needed.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL, for example `https://your-domain.com` |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Optional Formspree endpoint for the contact form |

If no Formspree endpoint is set, the contact form falls back to a `mailto:` draft. The site URL falls back through Vercel's production and preview URL environment variables, then `http://localhost:3000`.

## Deployment

The project is ready for Vercel.

1. Import the repository into Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to the final custom domain.
3. Optionally set `NEXT_PUBLIC_FORMSPREE_ENDPOINT`.
4. Deploy. The build produces 19 static routes, including all six case studies.

`vercel.json` adds baseline security headers. CI runs lint, type-check and build on pushes and pull requests.

## Structure

```text
app/                 Routes, layout, metadata, sitemap and robots
components/          Site shell, project rows, MDX components and forms
content/projects/    Six MDX case studies
lib/                 Typed content, site data, SEO and link helpers
public/images/       Real project screenshots and charts
public/og/           Generated social cards
public/              Generated resume PDF and favicon assets
scripts/             OG, resume, screenshot, link, axe and Lighthouse scripts
docs/                Plan, design notes and research artifacts
```
