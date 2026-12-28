---
name: validation-orchestration
description: Select, run and report Negative Utopia verification for a change or PR. Use when checking Astro builds, Playwright and Wrangler results, archive assets, or recovering a blocked or incomplete test.
---

# Validate Negative Utopia

Run commands at the repository root. Use the [README](../../../README.md) and [package scripts](../../../package.json) to confirm prerequisites. Start with the check that exercises the change and honor any required verification.

## Select checks

- **Documentation only** — Verify paths, examples, links, script names and skill metadata against the repository. Prose-only edits can skip app builds.
- **Content and rendering** — Use `npm run build` for a standalone build or inspect the output of a build included in another check. For archive work, follow a link from `/propaganda/`, verify the report and inventory notes, load the preview or fallback and check the downloaded file’s type and contents. For blog work, check the listing, post and `/rss.xml`.
- **Browser changes** — Use Playwright on the affected pages. For responsive work, check narrow and wide viewports, keyboard focus and the mobile menu. For new regressions, extend [the Worker suite](../../../tests/worker-smoke) where appropriate.
- **Worker, dependencies and release checks** — Follow the README verification sequence. `npm run test:worker` installs Chromium and system dependencies, builds and runs Playwright against Wrangler. The suite checks the homepage, canonical, RSS and sitemap URLs. `npm run check` builds, runs TypeScript and performs a Wrangler dry run. A successful dry run does not prove rendered output.

## Recover and report

Keep builds sequential because they share `dist/`. Before reusing a local server, verify that the port in [the Worker test configuration](../../../playwright.worker.config.ts) serves the current build. If browser installation is blocked, use the README fallback only when a supported system browser is present. Report the exact command and any skipped step.

Capture exit status and the tested commit or working changes. For missing output, check the original process, trace or reporter before retrying. Avoid duplicate runs while a command is still active. Fix in-scope failures and repeat affected checks after edits. Distinguish observed passes, failures, blocked and unverified checks. Keep local evidence separate from hosted checks and deployment.
