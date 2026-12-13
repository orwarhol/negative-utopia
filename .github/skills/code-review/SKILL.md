---
name: code-review
description: Review Negative Utopia pull requests and diffs for regressions in archive browsing, dossier rendering, artwork downloads, blog publishing, accessibility or Cloudflare Worker output. Use for Copilot code review and review-only requests.
---

# Review a Negative Utopia change

Compare the complete diff with its base and the requested outcome. Trace a real example through the changed code. Keep review-only work read-only.

## Check the relevant risks

- **Archive navigation** — Follow a listing link to the matching dossier. Check whether a filename change breaks existing URLs or changes the file number. Preserve newest-first ordering with undated entries last.
- **Dossiers** — Check posters and stickers, optional metadata, tag-based stamp selection and missing previews as relevant. Inventory notes should appear once, apart from the report. A following level-two heading belongs back in the report. Check how raw HTML reaches `set:html` if the change affects content sources or parsing.
- **Assets** — Confirm the preview matches the work, the download points to the intended print file, and the path and case match a file under `public/`. A successful HTML response at a PDF URL is a broken download.
- **Publishing** — Check that drafts stay outside the published collections. Trace blog IDs into detail links and RSS. For metadata changes, compare actual canonical, social, feed and sitemap URLs with the intended public origin.
- **Accessibility** — Check both navigation modes, keyboard focus and link names. Look for long titles, tags or stamps obscuring the preview or download action on narrow screens.
- **Build and maintainability** — Check whether a change bypasses the established renderer, duplicates a rule or alters Worker identity, bindings or prerendering. The [Worker tests](../../../tests/worker-smoke) cover the homepage and discovery URLs. Check affected archive and blog pages separately.

## Report actionable findings

Lead with impact, then give the changed location, trigger, expected behavior and a focused correction or test. Separate regressions introduced or worsened by this diff from existing issues and optional follow-ups. For maintainability concerns, name a plausible edit that now requires unnecessary coordination. Avoid speculative rewrites. If no material findings remain, say so and identify any significant coverage gap.
