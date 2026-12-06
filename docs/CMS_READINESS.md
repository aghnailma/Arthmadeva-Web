# CMS Readiness & Future Admin Studio Assessment

## Architecture Boundary

The public website remains **static-first, lightweight, modular, and GitHub Pages compatible**. The future **Admin Studio** is planned as a **local-first, Git-based** editing environment (Phase 10) that reads/writes structured content and commits changes locally, without exposing admin routes, credentials, confidential drafts, or write-capable APIs in the public static build.

## Current Codebase Audit

### 1. Hardcoded & Duplicated Content
- **EN/ID Page Duplication**: 24 route files (`src/pages/*.astro` and `src/pages/id/*.astro`) duplicate layout markup, hero copy, studio pillars, and empty-state copy.
- **Hardcoded Page Copy**:
  - `src/pages/index.astro` & `src/pages/id/index.astro`: Hero tagline, studio summary, and `entryPoints` array.
  - `src/pages/about/index.astro` & `src/pages/id/about/index.astro`: `pillars` array and mission statement.
  - `src/pages/community/index.astro` & `src/pages/id/community/index.astro`: `pathways` array and channel pending notice.
  - `src/pages/support/index.astro`, `src/pages/id/support/index.astro`, `src/pages/privacy/index.astro`, `src/pages/id/privacy/index.astro`: Support cards and provisional privacy text.
- **Navigation & Footer**: `src/components/PrimaryNavigation.astro` and `src/components/StudioFooter.astro` hardcode link arrays (using `src/i18n/dictionaries.ts` for labels).

### 2. Already Structured (Ready for Admin)
- `src/content.config.ts` & `src/content/`: `projects`, `codex`, `devlog`, `roadmap`, `media` with `status`, `locale`, `translationKey`, and provenance fields.
- `src/utils/governance.ts`: Fail-closed publication gate (`isPubliclyPublishable`, `validateProjectRelationships`, `validateTranslationRelationships`).

## Developer-Controlled vs. Admin-Editable Boundaries

- **Admin-Editable (Phase 05D / Phase 10)**: Page sections/copy, Projects, Codex, Devlog, Roadmap, Media metadata, Localization entries, Navigation items, Studio info, SEO metadata, and Editorial workflow statuses.
- **Developer-Controlled**: `src/styles/tokens.css` (design tokens), `src/layouts/BaseLayout.astro`, `src/utils/governance.ts` (security/fail-closed gates), `scripts/astro.mjs`, and build/CI configuration.

## Recommended Migration Priorities (Phase 05D)
1. Extract shared page-section components and structured page/site config (`src/content/pages/` or typed JSON).
2. Unify EN/ID page templates via shared parameterized components to eliminate 12-page duplication.
3. Centralize navigation, footer, and studio metadata into structured data files.
