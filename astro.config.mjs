import { defineConfig } from 'astro/config';

// Set SITE_URL only when the final deployment origin is known.
const site = process.env.SITE_URL || undefined;
const base = process.env.SITE_BASE || '/';
export default defineConfig({ site, base, output: 'static' });
