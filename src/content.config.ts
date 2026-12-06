import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { structuredPageSchema } from './schemas/pages';

export const PUBLICATION_STATUSES = ['draft', 'reviewed', 'approved', 'published'] as const;
export const LOCALES = ['en', 'id'] as const;

const baseFields = {
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  status: z.enum(PUBLICATION_STATUSES),
  locale: z.enum(LOCALES).default('en'),
  translationKey: z.string().min(1),
  publishedAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
};

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    ...baseFields,
    franchise: z.string().min(1),
    format: z.string().min(1),
    developmentStatus: z.string().min(1),
    accent: z.enum(['ember', 'mystic', 'nature']),
    featured: z.boolean().default(false),
    routeSlug: z.string().min(1),
  }),
});

const codex = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/codex' }),
  schema: z.object({
    ...baseFields,
    category: z.enum(['power', 'characters', 'world']),
    projectId: z.string().min(1),
    spoilerLevel: z.enum(['none', 'mild']).default('none'),
  }),
});

const devlog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/devlog' }),
  schema: z.object({
    ...baseFields,
    category: z.enum(['engineering', 'design', 'studio', 'worldbuilding']),
    tags: z.array(z.string().min(1)).default([]),
    projectId: z.string().min(1).optional(),
    featured: z.boolean().default(false),
  }),
});

const roadmap = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/roadmap', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    ...baseFields,
    stepOrder: z.number().int().positive(),
    platformStatus: z.string().min(1),
    projectId: z.string().min(1).optional(),
  }),
});

const media = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/media' }),
  schema: z.object({
    ...baseFields,
    mediaType: z.enum(['screenshot', 'concept-art', 'trailer', 'wallpaper', 'soundtrack', 'press']),
    assetPath: z.string().min(1),
    altText: z.string().min(1),
    provenance: z.string().min(1),
    rights: z.string().min(1),
    projectId: z.string().min(1).optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/pages' }),
  schema: structuredPageSchema,
});

export const collections = { projects, codex, devlog, roadmap, media, pages };
