import assert from 'node:assert/strict';
import { getPublishedEntries, isPubliclyPublishable } from '../src/utils/governance.ts';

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
assert.equal(isPubliclyPublishable(fixtures[0]), false);
assert.equal(isPubliclyPublishable(fixtures[3]), true);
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

console.log(`CONTENT GOVERNANCE TESTS PASSED (${passed} test suites against src/utils/governance.ts).`);
