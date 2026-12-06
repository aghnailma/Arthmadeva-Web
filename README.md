# Arthmadeva Interactive website

The existing v0.2 static prototype remains in the repository root. Open `index.html` for the legacy prototype. The Astro Phase 01 build is a homepage proof of concept only: the other eleven routes and their links are not included in that build. Do not publish it as a complete website.

## Local development

Requirements: Node.js 24 and npm. Install local dependencies with `npm ci`, then use:

```powershell
npm run dev
npm run check
npm run build
npm run preview
```

For a representative subpath build, set `$env:SITE_BASE='/arthmadeva-test'` before running `npm run build`. Clear it with `Remove-Item Env:SITE_BASE` when finished. Set `SITE_URL` only to a verified deployment origin. No deployment is configured.

## Official source asset SHA-256

- `assets/symbol.png`: `74A41E63E404A615FEC04D778698F9032DD29118D0DCB04AAD680DC41AF28CA5`
- `assets/wordmark.jpg`: `91C40FF2450573B89508472A29EB9BD12D8EF9F4904A6391B39A639169A29D75`

`public/assets/` contains byte-identical copies for Astro. Preserve originals. The prototype archive is recoverable from initial Git commit `6ead97c`.

See `AGENTS.md` and `docs/` for brand, design, architecture, roadmap, and change history. Accessibility, performance, content approval, privacy copy, and publication readiness require further validation.

The npm scripts use a cross-platform repository-local wrapper that sets `ASTRO_TELEMETRY_DISABLED=1` for the Astro process. Use these scripts in CI. For direct Astro invocations, set that variable in the current process first; do not change global configuration.
