import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Files whose names start with "_" (like _template.md) are ignored.
const pattern = '**/[^_]*.md';

const blog = defineCollection({
  loader: glob({ pattern, base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tag: z.string(),
    summary: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
    sample: z.boolean().default(false),
  }),
});

const golf = defineCollection({
  loader: glob({ pattern, base: './src/content/golf' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Course', 'Equipment', 'Accessory']),
    date: z.coerce.date(),
    summary: z.string(),
    score: z.number().min(0).max(10),
    specs: z.record(z.string(), z.coerce.string()).default({}),
    liked: z.string().default(''),
    disliked: z.string().default(''),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
    sample: z.boolean().default(false),
  }),
});

const drives = defineCollection({
  loader: glob({ pattern, base: './src/content/drives' }),
  schema: z.object({
    title: z.string(),
    episode: z.number(),
    date: z.coerce.date(),
    summary: z.string(),
    miles: z.coerce.string().default(''),
    duration: z.coerce.string().default(''),
    youtube: z.string().optional(),
    commentary: z
      .array(z.object({ time: z.coerce.string(), line: z.string() }))
      .default([]),
    ratings: z
      .array(z.object({ value: z.coerce.string(), label: z.string() }))
      .default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
    sample: z.boolean().default(false),
  }),
});

export const collections = { blog, golf, drives };
