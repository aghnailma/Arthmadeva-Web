# Localization Style Guide

## Locales & Routing

- **Default locale**: `en` (English) — served at root (`/`, `/projects/`, etc.).
- **Secondary locale**: `id` (Indonesian) — served under `/id/` (`/id/`, `/id/projects/`, etc.).
- No automatic browser-language redirects, cookies, or location-based redirects.

## Brand & Terminology Preservation

Preserve these official names untranslated:
- `Arthmadeva Interactive`
- `ARVENDH`
- `Heart of the Ashes`
- `Breath of the First Flame`

Do not translate unapproved lore or finalize the `Vale` vs `Vael` terminology discrepancy.

## Translation Relationships & Fallback

- Entries are linked across locales via `translationKey` (titles and slugs do not need to match).
- Each translation has independent `status` eligibility (`draft` | `reviewed` | `approved` | `published`).
- The language switcher only links to equivalent routes that exist and are publicly eligible.

## Date & Number Formatting

Use `formatLocaleDate(date, locale)` (`en-US` for English, `id-ID` for Indonesian).
