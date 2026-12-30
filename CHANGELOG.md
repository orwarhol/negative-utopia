# Negative Utopia changelog

Selected changes to `main`, newest first. Historical dates are UTC merge dates. Each entry links to the review and the code that landed. Validation notes describe the versions tested at the time.

For a significant change, add a short entry in the same PR. Record the affected area, why it changed, the checks that mattered and any remaining limitation or condition for removing a workaround. Link the PR once its number is known. Use the PR number until the merge date and commit are available. Record reversals as new entries.

## Unreleased

### SVG selector compatibility · [PR #101](https://github.com/orwarhol/negative-utopia/pull/101)

Scoped SVGO's `css-select` resolution to 7.0.0 so its compatible `domutils` range resolves to 4.1.2. Overriding `domutils` alone broke the older selector's default adapter. The existing `css-what` pin remains necessary for SVGO's direct dependency. Verified the Astro SVG optimizer's selector behavior and the built Worker, plus clean installation, audits and the build/type/dry-run check.

Remove the selector override once SVGO natively selects a compatible selector and `domutils` 4.1.0 or later; repeat the selector, install, audit and Worker checks. SVGO's standalone browser distribution contains separately bundled selector code and is not used by the current site; reassess it before introducing that entry point. Roll back by reverting this change, which restores the older dependency resolution.

## 2026-12-29

### Separate Vite consumers · [PR #99](https://github.com/orwarhol/negative-utopia/pull/99) · [1fbe515](https://github.com/orwarhol/negative-utopia/commit/1fbe5159787a3e11394b012b2ad8f810bd1bec8a)

Updated Vite 7.3.7 to 7.3.8 and nested Vite 8.1.6 copies to 8.3.7. Removed the Astro pin and kept the adapter pin pending native resolution. Updating the HTML parser parents brought in `parse5` 8.1.1. The PR still reported `domutils` 3.2.2 under SVGO.

## 2026-12-28

### Worker smoke tests · [PR #98](https://github.com/orwarhol/negative-utopia/pull/98) · [a654d94](https://github.com/orwarhol/negative-utopia/commit/a654d948588656cf79de75676137cca2ca7a5e6a)

Moved the local Worker to port 8795 and aligned the Wrangler command, readiness check and Playwright configuration to isolate parallel runs.

## 2026-12-13

### SVG selector compatibility · [PR #95](https://github.com/orwarhol/negative-utopia/pull/95) · [6e1410e](https://github.com/orwarhol/negative-utopia/commit/6e1410e6b2ba910b88f7d483f67d34fd71e74a30)

Updated `fast-xml-parser` from 5.12.0 to 5.12.1 while `@astrojs/rss` stayed at 4.0.19. Updated both WebSocket paths. Pinned `css-what` 8.1.0 across the direct SVGO path and the path through `css-select`, both of which requested v7. The PR reports that `css-select` compiled a selector with `:not([hidden])` and SVGO inlined the same fill byte-for-byte on both revisions. The override was intended to last until both paths select a patched release themselves.

### Public origin · [PR #94](https://github.com/orwarhol/negative-utopia/pull/94) · [e7f628b](https://github.com/orwarhol/negative-utopia/commit/e7f628b8ea1846ca612d1015b6aa229dbc55e211)

Set Astro’s site to `https://negativeutopia.org` to correct canonical, RSS and sitemap URLs. Added Worker regressions and repository-specific contributor guidance.

## 2026-11-18

### Astro update · [PR #91](https://github.com/orwarhol/negative-utopia/pull/91) · [132981e](https://github.com/orwarhol/negative-utopia/commit/132981e553f24e24c9571c3ec00519614fafc259)

Upgraded Astro from 7.3.2 to 7.4.12.

## 2026-10-26

### Build dependencies · [PR #86](https://github.com/orwarhol/negative-utopia/pull/86) · [0cbe95f](https://github.com/orwarhol/negative-utopia/commit/0cbe95f2d888f7e87f01509d85441e716cb0036f)

Patched Vite 7 and 8 separately. Raised the `sharp` override to 0.35.5 and checked its native bindings and the Miniflare copy. Updated `http-cache-semantics` to 4.3.0.
