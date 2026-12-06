import type { StructuredPage } from '../schemas/pages.ts';

export interface PageValidationContext {
  publishedProjectIds: Set<string>;
  publishedRoadmapIds: Set<string>;
}

export function validateStructuredPages(pages: StructuredPage[], ctx: PageValidationContext): void {
  const seenIds = new Set<string>();
  const seenRoutes = new Set<string>();

  for (const page of pages) {
    if (seenIds.has(page.id)) {
      throw new Error(`Duplicate page id detected: "${page.id}"`);
    }
    seenIds.add(page.id);

    if (seenRoutes.has(page.route)) {
      throw new Error(`Conflicting route detected: "${page.route}" (page "${page.id}")`);
    }
    seenRoutes.add(page.route);

    const seenSectionIds = new Set<string>();
    for (const section of page.sections) {
      if (seenSectionIds.has(section.id)) {
        throw new Error(`Duplicate section id "${section.id}" in page "${page.id}"`);
      }
      seenSectionIds.add(section.id);

      if (section.required && !section.visible) {
        throw new Error(`Required section "${section.id}" in page "${page.id}" cannot be hidden`);
      }

      if (section.block.type === 'project-showcase') {
        for (const pid of section.block.projectIds) {
          if (!ctx.publishedProjectIds.has(pid)) {
            throw new Error(`Page "${page.id}" section "${section.id}" references unpublished/missing project "${pid}"`);
          }
        }
      }

      if (section.block.type === 'roadmap-timeline') {
        for (const rid of section.block.roadmapIds) {
          if (!ctx.publishedRoadmapIds.has(rid)) {
            throw new Error(`Page "${page.id}" section "${section.id}" references unpublished/missing roadmap "${rid}"`);
          }
        }
      }
    }
  }
}
