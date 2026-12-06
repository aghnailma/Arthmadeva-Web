# Content Governance

## Publication Statuses

Every collection entry in `src/content/` must declare an explicit `status`:

- `draft`: Work in progress; never eligible for public output.
- `reviewed`: Internally reviewed; not yet approved for public release.
- `approved`: Approved for release, awaiting publication.
- `published`: Explicitly eligible for public routes, indexes, feeds, and metadata.

## Fail-Closed Selection

Public rendering must use `isPubliclyPublishable()` / `getPublishedEntries()` from `src/utils/content.ts`. Any entry with a status other than `published` is excluded by default.

## Confidentiality & Public Repository Audit

Schema status and build-time filtering are **not** confidentiality controls. Confidential development material, unapproved lore, and private notes must never be committed to a repository intended for public access.

Before any public repository release, conduct a dedicated publication audit covering:

- Legacy prototype files (`index.html`, `universe/index.html`, etc.).
- Git commit history (`6ead97c` and subsequent commits).
- Unresolved terminology (such as `Vale` vs `Vael`).
