import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(10).max(110),
    description: z.string().min(40).max(200),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Care Guides', 'Troubleshooting', 'Soil & Light', 'Pet-Safe']),
    author: z.string().default('Editorial Team'),
    image: z.string().startsWith('/images/posts/'),
    imageAlt: z.string().min(5),
    featured: z.boolean().default(false),
    readingTime: z.string().default('5 min read'),
    careSpecs: z.object({
      light: z.string(),
      water: z.string(),
      humidity: z.string(),
      petSafe: z.string(),
    }),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional()
      .default([]),
  }),
});

export const collections = { posts };
