import { z } from 'astro/zod';
import { contentBlockSchema } from './blocks.ts';

export const PAGE_TEMPLATES = ['home', 'catalogue', 'project-detail', 'editorial', 'studio', 'legal'] as const;
export const PUBLICATION_STATUSES = ['draft', 'reviewed', 'approved', 'published'] as const;
export const LOCALES = ['en', 'id'] as const;

export const pageSectionSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  visible: z.boolean().default(true),
  required: z.boolean().default(false),
  block: contentBlockSchema,
});

export const structuredPageSchema = z.object({
  id: z.string().min(1),
  locale: z.enum(LOCALES),
  translationKey: z.string().min(1),
  status: z.enum(PUBLICATION_STATUSES),
  route: z.string().regex(/^\/(?:[a-z0-9-]+\/)*$/),
  template: z.enum(PAGE_TEMPLATES),
  title: z.string().min(1),
  description: z.string().min(1),
  sections: z.array(pageSectionSchema).min(1),
});

export type StructuredPage = z.infer<typeof structuredPageSchema>;
export type PageSection = z.infer<typeof pageSectionSchema>;
