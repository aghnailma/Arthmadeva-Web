import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST_DIR = join(process.cwd(), 'dist');
const BASE = (process.env.SITE_BASE ?? '/').replace(/\/?$/, '/');

const EN_ROUTES = [
  '/',
  '/projects/',
  '/projects/hota/',
  '/projects/first-flame/',
  '/universe/',
  '/devlog/',
  '/roadmap/',
  '/media/',
  '/about/',
  '/community/',
  '/support/',
  '/privacy/',
];

const ID_ROUTES = EN_ROUTES.map((r) => (r === '/' ? '/id/' : `/id${r}`));
const ROUTES = [...EN_ROUTES, ...ID_ROUTES];

const UNAPPROVED_LORE = ['Raevendra', 'Naevyra', 'Nature Restoration'];

let checks = 0;
const failures = [];

function assert(cond, msg) {
  checks += 1;
  if (!cond) failures.push(msg);
}

for (const route of ROUTES) {
  const relFile = route === '/' ? 'index.html' : `${route.slice(1)}index.html`;
  const filePath = join(DIST_DIR, relFile);
  assert(existsSync(filePath), `Missing route file: ${relFile}`);
  if (!existsSync(filePath)) continue;

  const html = readFileSync(filePath, 'utf8');
  const expectedLang = route.startsWith('/id/') ? 'id' : 'en';
  assert(new RegExp(`<html[^>]+lang="${expectedLang}"`, 'i').test(html), `Expected lang="${expectedLang}" in ${relFile}`);
  assert(/<title>[^<]+<\/title>/i.test(html), `Missing <title> in ${relFile}`);
  assert(/<meta\s+name="description"\s+content="[^"]+"/i.test(html), `Missing meta description in ${relFile}`);
  assert(/id="main"/i.test(html), `Missing #main landmark in ${relFile}`);

  for (const term of UNAPPROVED_LORE) {
    assert(!html.includes(term), `Unapproved lore "${term}" leaked in ${relFile}`);
  }

  const attrRegex = /(?:href|src)="([^"]+)"/g;
  let match;
  while ((match = attrRegex.exec(html)) !== null) {
    const val = match[1];
    if (val.startsWith('http://') || val.startsWith('https://') || val.startsWith('data:')) continue;
    if (val.startsWith('#')) {
      const id = val.slice(1);
      assert(html.includes(`id="${id}"`), `Missing fragment #${id} in ${relFile}`);
      continue;
    }
    const cleanPath = val.split('#')[0].split('?')[0];
    if (BASE !== '/' && !cleanPath.startsWith(BASE)) {
      failures.push(`Link/asset "${val}" in ${relFile} does not respect SITE_BASE="${BASE}"`);
      checks += 1;
      continue;
    }
    const withoutBase = BASE === '/' ? cleanPath : `/${cleanPath.slice(BASE.length)}`;
    const targetRel = withoutBase.endsWith('/') ? `${withoutBase.slice(1)}index.html` : withoutBase.slice(1);
    assert(existsSync(join(DIST_DIR, targetRel)), `Broken local target "${val}" -> "${targetRel}" in ${relFile}`);
  }
}

if (failures.length > 0) {
  console.error(`DIST VALIDATION FAILED (${failures.length}/${checks} checks):\n` + failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`DIST VALIDATION PASSED (${checks} checks across ${ROUTES.length} routes, base="${BASE}").`);
}
