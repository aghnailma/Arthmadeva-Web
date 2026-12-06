import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const HOME_JSON = join(process.cwd(), 'src', 'content', 'pages', 'en', 'home.json');
const DIST_INDEX = join(process.cwd(), 'dist', 'index.html');
const original = readFileSync(HOME_JSON, 'utf8');

let assertions = 0;

try {
  const data = JSON.parse(original);
  data.description = 'ACCEPTANCE_TEST_DESCRIPTION';
  data.sections[0].block.heading = 'ACCEPTANCE_TEST_HEADING';
  // Hide optional 'explore' section
  data.sections[2].visible = false;
  writeFileSync(HOME_JSON, JSON.stringify(data, null, 2), 'utf8');

  execSync('npm run build', { stdio: 'pipe' });

  const html = readFileSync(DIST_INDEX, 'utf8');
  assert.ok(html.includes('ACCEPTANCE_TEST_HEADING'), 'Edited heading not reflected in dist/index.html');
  assertions += 1;
  assert.ok(html.includes('ACCEPTANCE_TEST_DESCRIPTION'), 'Edited description not reflected in dist/index.html');
  assertions += 1;
  assert.ok(!html.includes('Explore Arthmadeva'), 'Hidden optional section still rendered in dist/index.html');
  assertions += 1;

  console.log(`CONTENT EDITING ACCEPTANCE TEST PASSED (${assertions} assertions).`);
} finally {
  writeFileSync(HOME_JSON, original, 'utf8');
}
