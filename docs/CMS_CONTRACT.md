# CMS Contract (`v1.0.0`)

## 1. Supported Data Models

- **Pages (`src/content/pages/{en,id}/*.json`)**: Validated by `structuredPageSchema` (`src/schemas/pages.ts`) and `contentBlockSchema` (`src/schemas/blocks.ts`).
- **Navigation (`src/content/site/navigation.json`)**: Serializable `mainNav` and `footerNav` route/label keys consumed by `PrimaryNavigation.astro` and `StudioFooter.astro`.
- **Collections (`src/content/{projects,codex,devlog,roadmap,media}/*.md`)**: Validated by `src/content.config.ts` (using `generateId` so EN/ID entries share clean public `slug`s without `glob-loader` collisions).
- **Site Config (`src/config/site.ts`)**: Studio identity, taglines, descriptions, locale config, and public feature flags.

## 2. Editing Boundaries

- **Admin-Editable**: Page `title`, `description`, `sections[]` (order, `visible` on non-required sections, `variant`, `block` fields), and collection entries (`status`, `title`, `summary`, `body`, `tags`, `mediaType`, `altText`, `provenance`, `rights`).
- **Developer-Controlled**: `src/styles/tokens.css`, `src/layouts/BaseLayout.astro`, `src/components/BlockRenderer.astro`, `src/utils/governance.ts`, `src/utils/page-validation.ts`, `scripts/astro.mjs`.

## 3. Build-Time Enforcement

`getPublishedPageById()` (`src/utils/content.ts`) runs `validateStructuredPages()` at build time, rejecting duplicate page/section IDs, conflicting routes, hidden `required` sections, unsafe URLs (`safeUrlSchema`), and references to unpublished `projects` or `roadmap` entries.

## 4. Route-by-Route Migration Matrix

- **Modular JSON + `ModularPage.astro` (10 routes)**: `/`, `/id/`, `/about/`, `/id/about/`, `/community/`, `/id/community/`, `/support/`, `/id/support/`, `/privacy/`, `/id/privacy/`.
- **Collection-Driven Specialized Templates (14 routes)**: `/projects/`, `/id/projects/`, `/projects/hota/`, `/id/projects/hota/`, `/projects/first-flame/`, `/id/projects/first-flame/`, `/universe/`, `/id/universe/`, `/devlog/`, `/id/devlog/`, `/roadmap/`, `/id/roadmap/`, `/media/`, `/id/media/`, plus dynamic `[slug].astro` routes for `codex` and `devlog`.
