# Changelog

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
