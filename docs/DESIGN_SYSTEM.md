# Design system

Status: Phase 03A production tokens and website shell implemented; browser contrast/zoom audit pending. See `src/styles/tokens.css` for exact color values, spacing, layout, focus, and motion tokens.

Quiet Aether favors minimal layouts and restrained effects. Avoid excessive gradients, glow, glass, parallax, particles, autoplay video, scroll hijacking, and unnecessary animation. Reuse components and maintain prototype visual continuity.

Typography direction: Space Grotesk for studio headings, Inter for body/UI, IBM Plex Mono for metadata, and Cinzel for franchise display. System fallbacks are used until suitably licensed font assets are selected. The official wordmark is an image only.

Target WCAG 2.1 AA, 320 CSS px layouts, 200% text zoom, and 44 by 44 CSS px interactive targets. Use semantic headings, skip link, visible focus and reduced-motion support. These targets are not verified compliance. The current responsive convention switches key grids at 700px; validate with content and zoom rather than relying on a breakpoint alone.
