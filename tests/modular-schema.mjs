import assert from 'node:assert/strict';
import { SITE_CONFIG } from '../src/config/site.ts';
import { contentBlockSchema, safeUrlSchema } from '../src/schemas/blocks.ts';
import { structuredPageSchema } from '../src/schemas/pages.ts';
import { validateStructuredPages } from '../src/utils/page-validation.ts';

let assertions = 0;
function check(fn) {
  fn();
  assertions += 1;
}

const validHome = {
  id: 'page-home-en',
  locale: 'en',
  translationKey: 'page-home',
  status: 'published',
  route: '/',
  template: 'home',
  title: 'Arthmadeva Interactive',
  description: SITE_CONFIG.description.en,
  sections: [
    {
      id: 'hero',
      visible: true,
      required: true,
      block: {
        type: 'hero',
        variant: 'studio',
        eyebrow: 'INDEPENDENT CREATIVE STUDIO',
        heading: 'Creating worlds.',
        accentText: 'Inspiring journeys.',
        summary: SITE_CONFIG.description.en,
        actions: [{ label: 'Explore Projects', href: '/projects/', variant: 'primary' }],
      },
    },
    {
      id: 'showcase',
      visible: true,
      required: false,
      block: {
        type: 'project-showcase',
        variant: 'featured-grid',
        heading: 'ARVENDH Projects',
        projectIds: ['project-hota'],
      },
    },
  ],
};

// 1. Valid page & JSON round-trip
const parsed = structuredPageSchema.parse(JSON.parse(JSON.stringify(validHome)));
check(() => assert.equal(parsed.id, 'page-home-en'));
check(() =>
  validateStructuredPages([parsed], {
    publishedProjectIds: new Set(['project-hota']),
    publishedRoadmapIds: new Set(['roadmap-windows']),
  }),
);

// 2. Invalid page template & unknown block type & invalid variant
check(() => assert.throws(() => structuredPageSchema.parse({ ...validHome, template: 'unknown-tpl' })));
check(() => assert.throws(() => contentBlockSchema.parse({ type: 'arbitrary-html', html: '<script>' })));
check(() =>
  assert.throws(() =>
    contentBlockSchema.parse({
      type: 'hero',
      variant: 'neon-glow',
      eyebrow: 'X',
      heading: 'Y',
      summary: 'Z',
    }),
  ),
);

// 3. Unsafe URLs rejected
check(() => assert.throws(() => safeUrlSchema.parse('javascript:alert(1)')));
check(() => assert.throws(() => safeUrlSchema.parse(' javascript:alert(1)')));
check(() => assert.throws(() => safeUrlSchema.parse('//evil.example/path')));
check(() => assert.throws(() => safeUrlSchema.parse('data:text/html,<script>')));
check(() => assert.equal(safeUrlSchema.parse('/projects/'), '/projects/'));

// 4. Duplicate page IDs, conflicting routes, duplicate section IDs, hidden required section, missing project ref
check(() =>
  assert.throws(
    () =>
      validateStructuredPages(
        [parsed, { ...parsed, route: '/other/' }],
        { publishedProjectIds: new Set(['project-hota']), publishedRoadmapIds: new Set() },
      ),
    /Duplicate page id/,
  ),
);
check(() =>
  assert.throws(
    () =>
      validateStructuredPages(
        [parsed, { ...parsed, id: 'page-home-dup' }],
        { publishedProjectIds: new Set(['project-hota']), publishedRoadmapIds: new Set() },
      ),
    /Conflicting route/,
  ),
);
check(() =>
  assert.throws(
    () =>
      validateStructuredPages(
        [{ ...parsed, sections: [parsed.sections[0], parsed.sections[0]] }],
        { publishedProjectIds: new Set(['project-hota']), publishedRoadmapIds: new Set() },
      ),
    /Duplicate section id/,
  ),
);
check(() =>
  assert.throws(
    () =>
      validateStructuredPages(
        [{ ...parsed, sections: [{ ...parsed.sections[0], visible: false }] }],
        { publishedProjectIds: new Set(['project-hota']), publishedRoadmapIds: new Set() },
      ),
    /cannot be hidden/,
  ),
);
check(() =>
  assert.throws(
    () =>
      validateStructuredPages([parsed], {
        publishedProjectIds: new Set(),
        publishedRoadmapIds: new Set(),
      }),
    /unpublished\/missing project/,
  ),
);

console.log(`MODULAR SCHEMA & VALIDATION TESTS PASSED (${assertions} assertions).`);
