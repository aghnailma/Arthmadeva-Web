# Changelog

## Unreleased - Phase 05D Closure Gate

- Moved `mainNav` and `footerNav` to serializable `src/content/site/navigation.json` consumed by `PrimaryNavigation.astro` and `StudioFooter.astro`.
- Added `generateId` in `src/content.config.ts` so Indonesian collection entries preserve clean public `slug`s (`hota`, `first-flame`, `windows`, `android`) without `glob-loader` warnings.
- Expanded `tests/editing-acceptance.mjs` (9 assertions) to cover metadata, localized content, section reordering/visibility, variants, navigation JSON editing, and negative rejection of hidden required sections and unpublished references.

## Unreleased - Phase 05D.3

- Migrated `/about/`, `/id/about/`, `/community/`, `/id/community/`, `/support/`, `/id/support/`, `/privacy/`, and `/id/privacy/` to structured JSON + `ModularPage.astro`.
- Enforced build-time `validateStructuredPages()` in `src/utils/content.ts` and resolved duplicate `glob-loader` slugs on Indonesian collection entries.
- Created `docs/CMS_CONTRACT.md` (`v1.0.0`) and marked Phase 05D complete in `docs/ROADMAP.md`.

## Unreleased - Phase 05D.2

- Added `pages` Content Collection (`src/content.config.ts`, `src/content/pages/en/home.json`, `src/content/pages/id/home.json`) and hardened `safeUrlSchema` in `src/schemas/blocks.ts`.
- Implemented `BlockRenderer.astro` and `ModularPage.astro` and migrated `/` and `/id/` to thin route adapters.
- Added `tests/editing-acceptance.mjs` (3 assertions) proving JSON-only edits update `dist/index.html` without touching `.astro` files, and verified all 24 routes across root and subpath production previews (372 assertions each).

## Unreleased - Phase 05D.1

- Added permanent engineering principles to `AGENTS.md` and divided Phase 05D into `05D.1`–`05D.3` in `docs/ROADMAP.md`.
- Added typed block registry (`src/schemas/blocks.ts`), structured page schema (`src/schemas/pages.ts`), page validator (`src/utils/page-validation.ts`), and centralized site config (`src/config/site.ts`).
- Added `tests/modular-schema.mjs` (13 assertions), expanded `tests/leakage-integration.mjs` to scan all `.html/.js/.json` artifacts, and documented the model in `docs/MODULAR_CONTENT.md`.

## Unreleased - Phase 05C

- Added `getPublishedCounterparts()` in `src/utils/content.ts` and updated `LanguageSwitcher.astro`, `StudioHeader.astro`, `BaseLayout.astro`, and dynamic `[slug].astro` routes to resolve actual publicly eligible `translationKey` counterparts and emit `hreflang`/`canonical` metadata only when a production `SITE` origin is configured.
- Extended `tests/leakage-integration.mjs` (113 assertions) to cover both `codex` and `devlog` with different localized slugs, missing translations, and unpublished sentinels.
- Added `docs/CMS_READINESS.md` and updated `docs/ROADMAP.md` with `Phase 05D` and `Phase 10 (10A–10F)` for the future local-first Admin Studio.

## Unreleased - Phase 05B

- Implemented all 12 Indonesian routes (`/id/*`) and Indonesian dynamic detail routes (`/id/universe/[slug]/`, `/id/devlog/[slug]/`).
- Added Indonesian Content Collection entries for `projects` and `roadmap` linked via `translationKey`.
- Made `SkipLink.astro`, `PrimaryNavigation.astro`, `StudioHeader.astro`, and `StudioFooter.astro` locale-aware and integrated `LanguageSwitcher.astro` (`EN` / `ID`).
- Added isolated Astro production-build publication leakage integration test (`tests/leakage-integration.mjs`, 106 assertions) and expanded `validate-dist.mjs` (810 checks) and `smoke.mjs` (372 assertions) to all 24 routes.

## Unreleased - Phase 05A

- Established typed internationalization foundation (`src/i18n/locales.ts`, `src/i18n/dictionaries.ts`, `src/i18n/routing.ts`, `src/components/LanguageSwitcher.astro`) with `en` (default) and `id` (`/id/`).
- Added `validateTranslationRelationships()` in `src/utils/governance.ts`, missing editorial templates (`projects`, `roadmap`, `translation`), and `docs/LOCALIZATION_STYLE_GUIDE.md`.
- Added `tests/i18n.mjs` (67 assertions) and verified root and subpath builds.

