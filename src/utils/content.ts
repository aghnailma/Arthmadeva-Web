import { getCollection } from 'astro:content';
import { getPublishedEntries, isPubliclyPublishable } from './governance';
import { validateStructuredPages } from './page-validation';

export { getPublishedEntries, isPubliclyPublishable };
export type { PublicationStatus, PublishableData } from './governance';

export async function getPublishedProjects(locale: 'en' | 'id' = 'en') {
  const entries = await getCollection('projects');
  return getPublishedEntries(entries, locale).sort((a, b) => Number(b.data.featured) - Number(a.data.featured));
}

export async function getPublishedProjectBySlug(slug: string, locale: 'en' | 'id' = 'en') {
  const projects = await getPublishedProjects(locale);
  return projects.find((p) => p.data.slug === slug);
}

export async function getPublishedCodex(locale: 'en' | 'id' = 'en') {
  const entries = await getCollection('codex');
  return getPublishedEntries(entries, locale).sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export async function getPublishedDevlog(locale: 'en' | 'id' = 'en') {
  const entries = await getCollection('devlog');
  return getPublishedEntries(entries, locale).sort(
    (a, b) => (b.data.publishedAt?.getTime() ?? 0) - (a.data.publishedAt?.getTime() ?? 0),
  );
}

export async function getPublishedRoadmap(locale: 'en' | 'id' = 'en') {
  const entries = await getCollection('roadmap');
  return getPublishedEntries(entries, locale).sort((a, b) => a.data.stepOrder - b.data.stepOrder);
}

export async function getPublishedMedia(locale: 'en' | 'id' = 'en') {
  const entries = await getCollection('media');
  return getPublishedEntries(entries, locale).sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export async function getPublishedCounterparts(
  collection: 'codex' | 'devlog',
  translationKey: string,
  base: string = '/',
): Promise<Partial<Record<'en' | 'id', string>>> {
  const normBase = base.replace(/\/?$/, '/');
  const routePrefix = collection === 'codex' ? 'universe' : 'devlog';
  const result: Partial<Record<'en' | 'id', string>> = {};

  for (const loc of ['en', 'id'] as const) {
    const entries = await getCollection(collection);
    const match = getPublishedEntries(entries, loc).find((e) => e.data.translationKey === translationKey);
    if (match) {
      const locPrefix = loc === 'en' ? '' : 'id/';
      result[loc] = `${normBase}${locPrefix}${routePrefix}/${match.data.slug}/`;
    }
  }
  return result;
}

export async function getPublishedPageById(id: string) {
  const pages = await getCollection('pages');
  const publishedPages = pages.filter((p) => p.data.status === 'published').map((p) => p.data);
  const allProjects = await getCollection('projects');
  const allRoadmap = await getCollection('roadmap');
  validateStructuredPages(publishedPages, {
    publishedProjectIds: new Set(allProjects.filter((p) => p.data.status === 'published').map((p) => p.data.id ?? p.id)),
    publishedRoadmapIds: new Set(allRoadmap.filter((r) => r.data.status === 'published').map((r) => r.data.id ?? r.id)),
  });
  const match = publishedPages.find((p) => p.id === id);
  if (!match) {
    throw new Error(`Published page "${id}" not found in pages collection`);
  }
  return match;
}
