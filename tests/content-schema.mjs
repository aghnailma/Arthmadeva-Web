import assert from 'node:assert/strict';
import { getPublishedEntries, isPubliclyPublishable, validateProjectRelationships } from '../src/utils/governance.ts';

let assertions = 0;
function check(fn) {
  fn();
  assertions += 1;
}

const now = new Date('2026-12-06T12:00:00Z');
const future = new Date('2027-01-01T00:00:00Z');
const past = new Date('2026-12-01T00:00:00Z');

// 1. Fail-closed publication status & future date filtering
const fixtures = [
  { data: { id: '1', slug: 'a', status: 'draft', locale: 'en', translationKey: 'k1' } },
  { data: { id: '2', slug: 'b', status: 'reviewed', locale: 'en', translationKey: 'k2' } },
  { data: { id: '3', slug: 'c', status: 'approved', locale: 'en', translationKey: 'k3' } },
  { data: { id: '4', slug: 'd', status: 'published', locale: 'en', translationKey: 'k4', publishedAt: past } },
  { data: { id: '5', slug: 'd', status: 'published', locale: 'id', translationKey: 'k4', publishedAt: past } },
  { data: { id: '6', slug: 'e', status: 'published', locale: 'en', translationKey: 'k5', publishedAt: future } },
];

const enPublished = getPublishedEntries(fixtures, 'en', now);
check(() => assert.equal(enPublished.length, 1));
check(() => assert.equal(enPublished[0].data.id, '4'));
check(() => assert.equal(isPubliclyPublishable(fixtures[0], now), false));
check(() => assert.equal(isPubliclyPublishable(fixtures[5], now), false));
check(() => assert.equal(isPubliclyPublishable(fixtures[3], now), true));

// 2. Empty collection handling
check(() => assert.deepEqual(getPublishedEntries([], 'en', now), []));

// 3. Duplicate ID rejection
check(() =>
  assert.throws(
    () =>
      getPublishedEntries([
        { data: { id: 'dup', slug: 'a', status: 'published', locale: 'en', translationKey: 'k1' } },
        { data: { id: 'dup', slug: 'b', status: 'published', locale: 'en', translationKey: 'k2' } },
      ]),
    /Duplicate content id/,
  ),
);

// 4. Duplicate locale:slug rejection
check(() =>
  assert.throws(
    () =>
      getPublishedEntries([
        { data: { id: '1', slug: 'same', status: 'published', locale: 'en', translationKey: 'k1' } },
        { data: { id: '2', slug: 'same', status: 'published', locale: 'en', translationKey: 'k2' } },
      ]),
    /Duplicate content slug/,
  ),
);

// 5. Project relationship integrity
const publishedProjects = new Set(['project-hota']);
check(() =>
  validateProjectRelationships(
    [{ data: { id: 'c1', slug: 'c1', status: 'published', locale: 'en', translationKey: 'c1', projectId: 'project-hota' } }],
    publishedProjects,
  ),
);
check(() =>
  assert.throws(
    () =>
      validateProjectRelationships(
        [{ data: { id: 'c2', slug: 'c2', status: 'published', locale: 'en', translationKey: 'c2', projectId: 'missing-proj' } }],
        publishedProjects,
      ),
    /missing or unpublished projectId/,
  ),
);

console.log(`CONTENT GOVERNANCE TESTS PASSED (${assertions} assertions across 5 test groups against src/utils/governance.ts).`);
