import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The services a project can be filed under; the Projects page filters by these
export const projectServices = ['Design', 'Construction', 'Fit-out', 'Restoration'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      place: z.string(),
      service: z.enum(projectServices),
      year: z.number().int(),
      size: z.string(),
      cover: image(),
      coverAlt: z.string().min(8),
      coverPosition: z.string().default('50% 50%'), // CSS object-position for cropped views
      featured: z.number().int().optional(), // 1 to 5 puts it in the home page strip
      order: z.number().int().optional(), // position on the Projects page, lowest first; unset ones follow, newest first
      client: z.string().optional(), // first row of the facts list on the project page
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      // Extra photos on the project page, shown in pairs of different heights
      gallery: z.array(z.object({ src: image(), alt: z.string().min(8), caption: z.string().optional() })).default([]),
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
  }),
});

export const collections = { projects, news };
