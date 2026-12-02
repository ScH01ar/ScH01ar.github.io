import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // Original Hexo URL slug. The glob loader uses this as the entry id so
    // /notes/<slug> keeps the old path's casing.
    slug: z.string(),
  }),
});

export const collections = { notes };
