# Negative Utopia

This repository contains one Astro site. Run npm commands at the repository root. Check [package.json](../package.json) for the current scripts and [README.md](../README.md) for the local workflow.

## Select the relevant skill

- [Implementation](skills/implementation/SKILL.md) for features, content changes, fixes and requested review repairs.
- [Code review](skills/code-review/SKILL.md) for reviewing a PR or diff.
- [Validation](skills/validation-orchestration/SKILL.md) for selecting checks, diagnosing a failed run and reporting results.

## Preserve the site

- Keep the project's voice, intentional capitalization, artwork and print files intact outside the requested change. Check [collection schemas](../src/content.config.ts) and their readers before changing fields. Keep drafts outside published collections.
- Follow the existing Astro and TypeScript patterns. Reuse [global CSS](../src/styles/global.css) for shared tokens and styles. Preserve the dossier design, readable contrast, keyboard access, visible focus, image alternatives and small-screen usability.
- Preserve the Worker identity in [wrangler.json](../wrangler.json), Node prerendering and the null session driver in [astro.config.mjs](../astro.config.mjs). Treat changes to these as deployment-sensitive. Keep dependency updates targeted and check the existing nested Vite overrides before changing resolution.
- For delivery, open or update one PR using the [template](pull_request_template.md). State what changed, what was verified and any material gaps. Merge, deployment and Cloudflare configuration changes need separate authorization.
