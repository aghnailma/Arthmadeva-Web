# Editorial Authoring Guide

This guide covers authoring and reviewing content for Arthmadeva Web. Templates live in `docs/templates/` (outside `src/content/`) so they are never loaded into production builds.

## Required & Optional Fields

Every collection entry requires:
- `id`: Unique stable identifier (e.g. `devlog-001`, `codex-arvendh-history`).
- `slug`: Lowercase kebab-case URL slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`).
- `title`, `summary`: Publicly safe title and concise summary.
- `status`: `draft` | `reviewed` | `approved` | `published`.
- `locale`: `en` | `id`.
- `translationKey`: Shared key linking English and Indonesian variants.

Optional fields: `publishedAt`, `updatedAt`, and collection-specific fields (`projectId`, `category`, `tags`, `assetPath`, `altText`, `provenance`, `rights`).

## Publication Workflow

1. Author as `status: draft`.
2. Editorial & spoiler review -> `status: reviewed`.
3. Owner authorization -> `status: approved`.
4. Ready for public build -> `status: published` (with `publishedAt` not in the future).

## Local Validation Commands

- `npm run test:content` — Run schema & publication governance tests.
- `npm run check` — Run Astro TypeScript & content diagnostics.
- `npm run build` — Build static production output (`dist/`).
- `npm run test:dist` — Validate generated HTML, links, fragments, assets, and lore exclusion.
- `npm run test:browser` — Run Playwright smoke tests against local server.
