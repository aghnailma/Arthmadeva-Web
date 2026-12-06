import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DEVLOG_DIR = join(process.cwd(), 'src', 'content', 'devlog');
const DIST_DIR = join(process.cwd(), 'dist');

const SENTINEL_FILES = [
  {
    name: '__test_draft.md',
    content: `---
id: sentinel-draft
slug: sentinel-draft
title: SENTINEL_DRAFT_TITLE
summary: SENTINEL_DRAFT_SECRET
status: draft
locale: en
translationKey: sentinel-draft
category: engineering
---
SENTINEL_DRAFT_BODY`,
    sentinel: 'SENTINEL_DRAFT_SECRET',
  },
  {
    name: '__test_reviewed.md',
    content: `---
id: sentinel-reviewed
slug: sentinel-reviewed
title: SENTINEL_REVIEWED_TITLE
summary: SENTINEL_REVIEWED_SECRET
status: reviewed
locale: en
translationKey: sentinel-reviewed
category: engineering
---
SENTINEL_REVIEWED_BODY`,
    sentinel: 'SENTINEL_REVIEWED_SECRET',
  },
  {
    name: '__test_approved.md',
    content: `---
id: sentinel-approved
slug: sentinel-approved
title: SENTINEL_APPROVED_TITLE
summary: SENTINEL_APPROVED_SECRET
status: approved
locale: en
translationKey: sentinel-approved
category: engineering
---
SENTINEL_APPROVED_BODY`,
    sentinel: 'SENTINEL_APPROVED_SECRET',
  },
  {
    name: '__test_future.md',
    content: `---
id: sentinel-future
slug: sentinel-future
title: SENTINEL_FUTURE_TITLE
summary: SENTINEL_FUTURE_SECRET
status: published
locale: en
translationKey: sentinel-future
publishedAt: 2099-01-01
category: engineering
---
SENTINEL_FUTURE_BODY`,
    sentinel: 'SENTINEL_FUTURE_SECRET',
  },
  {
    name: '__test_published.md',
    content: `---
id: sentinel-published
slug: sentinel-published
title: SENTINEL_PUBLISHED_TITLE
summary: SENTINEL_PUBLISHED_VISIBLE
status: published
locale: en
translationKey: sentinel-published
publishedAt: 2026-12-01
category: engineering
---
SENTINEL_PUBLISHED_BODY`,
    sentinel: 'SENTINEL_PUBLISHED_VISIBLE',
    shouldExist: true,
  },
];

function collectHtmlFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) results.push(...collectHtmlFiles(full));
    else if (entry.name.endsWith('.html')) results.push(full);
  }
  return results;
}

let assertions = 0;

try {
  for (const f of SENTINEL_FILES) {
    writeFileSync(join(DEVLOG_DIR, f.name), f.content, 'utf8');
  }

  execSync('npm run build', { stdio: 'pipe' });

  const devlogIndex = readFileSync(join(DIST_DIR, 'devlog', 'index.html'), 'utf8');
  assert.ok(devlogIndex.includes('SENTINEL_PUBLISHED_TITLE'), 'Published fixture missing from /devlog/');
  assertions += 1;

  assert.ok(existsSync(join(DIST_DIR, 'devlog', 'sentinel-published', 'index.html')), 'Published detail route missing');
  assertions += 1;

  const allHtml = collectHtmlFiles(DIST_DIR);
  for (const f of SENTINEL_FILES.filter((x) => !x.shouldExist)) {
    assert.ok(!existsSync(join(DIST_DIR, 'devlog', f.name.replace('__test_', 'sentinel-').replace('.md', ''), 'index.html')), `Unpublished detail route generated for ${f.name}`);
    assertions += 1;
    for (const htmlFile of allHtml) {
      const content = readFileSync(htmlFile, 'utf8');
      assert.ok(!content.includes(f.sentinel), `Unpublished sentinel "${f.sentinel}" leaked into ${htmlFile}`);
      assertions += 1;
    }
  }

  console.log(`ISOLATED PUBLICATION LEAKAGE INTEGRATION TEST PASSED (${assertions} assertions).`);
} finally {
  for (const f of SENTINEL_FILES) {
    const p = join(DEVLOG_DIR, f.name);
    if (existsSync(p)) rmSync(p);
  }
}
