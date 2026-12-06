export type PublicationStatus = 'draft' | 'reviewed' | 'approved' | 'published';

export interface PublishableData {
  id: string;
  slug: string;
  status: PublicationStatus;
  locale: 'en' | 'id';
  translationKey: string;
  publishedAt?: Date;
  projectId?: string;
}

/**
 * Fail-closed publication gate: only entries explicitly marked `published`
 * (and not scheduled in the future) are eligible for public output.
 */
export function isPubliclyPublishable<T extends PublishableData>(entry: { data: T }, now: Date = new Date()): boolean {
  if (entry.data.status !== 'published') return false;
  if (entry.data.publishedAt && entry.data.publishedAt.getTime() > now.getTime()) return false;
  return true;
}

export function getPublishedEntries<E extends { data: PublishableData }>(
  entries: E[],
  locale: 'en' | 'id' = 'en',
  now: Date = new Date(),
): E[] {
  const seenSlugs = new Set<string>();
  const seenIds = new Set<string>();

  return entries.filter((entry) => {
    if (seenIds.has(entry.data.id)) {
      throw new Error(`Duplicate content id detected: "${entry.data.id}"`);
    }
    seenIds.add(entry.data.id);

    const localeSlug = `${entry.data.locale}:${entry.data.slug}`;
    if (seenSlugs.has(localeSlug)) {
      throw new Error(`Duplicate content slug detected: "${localeSlug}"`);
    }
    seenSlugs.add(localeSlug);

    return isPubliclyPublishable(entry, now) && entry.data.locale === locale;
  });
}

export function validateProjectRelationships<T extends PublishableData>(
  entries: Array<{ data: T }>,
  publishedProjectIds: Set<string>,
) {
  for (const entry of entries) {
    if (entry.data.projectId && !publishedProjectIds.has(entry.data.projectId)) {
      throw new Error(`Entry "${entry.data.id}" references missing or unpublished projectId "${entry.data.projectId}"`);
    }
  }
}

export function validateTranslationRelationships<T extends PublishableData>(entries: Array<{ data: T }>) {
  const seen = new Set<string>();
  for (const entry of entries) {
    const key = `${entry.data.locale}:${entry.data.translationKey}`;
    if (seen.has(key)) {
      throw new Error(`Duplicate translationKey for locale "${key}" in entry "${entry.data.id}"`);
    }
    seen.add(key);
  }
}
