# Negative Utopia

A dystopian art and writing project built around an archive of downloadable propaganda posters and stickers.

**Live site:** [negativeutopia.org](https://negativeutopia.org/)

The site is built with Astro and deployed as a Cloudflare Worker. Content lives in the repository as Markdown or MDX and is organized through Astro content collections.

See the [changelog](CHANGELOG.md) for significant changes, compatibility decisions and links to the merged work.

## What is here

- A **Propaganda Archive** for posters and stickers, including metadata, tags, preview images, and downloadable source files
- A **blog collection** for longer-form writing in Markdown or MDX
- Static, accessible Astro pages with shared site navigation and metadata
- RSS and sitemap generation
- Playwright checks for homepage rendering and public URLs on the built Cloudflare Worker

## Working with coding agents

Start with [AGENTS.md](AGENTS.md). The [Copilot instructions](.github/copilot-instructions.md) link to the implementation, code review and validation skills. Use the [PR template](.github/pull_request_template.md) to summarize the change, checks and remaining risks.

## Technology

- [Astro](https://astro.build/)
- [MDX](https://mdxjs.com/)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Playwright](https://playwright.dev/)
- TypeScript

Node.js **22.12 or newer** is required.

## Content model

The [collection schemas](src/content.config.ts) load Markdown and MDX from `src/content/propaganda/` and `src/content/blog/`. Keep unpublished material in `src/_drafts/`. Entries in the published collections generate routes even when they are absent from the main navigation.

### Propaganda

Create a top-level Markdown file in [the archive](src/content/propaganda). Its collection ID becomes the last segment of `/propaganda/{id}/` and supplies the dossier file number. Renaming the file can change existing links.

For example, this frontmatter uses the assets from **Down the Memory Hole**.

```yaml
title: Down the Memory Hole
type: poster
printSize: 11x17"
orientation: portrait
year: "1999"
tags:
  - orwell
  - minitrue
  - iconography
downloadFile: /downloads/memoryhole.pdf
previewImage: /memoryhole.png
```

Provide `title`, `type` (`poster` or `sticker`) and `downloadFile`. Other fields are optional. Quote the year as a string. Use `portrait` or `landscape` for orientation. The archive lists dated works newest first, followed by undated works.

Store the printable PDF or PNG under `public/downloads/` and the optional preview under `public/`. Use exact, case-sensitive paths starting with `/` and omit the `public` prefix. The dossier shows a fallback when `previewImage` is omitted. Always check the print download separately.

Write the report in Markdown below the frontmatter. To add a handwritten note to the inventory card, use the exact heading `## Inventory Control Notes`. Text up to the next level-two heading or the end of the file goes into the card. The rest stays in the report. The dossier uses `marked` on the raw body, so use ordinary Markdown here even though the loader accepts MDX.

### Blog

Create a Markdown or MDX file in [the blog collection](src/content/blog). Include `title`, `description` and `pubDate`. Both `updatedDate` and `heroImage` are optional.

```yaml
title: Example post
description: A short summary of the post.
pubDate: 2026-07-25
updatedDate: 2026-07-26
heroImage: /blog-placeholder-1.jpg
```

The blog listing sorts posts by publication date, newest first. Only blog entries appear in `/rss.xml`.

## Local development

Install dependencies:

```bash
npm ci
```

Start the Astro development server:

```bash
npm run dev
```

The site will be available at `http://localhost:4321` unless Astro selects another open port.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Astro development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Build and serve the generated Worker locally with Wrangler |
| `npm run test:worker` | Install Chromium and system dependencies, build and run Playwright against the generated Worker |
| `npm run check` | Build, run TypeScript checking, and perform a Wrangler deployment dry run |
| `npm run cf-typegen` | Generate Cloudflare binding types |
| `npm run deploy` | Deploy the current build through Wrangler |

## Project structure

```text
public/                    Static images, downloads, fonts, and other public assets
src/components/            Shared Astro components
src/content/blog/          Markdown and MDX blog entries
src/content/propaganda/    Propaganda archive entries
src/layouts/               Shared page layouts
src/pages/                 File-based routes and RSS endpoint
src/styles/                Global styles
tests/worker-smoke/        Built-Worker Playwright coverage
astro.config.mjs           Astro, MDX, sitemap, Cloudflare, and session configuration
playwright.worker.config.ts
wrangler.json              Cloudflare Worker configuration
```

## Deployment notes

The project deploys to Cloudflare Workers through `wrangler.json`. The `site` setting in [astro.config.mjs](astro.config.mjs) supplies the public origin `https://negativeutopia.org` for canonical links, RSS and sitemap generation.

The Cloudflare Worker currently retains the historical name `astro-blog-starter-template`. That identifier is intentionally separate from the GitHub repository and project name so renaming the repository does not create a second Worker or disrupt the existing deployment.

Two adapter settings are important to the current production shape:

- Prerendering uses Astro's Node environment because the Workerd prerender path in the current Astro 7 / Cloudflare adapter combination previously serialized Astro page bodies as `[object Object]`.
- The site uses Astro's null session driver because it does not use sessions; this prevents the adapter from provisioning an unnecessary `SESSION` KV namespace.

Do not remove either setting without validating a clean production build, the built Worker, and the deployed preview.

## Verification

Before deployment, run these checks sequentially from the repository root. Both verification scripts build the site.

```bash
npm ci
npm run test:worker
npm run check
```

The [Worker tests](tests/worker-smoke) check visible homepage content, browser errors and malformed output such as `[object Object]` or `[object Promise]`. They also verify the homepage canonical, RSS links, sitemap index and child sitemap URLs against the public origin. For archive edits, open the affected dossier and check the preview, notes and print download separately.

If Playwright cannot install Chromium and a working system browser is available at a path supported by [the test configuration](playwright.worker.config.ts), use the following fallback after `npm ci`. This bypasses the browser installation step. The same Worker specs run.

```bash
npm run build
PLAYWRIGHT_USE_SYSTEM_CHROMIUM=1 npx playwright test --config playwright.worker.config.ts
```

## Credits

The project began from the Astro blog starter and retains design lineage from [Bear Blog](https://github.com/HermanMartinus/bearblog/). It has since been adapted into the Negative Utopia site and propaganda archive.
