import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.string(),
    topic: z.string(),
    readingMinutes: z.number(),
    relatedRepo: z.string().url().optional(),
    relatedRepoName: z.string().optional(),
  }),
});

export const collections = { notes };
