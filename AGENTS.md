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
- Do not commit, push, merge, deploy, force-push, or run destructive Git commands without explicit approval.

- Disable Astro telemetry for every Astro process with `ASTRO_TELEMETRY_DISABLED=1`. Use the repository npm scripts, which set it for their child process; set it explicitly for direct Astro or CI commands. Never change global settings.
