import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DEVLOG_DIR = join(process.cwd(), 'src', 'content', 'devlog');
const CODEX_DIR = join(process.cwd(), 'src', 'content', 'codex');
const DIST_DIR = join(process.cwd(), 'dist');

const FIXTURES = [
  // Devlog: unpublished sentinels
  {
    dir: DEVLOG_DIR,
    name: '__test_draft.md',
    content: `---\nid: s-draft\nslug: s-draft\ntitle: SENTINEL_DRAFT\nsummary: SENTINEL_DRAFT_SECRET\nstatus: draft\nlocale: en\ntranslationKey: s-draft\ncategory: engineering\n---\nBODY`,
    sentinel: 'SENTINEL_DRAFT_SECRET',
  },
  {
    dir: DEVLOG_DIR,
    name: '__test_reviewed.md',
    content: `---\nid: s-reviewed\nslug: s-reviewed\ntitle: SENTINEL_REVIEWED\nsummary: SENTINEL_REVIEWED_SECRET\nstatus: reviewed\nlocale: en\ntranslationKey: s-reviewed\ncategory: engineering\n---\nBODY`,
    sentinel: 'SENTINEL_REVIEWED_SECRET',
  },
  {
    dir: DEVLOG_DIR,
    name: '__test_approved.md',
    content: `---\nid: s-approved\nslug: s-approved\ntitle: SENTINEL_APPROVED\nsummary: SENTINEL_APPROVED_SECRET\nstatus: approved\nlocale: en\ntranslationKey: s-approved\ncategory: engineering\n---\nBODY`,
    sentinel: 'SENTINEL_APPROVED_SECRET',
  },
  {
    dir: DEVLOG_DIR,
    name: '__test_future.md',
    content: `---\nid: s-future\nslug: s-future\ntitle: SENTINEL_FUTURE\nsummary: SENTINEL_FUTURE_SECRET\nstatus: published\nlocale: en\ntranslationKey: s-future\npublishedAt: 2099-01-01\ncategory: engineering\n---\nBODY`,
    sentinel: 'SENTINEL_FUTURE_SECRET',
  },
  // Devlog: published EN-only (no ID translation)
  {
    dir: DEVLOG_DIR,
    name: '__test_devlog_en_only.md',
    content: `---\nid: s-devlog-en\nslug: sentinel-devlog-en-only\ntitle: SENTINEL_DEVLOG_EN\nsummary: SENTINEL_DEVLOG_EN_VISIBLE\nstatus: published\nlocale: en\ntranslationKey: s-devlog-en\npublishedAt: 2026-12-01\ncategory: engineering\n---\nBODY`,
    shouldExist: join('devlog', 'sentinel-devlog-en-only', 'index.html'),
  },
  // Codex: published EN + published ID with DIFFERENT localized slug
  {
    dir: CODEX_DIR,
    name: '__test_codex_en.md',
    content: `---\nid: s-codex-en\nslug: sentinel-codex-en\ntitle: SENTINEL_CODEX_EN\nsummary: SENTINEL_CODEX_EN_VISIBLE\nstatus: published\nlocale: en\ntranslationKey: s-codex-pair\ncategory: world\nprojectId: project-hota\n---\nBODY`,
    shouldExist: join('universe', 'sentinel-codex-en', 'index.html'),
  },
  {
    dir: CODEX_DIR,
    name: '__test_codex_id.md',
    content: `---\nid: s-codex-id\nslug: sentinel-codex-id-beda\ntitle: SENTINEL_CODEX_ID\nsummary: SENTINEL_CODEX_ID_VISIBLE\nstatus: published\nlocale: id\ntranslationKey: s-codex-pair\ncategory: world\nprojectId: project-hota-id\n---\nBODY`,
    shouldExist: join('id', 'universe', 'sentinel-codex-id-beda', 'index.html'),
  },
];

function collectTextArtifacts(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) results.push(...collectTextArtifacts(full));
    else if (/\.(?:html|js|json|txt|xml)$/i.test(entry.name)) results.push(full);
  }
  return results;
}

let assertions = 0;

try {
  for (const f of FIXTURES) {
    writeFileSync(join(f.dir, f.name), f.content, 'utf8');
  }

  execSync('npm run build', { stdio: 'pipe' });

  // Verify published routes exist
  for (const f of FIXTURES.filter((x) => x.shouldExist)) {
    assert.ok(existsSync(join(DIST_DIR, f.shouldExist)), `Missing expected route: ${f.shouldExist}`);
    assertions += 1;
  }

  // Verify EN-only devlog has NO lang-switcher link to /id/
  const enOnlyHtml = readFileSync(join(DIST_DIR, 'devlog', 'sentinel-devlog-en-only', 'index.html'), 'utf8');
  assert.ok(!enOnlyHtml.includes('class="lang-switcher"'), 'EN-only detail page should not render lang-switcher');
  assertions += 1;

  // Verify Codex EN links to different ID slug /id/universe/sentinel-codex-id-beda/
  const codexEnHtml = readFileSync(join(DIST_DIR, 'universe', 'sentinel-codex-en', 'index.html'), 'utf8');
  assert.ok(codexEnHtml.includes('/id/universe/sentinel-codex-id-beda/'), 'Codex EN missing counterpart link to /id/universe/sentinel-codex-id-beda/');
  assertions += 1;

  // Verify unpublished sentinels are absent from all generated text artifacts (HTML, JS, JSON)
  const allArtifacts = collectTextArtifacts(DIST_DIR);
  for (const f of FIXTURES.filter((x) => x.sentinel)) {
    for (const artifact of allArtifacts) {
      const content = readFileSync(artifact, 'utf8');
      assert.ok(!content.includes(f.sentinel), `Unpublished sentinel "${f.sentinel}" leaked into ${artifact}`);
      assertions += 1;
    }
  }

  console.log(`EXTENDED PUBLICATION & TRANSLATION INTEGRATION TEST PASSED (${assertions} assertions).`);
} finally {
  for (const f of FIXTURES) {
    const p = join(f.dir, f.name);
    if (existsSync(p)) rmSync(p);
  }
}
