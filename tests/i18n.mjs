import assert from 'node:assert/strict';
import { DICTIONARIES, getDictionary } from '../src/i18n/dictionaries.ts';
import { detectLocale, formatLocaleDate, localizedUrl, resolveEquivalentRoute } from '../src/i18n/routing.ts';
import { validateTranslationRelationships } from '../src/utils/governance.ts';

let assertions = 0;
function check(fn) {
  fn();
  assertions += 1;
}

// 1. Dictionary key consistency
const enKeys = Object.keys(DICTIONARIES.en);
const idKeys = Object.keys(DICTIONARIES.id);
check(() => assert.deepEqual(enKeys, idKeys));
for (const section of enKeys) {
  const enSub = Object.keys(DICTIONARIES.en[section]);
  const idSub = Object.keys(DICTIONARIES.id[section]);
  check(() => assert.deepEqual(enSub, idSub));
  for (const k of enSub) {
    check(() => assert.ok(DICTIONARIES.en[section][k].length > 0));
    check(() => assert.ok(DICTIONARIES.id[section][k].length > 0));
  }
}
check(() => assert.equal(getDictionary('id').nav.home, 'Beranda'));

// 2. Locale detection (root and subpath)
check(() => assert.equal(detectLocale('/projects/', '/'), 'en'));
check(() => assert.equal(detectLocale('/id/projects/', '/'), 'id'));
check(() => assert.equal(detectLocale('/arthmadeva-test/projects/', '/arthmadeva-test/'), 'en'));
check(() => assert.equal(detectLocale('/arthmadeva-test/id/projects/', '/arthmadeva-test/'), 'id'));

// 3. Localized URLs (root and subpath, no duplicate base)
check(() => assert.equal(localizedUrl('projects/', 'en', '/'), '/projects/'));
check(() => assert.equal(localizedUrl('projects/', 'id', '/'), '/id/projects/'));
check(() => assert.equal(localizedUrl('projects/', 'en', '/arthmadeva-test/'), '/arthmadeva-test/projects/'));
check(() => assert.equal(localizedUrl('projects/', 'id', '/arthmadeva-test/'), '/arthmadeva-test/id/projects/'));

// 4. Equivalent route resolution
check(() => assert.equal(resolveEquivalentRoute('/projects/', 'id', '/'), '/id/projects/'));
check(() => assert.equal(resolveEquivalentRoute('/id/projects/', 'en', '/'), '/projects/'));
check(() => assert.equal(resolveEquivalentRoute('/arthmadeva-test/id/about/', 'en', '/arthmadeva-test/'), '/arthmadeva-test/about/'));

// 5. Locale date formatting
const sampleDate = new Date('2026-12-06T00:00:00Z');
check(() => assert.ok(formatLocaleDate(sampleDate, 'en').includes('2026')));
check(() => assert.ok(formatLocaleDate(sampleDate, 'id').includes('2026')));

// 6. Translation relationship validation
check(() =>
  validateTranslationRelationships([
    { data: { id: '1', slug: 'a', status: 'published', locale: 'en', translationKey: 'k1' } },
    { data: { id: '2', slug: 'a-id', status: 'published', locale: 'id', translationKey: 'k1' } },
  ]),
);
check(() =>
  assert.throws(
    () =>
      validateTranslationRelationships([
        { data: { id: '1', slug: 'a', status: 'published', locale: 'en', translationKey: 'k1' } },
        { data: { id: '2', slug: 'b', status: 'published', locale: 'en', translationKey: 'k1' } },
      ]),
    /Duplicate translationKey/,
  ),
);

console.log(`I18N & ROUTING TESTS PASSED (${assertions} assertions).`);
