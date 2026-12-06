# Modular Content & Block Registry

## Overview

Phase 05D.1 establishes the typed structured page-content model (`src/schemas/pages.ts`), discriminated-union block registry (`src/schemas/blocks.ts`), and centralized site/studio configuration (`src/config/site.ts`).

## Supported Content Blocks

- `hero`: Studio or editorial hero with `eyebrow`, `heading`, `accentText`, `summary`, and up to 2 safe-URL actions.
- `rich-text`: Structured heading and paragraphs (`default` | `provisional`).
- `project-showcase`: References published `projectIds` (`featured-grid` | `catalogue`).
- `feature-grid`: Structured cards/pillars with optional badges and safe-URL links.
- `article-feed`: Connects to `devlog` or `codex` collections with an explicit `emptyMessage`.
- `roadmap-timeline`: References published `roadmapIds` with optional footnote.
- `cta`: Inline or banner call to action.
- `empty-state`: Honest empty state (`neutral` | `archive`).

## Safety & Validation

`src/utils/page-validation.ts` (`validateStructuredPages`) enforces unique page IDs, non-conflicting routes, unique section IDs, visibility of `required` sections, and valid references to `published` projects/roadmap entries. Unsafe URL schemes (`javascript:`, `data:`, `vbscript:`) are rejected at schema parse time.
