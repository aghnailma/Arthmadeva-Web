# Architecture

## Approved

Astro, TypeScript, static generation, native CSS tokens, reusable components/layouts, minimal client JavaScript, GitHub Pages root and subpath support, and future English/Indonesian localization. Markdown is the default for future content; MDX requires justification. No backend, authentication, database, React, Next.js, Tailwind, or paid services are approved.

## Current implementation

The Astro build includes Home, Projects, Heart of the Ashes, Breath of the First Flame, Universe, Devlog, Roadmap, and Media. `src/components`, `src/layouts`, `src/styles`, and `src/utils` provide shared foundations. `public/assets` holds exact copies of the official originals. Legacy prototype files remain at repository root and are not part of the Astro build. Links to unmigrated routes are temporarily absent. It is not a complete website.

`SITE_BASE` configures the deployment path and defaults to `/`. `SITE_URL` is optional until the real origin is confirmed. Internal URLs use the base-aware helper. No deployment workflow is enabled.

## Proposed, not implemented

Content Collections with local Markdown and schemas for projects, devlog, codex, and media; localized routing and translated content; approved publishing workflow. Never rely on a draft flag to protect private material in a public repository. Validate old URLs and both base configurations before release.

All npm Astro scripts run through `scripts/astro.mjs`, which sets `ASTRO_TELEMETRY_DISABLED=1` for the child process without changing global configuration. CI should use these scripts; direct Astro invocations must set the variable explicitly.
