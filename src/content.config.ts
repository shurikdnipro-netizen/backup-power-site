import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles', generateId: ({ data }) => String(data.slug) }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    meta_description: z.string(),
    target_keyword: z.string().optional(),
    page_type: z.string().optional(),
    hub: z.enum(['sizing', 'reviews', 'home-backup', 'prep']),
    order: z.number().default(100),
    last_checked: z.coerce.date(),
    draft: z.boolean().default(false),
  }).passthrough(),
});

export const collections = { articles };
