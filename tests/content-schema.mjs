import assert from 'node:assert/strict';

// Inline mirror of fail-closed governance logic for isolated fixture testing
function isPubliclyPublishable(entry) {
  return entry.data.status === 'published';
}

function getPublishedEntries(entries, locale = 'en') {
  const seenSlugs = new Set();
  const seenIds = new Set();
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

let passed = 0;

// 1. Fail-closed publication status filtering
const fixtures = [
  { data: { id: '1', slug: 'a', status: 'draft', locale: 'en' } },
  { data: { id: '2', slug: 'b', status: 'reviewed', locale: 'en' } },
  { data: { id: '3', slug: 'c', status: 'approved', locale: 'en' } },
  { data: { id: '4', slug: 'd', status: 'published', locale: 'en' } },
  { data: { id: '5', slug: 'd', status: 'published', locale: 'id' } },
];
const enPublished = getPublishedEntries(fixtures, 'en');
assert.equal(enPublished.length, 1);
assert.equal(enPublished[0].data.id, '4');
passed += 1;

// 2. Empty collection handling
assert.deepEqual(getPublishedEntries([], 'en'), []);
passed += 1;

// 3. Duplicate ID rejection
assert.throws(
  () => getPublishedEntries([
    { data: { id: 'dup', slug: 'a', status: 'published', locale: 'en' } },
    { data: { id: 'dup', slug: 'b', status: 'published', locale: 'en' } },
  ]),
  /Duplicate content id/,
);
passed += 1;

// 4. Duplicate locale:slug rejection
assert.throws(
  () => getPublishedEntries([
    { data: { id: '1', slug: 'same', status: 'published', locale: 'en' } },
    { data: { id: '2', slug: 'same', status: 'published', locale: 'en' } },
  ]),
  /Duplicate content slug/,
);
passed += 1;

console.log(`CONTENT SCHEMA & GOVERNANCE TESTS PASSED (${passed} test suites).`);
