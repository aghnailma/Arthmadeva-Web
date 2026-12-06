export type PublicationStatus = 'draft' | 'reviewed' | 'approved' | 'published';

export interface PublishableData {
  id: string;
  slug: string;
  status: PublicationStatus;
  locale: 'en' | 'id';
}

/**
 * Fail-closed publication gate: only entries explicitly marked `published`
 * are eligible for public routes, indexes, feeds, or generated metadata.
 */
export function isPubliclyPublishable<T extends PublishableData>(entry: { data: T }): boolean {
  return entry.data.status === 'published';
}

export function getPublishedEntries<T extends PublishableData>(entries: Array<{ data: T }>, locale: 'en' | 'id' = 'en') {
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

    return isPubliclyPublishable(entry) && entry.data.locale === locale;
  });
}
