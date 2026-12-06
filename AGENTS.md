# Repository instructions

- Work only in this repository; never access or change the Unreal Engine project or global Codex configuration.
- Inspect files and Git status first. Make focused changes and review the diff.
- Explain progress and results in Bahasa Indonesia; use English for source, technical documentation, and public content unless requested otherwise.
- Preserve the original official logo files and verify SHA-256 before and after migrations. See `docs/BRAND_GUIDELINES.md`.
- Do not invent lore, features, dates, progress, social URLs, or contact information. Do not publish private material.
- Treat planned gameplay as direction, not completed functionality. Preserve studio-first scope and existing routes.
- Follow `docs/DESIGN_SYSTEM.md` and `docs/ARCHITECTURE.md`; test accessibility and performance without claiming unverified compliance.
- Use static-first Astro and native CSS; add no backend, React, Next.js, Tailwind, database, authentication, paid services, or global packages without approval.
- Verify root and subpath hosting, run checks appropriate to changes, and report failures and untested work.
- Do not push, merge into main, deploy publicly, rewrite Git history, or run destructive Git commands without explicit authorization.
- Perform implementation, testing, debugging, documentation, and local Git operations autonomously within the approved scope: review tracked and untracked changes before staging, generate meaningful Conventional Commit summaries and descriptions, stage only verified relevant files, create local checkpoint commits after successful validation, and verify the commit and working tree afterward.
- Do not ask the owner to perform routine tasks that the agent can execute; resolve routine implementation problems autonomously, and stop only for unresolved critical failures, conflicting instructions, unexpected user changes, or irreversible decisions.

- Disable Astro telemetry for every Astro process with `ASTRO_TELEMETRY_DISABLED=1`. Use the repository npm scripts, which set it for their child process; set it explicitly for direct Astro or CI commands. Never change global settings.
- Permanent engineering principles: keep the codebase content-driven, modular, extensible, CMS-ready, static-first, accessible, secure by design, localization-aware, AI-maintainable, with a single source of truth and minimal necessary abstraction. Separate editable editorial data from presentation logic, interface dictionaries, design tokens, security rules, and deployment configuration.
