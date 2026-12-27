import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** One JSON file per piece in src/data/work/. Adding a piece later = adding one file; its article page builds itself. */
const work = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/work' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['published', 'written-for', 'sample']),
    format: z.string(),
    topic: z.enum(['personal-finance', 'markets', 'fintech', 'crypto', 'trade', 'business']),
    /** Portfolio filter tab (see `portfolioSections` in src/content/site.ts). Leave out to list the piece under "All" only. */
    section: z.enum(['trade', 'fintech-ai', 'markets-wealthtech', 'personal-finance', 'auto', 'long-scripts', 'short-scripts']).optional(),
    outlet: z.string(),
    date: z.string().optional(),
    sortDate: z.string().optional(),
    language: z.literal('Hinglish').optional(),
    summary: z.string(),
    quote: z.string().optional(),
    excerpt: z.array(z.string()).optional(),
    body: z.array(z.string()).optional(),
    note: z.string().optional(),
    url: z.string().url(),
    linkLabel: z.string(),
    verified: z.boolean().default(true),
  }),
});

export const collections = { work };
