import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const HOME_EN_JSON = join(process.cwd(), 'src', 'content', 'pages', 'en', 'home.json');
const HOME_ID_JSON = join(process.cwd(), 'src', 'content', 'pages', 'id', 'home.json');
const NAV_JSON = join(process.cwd(), 'src', 'content', 'site', 'navigation.json');

const origEn = readFileSync(HOME_EN_JSON, 'utf8');
const origId = readFileSync(HOME_ID_JSON, 'utf8');
const origNav = readFileSync(NAV_JSON, 'utf8');

let assertions = 0;

try {
  // 1. Positive editing: metadata, heading, variant, section reordering, hiding optional section, ID content, and navigation JSON
  const enData = JSON.parse(origEn);
  enData.title = 'ACCEPTANCE_TITLE_EN';
  enData.description = 'ACCEPTANCE_DESC_EN';
  enData.sections[0].block.heading = 'ACCEPTANCE_HEADING_EN';
  enData.sections[0].block.variant = 'editorial';
  // Reorder optional sections (explore before showcase) and hide showcase
  const showcase = { ...enData.sections[1], visible: false };
  const explore = enData.sections[2];
  enData.sections = [enData.sections[0], explore, showcase];
  writeFileSync(HOME_EN_JSON, JSON.stringify(enData, null, 2), 'utf8');

  const idData = JSON.parse(origId);
  idData.sections[0].block.heading = 'ACCEPTANCE_HEADING_ID';
  writeFileSync(HOME_ID_JSON, JSON.stringify(idData, null, 2), 'utf8');

  const navData = JSON.parse(origNav);
  navData.mainNav = navData.mainNav.filter((item) => item.key !== 'devlog');
  writeFileSync(NAV_JSON, JSON.stringify(navData, null, 2), 'utf8');

  execSync('npm run build', { stdio: 'pipe' });

  const htmlEn = readFileSync(join(process.cwd(), 'dist', 'index.html'), 'utf8');
  assert.ok(htmlEn.includes('<title>ACCEPTANCE_TITLE_EN</title>'), 'Edited title missing');
  assertions += 1;
  assert.ok(htmlEn.includes('ACCEPTANCE_DESC_EN'), 'Edited description missing');
  assertions += 1;
  assert.ok(htmlEn.includes('ACCEPTANCE_HEADING_EN'), 'Edited EN heading missing');
  assertions += 1;
  assert.ok(htmlEn.includes('Explore Arthmadeva'), 'Reordered explore section missing');
  assertions += 1;
  assert.ok(!htmlEn.includes('ARVENDH Projects'), 'Hidden optional showcase section still rendered');
  assertions += 1;
  assert.ok(!htmlEn.includes('href="/devlog/">Devlog</a>'), 'Removed devlog nav item still rendered');
  assertions += 1;

  const htmlId = readFileSync(join(process.cwd(), 'dist', 'id', 'index.html'), 'utf8');
  assert.ok(htmlId.includes('ACCEPTANCE_HEADING_ID'), 'Edited ID heading missing');
  assertions += 1;

  // 2. Negative editing: build must reject hidden required section & unpublished project reference
  const badRequired = JSON.parse(origEn);
  badRequired.sections[0].visible = false;
  writeFileSync(HOME_EN_JSON, JSON.stringify(badRequired, null, 2), 'utf8');
  assert.throws(() => execSync('npm run build', { stdio: 'pipe' }), 'Build should reject hidden required section');
  assertions += 1;

  const badRef = JSON.parse(origEn);
  badRef.sections[1].block.projectIds = ['nonexistent-project'];
  writeFileSync(HOME_EN_JSON, JSON.stringify(badRef, null, 2), 'utf8');
  assert.throws(() => execSync('npm run build', { stdio: 'pipe' }), 'Build should reject unpublished/missing project reference');
  assertions += 1;

  console.log(`CONTENT EDITING ACCEPTANCE TEST PASSED (${assertions} assertions).`);
} finally {
  writeFileSync(HOME_EN_JSON, origEn, 'utf8');
  writeFileSync(HOME_ID_JSON, origId, 'utf8');
  writeFileSync(NAV_JSON, origNav, 'utf8');
}
