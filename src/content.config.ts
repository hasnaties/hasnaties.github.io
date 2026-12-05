import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const badge = z.enum(['Benchmark', 'Staging', 'Prototype']);

const metric = z.object({
  value: z.string(),
  label: z.string(),
  badge: badge.optional(),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    /** Shorter <title> when the page title would pass 60 characters */
    seoTitle: z.string().optional(),
    /** Short project name used in breadcrumbs and Win cards, e.g. "Call-center AI" */
    short: z.string(),
    eyebrow: z.string(),
    description: z.string(),
    outcome: z.string(),
    date: z.coerce.date(),
    order: z.number(),
    draft: z.boolean().default(false),
    role: z.string(),
    dates: z.string(),
    client: z.string(),
    team: z.string().optional(),
    status: badge.optional(),
    tags: z.array(z.string()),
    /** Up to 3 chips on the case-study card */
    metrics: z.array(metric).max(3),
    tldr: z.array(z.string()).length(3),
    ogImage: z.string().optional(),
  }),
});

const wins = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/wins' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(),
    order: z.number(),
    draft: z.boolean().default(false),
    result: z.string(),
    badge: badge.optional(),
    /** A `work` entry id, or a plain label such as "Side work" */
    parent: z.string(),
    tags: z.array(z.string()),
    ogImage: z.string().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    /** Related case study (`work` entry id) */
    related: z.string().optional(),
    tags: z.array(z.string()).default([]),
    ogImage: z.string().optional(),
  }),
});

export const collections = { work, wins, writing };