## Unreleased - Phase 04C

- Hardened fail-closed publication governance (`src/utils/governance.ts`) with future `publishedAt` rejection and `validateProjectRelationships()`.
- Added static dynamic detail routes (`src/pages/universe/[slug].astro`, `src/pages/devlog/[slug].astro`) generating 0 pages when collections are empty.
- Added Editorial Authoring Kit (`docs/EDITORIAL_AUTHORING.md` and `docs/templates/`).
- Expanded `tests/content-schema.mjs` (10 assertions) and verified both root (`/`) and subpath (`/arthmadeva-test/`) production previews with Playwright (137 assertions each).

## Unreleased - Phase 04B

- Connected Homepage, Projects, HOTA, First Flame, Universe, Devlog, Roadmap, and Media to Astro Content Collections via centralized publication-safe helpers (`src/utils/content.ts`, `src/utils/governance.ts`).
- Removed redundant `src/data/projects.ts` after migrating all consumers to `getPublishedProjects()`.
- Updated `tests/content-schema.mjs` to import and test `src/utils/governance.ts` directly.

## Unreleased - Phase 04A

- Added Astro Content Collections (`src/content.config.ts`) with typed schemas for `projects`, `codex`, `devlog`, `roadmap`, and `media`.
- Added fail-closed publication governance (`src/utils/content.ts`, `docs/CONTENT_GOVERNANCE.md`) and isolated schema/publication tests (`tests/content-schema.mjs`).
- Added approved `projects` and `roadmap` entries under `src/content/` while keeping `codex`, `devlog`, and `media` empty.

## Unreleased - Phase 03D

- Redesigned `/about/`, `/community/`, `/support/`, and `/privacy/` with studio pillars (as aspirations), nonfinancial support clarity, and provisional privacy notice.
- Expanded `tests/smoke.mjs` (137 assertions across all 12 routes x 5 viewports) and added `tests/validate-dist.mjs` (371 checks per build) for root and subpath production validation.

## Unreleased - Phase 03C

- Redesigned `/universe/`, `/devlog/`, `/roadmap/`, and `/media/` using the Quiet Aether design system with honest empty states, extensible structures, and zero unapproved lore or fabricated media.
- Extended Playwright smoke tests (`tests/smoke.mjs`) to cover all four editorial routes across 5 viewports (`320`–`1440px`).

## Unreleased - Phase 03B

- Added Playwright isolated Chromium smoke test suite (`tests/smoke.mjs`).
- Integrated locally bundled SIL OFL-1.1 WOFF2 fonts (`@fontsource/space-grotesk`, `@fontsource/inter`, `@fontsource/ibm-plex-mono`, `@fontsource/cinzel`).
- Redesigned Homepage (`src/pages/index.astro`) and upgraded Project catalogue (`src/data/projects.ts`) and project pages (`/projects/`, `/projects/hota/`, `/projects/first-flame/`).

## Unreleased - Phase 03A

- Upgraded `tokens.css` and `global.css` with the Quiet Aether production palette, franchise accents, motion tokens, reduced-motion support, and shared UI primitives.
- Upgraded `StudioHeader.astro`, `PrimaryNavigation.astro` (with no-JavaScript `<details>` mobile drawer), and `StudioFooter.astro`.
- Aligned `ROADMAP.md` with Phase 03A–03D and Phases 04–09.

## Unreleased - Phase 02C

- Migrated `/about/`, `/community/`, `/support/`, and `/privacy/` to Astro.
- Excluded unapproved Universe Codex entries from public build output while preserving legacy source files.
- Restored complete main and footer navigation links across all twelve routes.

## Unreleased - Phase 02B

- Migrated `/universe/`, `/devlog/`, `/roadmap/`, and `/media/` to Astro with honest empty states and a no-JavaScript fallback for Universe filtering.
- Restored main and footer navigation links to all eight implemented routes.

## Unreleased - Phase 02A

- Migrated the project index and two project pages; restored navigation to implemented routes.

## Unreleased - Phase 01 foundation

- Added Astro static homepage proof of concept, reusable layout and components, CSS tokens, and base-aware URLs.
- Preserved the legacy prototype and original logo assets; exact copies are used in the Astro public directory.
- Added repository guidance and proposed future architecture. The other eleven pages are not migrated.
- Removed the redundant prototype ZIP from the working tree; its contents remain recoverable from the initial Git commit.

- Hardened Astro npm scripts using a repository-local telemetry-disabled wrapper.
