import { defineCollection, z } from 'astro:content';
import { SERVICE_AREA_IDS } from './service-areas';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).optional().default([]),
    categories: z.array(z.string()).optional().default([]),
    author: z.string().optional(),
    og_image: z.string().optional(),
  }),
});

const servicios = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    area: z.enum(SERVICE_AREA_IDS),
    weight: z.number().default(99),
    icon: z.string().optional(),
  }),
});

export const collections = { blog, servicios };
