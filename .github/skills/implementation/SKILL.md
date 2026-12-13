---
name: implementation
description: Implement Negative Utopia features, content edits, bug fixes and requested PR repairs. Use for Astro routes, propaganda dossiers, print downloads, blog posts, shared UI or Worker build changes.
---

# Implement a Negative Utopia change

## Trace one concrete example

Confirm the requested outcome and branch. For a fix, establish how the current behavior fails. Follow the input to the page or response that needs to change.

- **Archive** — Follow a collection entry through the [archive list](../../../src/pages/propaganda/index.astro) and [dossier route](../../../src/pages/propaganda/%5Bslug%5D.astro). The entry ID supplies the route and file number. The dossier computes the stamp and classification. Keep those decisions in one place.
- **Blog** — Check the [listing](../../../src/pages/blog/index.astro), [post layout](../../../src/layouts/BlogPost.astro) and [RSS endpoint](../../../src/pages/rss.xml.js) when changing post fields. Follow the existing Astro content rendering path for MDX.
- **Shared UI** — Check [BaseHead](../../../src/components/BaseHead.astro), [Header](../../../src/components/Header.astro) and the affected layouts. A navigation change may need both the desktop links and the mobile menu.

## Make the smallest complete change

For archive work, keep the preview and downloadable print original distinct. Check both against the actual public files. Preserve the exact `## Inventory Control Notes` heading when present. The dossier splits the raw body and renders the two sections with `marked`. Avoid treating this as equivalent to rendering MDX components.

For a behavior change, cover the failure where it can recur. For example, a missing optional preview should leave the print link usable. Extend the existing Playwright suite when browser or Worker behavior is at stake. Keep routine copy edits lightweight.

If an approach fails, use the observed cause to try a supported alternative and then a distinct fallback when useful. Keep the same scope and acceptance criteria. Explain any blocker that remains.

## Finish

Review the cumulative diff for accidental content changes, renamed assets and duplicated rules. Check affected consumers, update relevant authoring guidance and use [validation](../validation-orchestration/SKILL.md). For review repairs, explain what was resolved and what remains. Use the [PR template](../../pull_request_template.md) for delivery.
