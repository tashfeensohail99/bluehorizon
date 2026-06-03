import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Journal — the SEO content engine (WEBSITE-PLAN.md §8.12, §11).
const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default('Blue Horizon Glamping'),
    category: z.string().default('Travel'),
    tone: z
      .enum(['aurora', 'forest', 'sunset', 'lake', 'mountain', 'night'])
      .default('aurora'),
    readMinutes: z.number().default(5),
    draft: z.boolean().default(false),
  }),
});

export const collections = { journal };
