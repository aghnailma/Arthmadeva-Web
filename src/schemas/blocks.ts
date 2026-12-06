import { z } from 'astro/zod';

export const safeUrlSchema = z
  .string()
  .min(1)
  .refine((val) => {
    const trimmed = val.trim();
    if (trimmed.startsWith('//')) return false;
    return trimmed.startsWith('/') || /^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed);
  }, 'Only relative (/...) or https/mailto URLs are allowed');

const ctaLinkSchema = z.object({
  label: z.string().min(1),
  href: safeUrlSchema,
  variant: z.enum(['primary', 'secondary']).default('primary'),
});

export const heroBlockSchema = z.object({
  type: z.literal('hero'),
  variant: z.enum(['studio', 'editorial']).default('studio'),
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  accentText: z.string().optional(),
  summary: z.string().min(1),
  actions: z.array(ctaLinkSchema).max(2).default([]),
});

export const richTextBlockSchema = z.object({
  type: z.literal('rich-text'),
  variant: z.enum(['default', 'provisional']).default('default'),
  eyebrow: z.string().optional(),
  heading: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(1),
});

export const projectShowcaseBlockSchema = z.object({
  type: z.literal('project-showcase'),
  variant: z.enum(['featured-grid', 'catalogue']).default('featured-grid'),
  eyebrow: z.string().optional(),
  heading: z.string().min(1),
  projectIds: z.array(z.string().min(1)).min(1),
});

export const featureGridBlockSchema = z.object({
  type: z.literal('feature-grid'),
  variant: z.enum(['cards', 'pillars']).default('cards'),
  eyebrow: z.string().optional(),
  heading: z.string().min(1),
  items: z.array(
    z.object({
      badge: z.string().optional(),
      title: z.string().min(1),
      description: z.string().min(1),
      link: ctaLinkSchema.optional(),
    }),
  ).min(1),
});

export const articleFeedBlockSchema = z.object({
  type: z.literal('article-feed'),
  variant: z.enum(['devlog', 'codex']).default('devlog'),
  heading: z.string().min(1),
  collection: z.enum(['devlog', 'codex']),
  emptyMessage: z.string().min(1),
});

export const roadmapTimelineBlockSchema = z.object({
  type: z.literal('roadmap-timeline'),
  variant: z.enum(['platforms']).default('platforms'),
  heading: z.string().min(1),
  roadmapIds: z.array(z.string().min(1)).min(1),
  footnote: z.string().optional(),
});

export const ctaBlockSchema = z.object({
  type: z.literal('cta'),
  variant: z.enum(['inline', 'banner']).default('inline'),
  heading: z.string().min(1),
  summary: z.string().optional(),
  action: ctaLinkSchema,
});

export const emptyStateBlockSchema = z.object({
  type: z.literal('empty-state'),
  variant: z.enum(['neutral', 'archive']).default('neutral'),
  badge: z.string().min(1),
  heading: z.string().min(1),
  message: z.string().min(1),
  action: ctaLinkSchema.optional(),
});

export const contentBlockSchema = z.discriminatedUnion('type', [
  heroBlockSchema,
  richTextBlockSchema,
  projectShowcaseBlockSchema,
  featureGridBlockSchema,
  articleFeedBlockSchema,
  roadmapTimelineBlockSchema,
  ctaBlockSchema,
  emptyStateBlockSchema,
]);

export type ContentBlock = z.infer<typeof contentBlockSchema>;
export const SUPPORTED_BLOCK_TYPES = [
  'hero',
  'rich-text',
  'project-showcase',
  'feature-grid',
  'article-feed',
  'roadmap-timeline',
  'cta',
  'empty-state',
] as const;
